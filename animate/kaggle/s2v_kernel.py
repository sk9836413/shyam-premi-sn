# PILOT (owner, 8 Dec 2026): Wan2.2-S2V-14B (Wan-AI, Apache-2.0) audio-driven video on Kaggle's T4 x2, as a possible
# replacement for MuseTalk 1.5 lip-sync (story/movie_kernel.py stage_lips): one portrait still + one voice line -> the
# character talks with head and body motion (MuseTalk only redraws the mouth; it cannot do Bal Ganesh, whose mouth is
# under the trunk). TEST ONLY: never wired into production, nothing uploaded. Pushed by animate/kaggle.mjs SPS_SLOT=s2v
# (kernel sps-pilot-s2v, dataset sps-pilot-s2v-inputs) from .github/workflows/s2v-test.yml.
#   Code: the Wan S2V pipeline was never merged into diffusers (PR huggingface/diffusers#12258 closed Jan 2026); its
#         author's branch (mtolgacangoz/diffusers, Apache-2.0) is pinned by commit below.
#   Weights: tolgacangoz/Wan2.2-S2V-14B-Diffusers (diffusers layout of Wan-AI/Wan2.2-S2V-14B, Apache-2.0). There is no
#         GGUF loader for the S2V transformer in diffusers, so it is quantised on load to 4-bit NF4 (bitsandbytes, ~8.5 GB)
#         on GPU 0; UMT5-XXL runs in fp32 over both T4s in its own process first; VAE + wav2vec2 audio encoder fp32 on GPU 1.
#   Speed: the plain model is 40 steps with CFG (80 passes of a 14B, hours on a T4), so clips use the Wan2.2-Lightning
#         4-step LoRA (lightx2v, Apache-2.0; the T2V high-noise LoRA that the ComfyUI S2V template uses), guidance 1;
#         a timed 1-step CFG pass without it gives the plain model's cost.
# Output (/kaggle/working): clips/<id>.mp4 (16 fps, no sound; the workflow adds the voice), results.json (timings).
#   Weight names (10 Dec 2026): the Hub weights were uploaded on 5 Sep 2025; the pinned code was refactored after that
#         (18-24 Sep 2025), so some transformer weights have older names. RENAME maps them while the shards load. Without it
#         those weights stay on the meta device and loading stops with "Cannot copy out of meta tensor" (run 48499769396).
#         s2v-test.yml runs animate/kaggle/s2v_keycheck.py on a CPU runner first, so a name mismatch never costs a GPU session.
import glob, json, math, os, re, shutil, subprocess, sys, time, traceback

SPS_S2V_PILOT = True
MID = "tolgacangoz/Wan2.2-S2V-14B-Diffusers"
DIFFUSERS = "git+https://github.com/mtolgacangoz/diffusers@64044ecb053c77240f8c15c95de85905d3735161"
LORA = ("lightx2v/Wan2.2-Lightning", "Wan2.2-T2V-A14B-4steps-lora-rank64-Seko-V1.1/high_noise_model.safetensors")
WORK = "/kaggle/working"
TMP = "/kaggle/tmp" if os.path.isdir("/kaggle/tmp") else "/tmp"
os.environ.setdefault("HF_HOME", f"{TMP}/hf")
os.environ.setdefault("PYTORCH_CUDA_ALLOC_CONF", "expandable_segments:True")
EXPECT_STAMP = None  # set by animate/kaggle.mjs push
START_BY = None
NEG = ("text, letters, watermark, logo, subtitles, deformed face, distorted face, changing face, asymmetric eyes, extra fingers, "
       "extra limbs, blurry, low quality, jpeg artifacts, flicker, morphing, melting, "
       "色调艳丽，过曝，静态，细节模糊不清，字幕，风格，作品，画作，画面，静止，整体发灰，最差质量，低质量，JPEG压缩残留，丑陋的，残缺的，"
       "多余的手指，画得不好的手部，画得不好的脸部，畸形的，毁容的，形态畸形的肢体，手指融合，静止不动的画面，杂乱的背景，三条腿，背景人很多，倒着走")
# checkpoint name (5 Sep 2025 upload) -> name in the pinned code
RENAME = [
    # "Refactor audio encoder with weighted average layer" (18 Sep 2025)
    (r"^(condition_embedder\.causal_audio_encoder)\.weights$", r"\1.weighted_avg.weights"),
    # "Add WanS2VCausalConvLayer for modularism" (24 Sep 2025): conv2/conv3 became conv layers holding a causal conv
    (r"^(condition_embedder\.causal_audio_encoder\.encoder\.conv[23])\.conv\.(weight|bias)$", r"\1.conv.conv.\2"),
]


def remap_key(k):
    for pat, rep in RENAME:
        k2 = re.sub(pat, rep, k)
        if k2 != k:
            return k2
    return k


def rename_on_load():
    """Wrap diffusers' shard reader so every state dict it returns already uses the pinned code's names."""
    import diffusers.models.model_loading_utils as mlu
    import diffusers.models.modeling_utils as mu
    orig = getattr(mlu.load_state_dict, "_sps_orig", mlu.load_state_dict)
    renamed = []

    def load_state_dict(*a, **kw):
        sd = orig(*a, **kw)
        out = {}
        for k, v in sd.items():
            k2 = remap_key(k)
            if k2 != k:
                renamed.append(k)
            out[k2] = v
        return out

    load_state_dict._sps_orig = orig
    mlu.load_state_dict = load_state_dict
    if hasattr(mu, "load_state_dict"):
        mu.load_state_dict = load_state_dict
    return renamed


def on_meta(m):
    return [n for n, t in list(m.named_parameters()) + list(m.named_buffers()) if t.device.type == "meta"]


def sh(cmd):
    print("+", cmd, flush=True)
    return subprocess.run(cmd, shell=True).returncode


def encode(inp, te_dir):
    """UMT5-XXL in fp32 over both T4s (fp16 T5 overflows), its own process: the GPUs are empty when it exits."""
    import torch
    from transformers import AutoTokenizer, UMT5EncoderModel
    jobs = json.load(open(f"{inp}/jobs.json"))["jobs"]
    tok = AutoTokenizer.from_pretrained(te_dir, subfolder="tokenizer")
    te = UMT5EncoderModel.from_pretrained(te_dir, subfolder="text_encoder", torch_dtype=torch.float32, device_map="balanced").eval()
    dev = next(te.parameters()).device

    def enc(text):
        t = tok([text], padding="max_length", max_length=512, truncation=True, return_attention_mask=True, return_tensors="pt")
        n = int(t.attention_mask.sum())
        with torch.no_grad():
            e = te(t.input_ids.to(dev), t.attention_mask.to(dev)).last_hidden_state[0, :n].float().clamp(-65000, 65000).cpu()
        return torch.cat([e, e.new_zeros(512 - n, e.size(1))])[None].half()

    neg = enc(NEG)
    torch.save({j["id"]: {"pos": enc(j["prompt"]), "neg": neg} for j in jobs}, f"{TMP}/s2v-emb.pt")


def load(model_dir, rec, cfg):
    import torch
    from accelerate.hooks import AlignDevicesHook, add_hook_to_module
    from diffusers import AutoencoderKLWan, FlowMatchEulerDiscreteScheduler, WanSpeechToVideoPipeline
    from diffusers import BitsAndBytesConfig as DiffusersBnb
    from diffusers.models.transformers.transformer_wan_s2v import WanS2VTransformer3DModel
    from transformers import Wav2Vec2ForCTC
    s = time.time()
    q = DiffusersBnb(load_in_4bit=True, bnb_4bit_quant_type="nf4", bnb_4bit_compute_dtype=torch.float16)
    renamed = rename_on_load()
    rec["stage"] = "load transformer"
    tr = WanS2VTransformer3DModel.from_pretrained(model_dir, subfolder="transformer", quantization_config=q, torch_dtype=torch.float16,
                                                  device_map={"": 0})
    rec["renamed_weights"] = sorted(set(renamed))
    rec["stage"] = "load audio encoder + vae"
    audio = Wav2Vec2ForCTC.from_pretrained(model_dir, subfolder="audio_encoder", torch_dtype=torch.float32)
    vae = AutoencoderKLWan.from_pretrained(model_dir, subfolder="vae", torch_dtype=torch.float32)
    for name, m in (("transformer", tr), ("audio_encoder", audio), ("vae", vae)):
        left = on_meta(m)
        if left:
            raise RuntimeError(f"{name}: {len(left)} weights not in the checkpoint: {left[:12]}")
    audio, vae = audio.to("cuda:1"), vae.to("cuda:1")
    rec["stage"] = "pipeline"
    pipe = WanSpeechToVideoPipeline.from_pretrained(model_dir, transformer=tr, vae=vae, audio_encoder=audio, text_encoder=None,
                                                    tokenizer=None, torch_dtype=torch.float16)
    rec["load_s"] = round(time.time() - s)
    rec["vram_after_load_gb"] = [round(torch.cuda.memory_allocated(g) / 2**30, 2) for g in (0, 1)]
    rec["lora"] = False
    plain = pipe.scheduler
    if cfg.get("lora", True):
        try:
            s = time.time()
            # the Wan LoRA loader reads transformer.config.image_dim (I2V expansion), which the S2V config lacks:
            # run 48733532395 (11 Dec 2026) failed with "'FrozenDict' object has no attribute 'image_dim'". None = no
            # image cross-attention = the T2V LoRA is loaded as it is.
            if "image_dim" not in pipe.transformer.config:
                pipe.transformer.register_to_config(image_dim=None)
            pipe.load_lora_weights(LORA[0], weight_name=LORA[1], adapter_name="light")
            rec["lora"] = True
            rec["lora_s"] = round(time.time() - s)
        except Exception as e:  # noqa: BLE001
            rec["lora_error"] = f"{type(e).__name__}: {str(e)[:400]}"
            print(f"LoRA failed: {rec['lora_error']}", flush=True)
    fast = FlowMatchEulerDiscreteScheduler.from_config(plain.config, shift=cfg.get("shift", 5.0)) if rec["lora"] else plain
    # every input of the transformer goes to GPU 0 and its output back to GPU 1, where the pipeline works (VAE, audio)
    add_hook_to_module(tr, AlignDevicesHook(execution_device="cuda:0", io_same_device=True))
    type(pipe)._execution_device = property(lambda self: torch.device("cuda:1"))
    try:
        pipe.vae.enable_tiling()
    except Exception:  # noqa: BLE001
        pass
    return pipe, plain, fast


def run(inp, cfg, T0, rec):
    """Fills rec as it goes, so the timings reached so far are kept in results.json if a later step fails."""
    rec["stage"] = "install"
    deadline = T0 + 60 * cfg.get("max_minutes", 140)
    sh(f"{sys.executable} -m pip install -q '{DIFFUSERS}' 'transformers>=4.51,<5' accelerate 'bitsandbytes>=0.45' peft ftfy "
       f"imageio-ffmpeg librosa soundfile && ({sys.executable} -m pip uninstall -y -q torchao || true)")
    from huggingface_hub import hf_hub_download, snapshot_download
    jobs = json.load(open(f"{inp}/jobs.json"))["jobs"]
    # text encoder first, then its 11 GB are removed before the 33 GB transformer comes down (disk)
    rec["stage"] = "text encoder"
    s = time.time()
    te_dir = snapshot_download(MID, allow_patterns=["tokenizer/*", "text_encoder/*"], local_dir=f"{TMP}/s2v-te")
    rec["download_text_s"] = round(time.time() - s)
    s = time.time()
    r = subprocess.run([sys.executable, os.path.abspath(__file__), "encode", inp, te_dir])
    rec["text_encoder_s"] = round(time.time() - s)
    shutil.rmtree(te_dir, ignore_errors=True)
    if r.returncode != 0:
        rec["error"] = "text encoder failed"
        return rec
    rec["stage"] = "download"
    s = time.time()
    model_dir = snapshot_download(MID, allow_patterns=["model_index.json", "scheduler/*", "audio_processor/*", "audio_encoder/*", "vae/*", "transformer/*"],
                                  local_dir=f"{TMP}/s2v")
    hf_hub_download(LORA[0], LORA[1])
    rec["download_s"] = round(time.time() - s)
    subprocess.run(f"df -h {TMP} | tail -1; nvidia-smi --query-gpu=memory.used --format=csv", shell=True)
    import numpy as np, torch, librosa
    from diffusers.utils import export_to_video, load_image
    pipe, plain, fast = load(model_dir, rec, cfg)
    rec["stage"] = "clips"
    emb = torch.load(f"{TMP}/s2v-emb.pt", weights_only=True)
    os.makedirs(f"{WORK}/clips", exist_ok=True)
    rec["clips"] = []
    steps = cfg.get("steps", 4) if rec["lora"] else cfg.get("steps_no_lora", 8)
    guidance = 1.0 if rec["lora"] else 4.5
    pipe.scheduler = fast
    h, w = int(cfg.get("height", 832)), int(cfg.get("width", 480))
    for j in jobs:
        if time.time() + 25 * 60 > deadline:
            rec["clips"].append({"id": j["id"], "skipped": "time budget"})
            continue
        wav, sr = librosa.load(f"{inp}/{j['audio']}", sr=16000, mono=True)
        img = load_image(f"{inp}/{j['image']}").convert("RGB")
        for per_chunk in cfg.get("frames_per_chunk", [80, 48]):
            chunks = max(1, math.ceil(len(wav) / sr * 16 / per_chunk))
            for g in (0, 1):
                torch.cuda.reset_peak_memory_stats(g)
            s = time.time()
            try:
                with torch.no_grad():
                    fr = pipe(image=img, audio=wav, sampling_rate=sr, prompt=None, prompt_embeds=emb[j["id"]]["pos"].to("cuda:1"),
                              negative_prompt_embeds=emb[j["id"]]["neg"].to("cuda:1"), height=h, width=w,
                              num_frames_per_chunk=per_chunk, num_chunks=chunks, num_inference_steps=steps, guidance_scale=guidance,
                              generator=torch.Generator("cpu").manual_seed(int(j.get("seed", 42))), output_type="np").frames[0]
            except torch.cuda.OutOfMemoryError as e:
                print(f"{j['id']}: out of memory at {per_chunk} frames per chunk: {str(e)[:200]}", flush=True)
                rec["clips"].append({"id": j["id"], "frames_per_chunk": per_chunk, "error": "CUDA out of memory"})
                torch.cuda.empty_cache()
                continue
            except Exception as e:  # noqa: BLE001
                print(f"{j['id']}: {type(e).__name__}: {str(e)[:600]}", flush=True)
                rec["clips"].append({"id": j["id"], "frames_per_chunk": per_chunk, "error": f"{type(e).__name__}: {str(e)[:300]}"})
                torch.cuda.empty_cache()
                break
            secs = time.time() - s
            fr = np.nan_to_num(np.asarray(fr))
            export_to_video(list(fr), f"{WORK}/clips/{j['id']}.mp4", fps=16)
            c = {"id": j["id"], "frames": len(fr), "video_s": round(len(fr) / 16, 2), "voice_s": round(len(wav) / sr, 2),
                 "frames_per_chunk": per_chunk, "chunks": chunks, "steps": steps, "lora": rec["lora"], "seconds": round(secs, 1),
                 "min_per_video_s": round(secs / 60 / max(0.1, len(fr) / 16), 2), "bad_output": bool(fr.max() < 0.02),
                 "peak_vram_gb": [round(torch.cuda.max_memory_allocated(g) / 2**30, 2) for g in (0, 1)]}
            print(json.dumps(c), flush=True)
            rec["clips"].append(c)
            break
    # the plain model's cost: one CFG step (2 passes) without the LoRA, one 48-frame chunk, extrapolated to 40 steps
    if rec["lora"] and cfg.get("baseline", True) and time.time() + 15 * 60 < deadline:
        try:
            pipe.disable_lora()
            pipe.scheduler = plain
            j = jobs[0]
            wav, sr = librosa.load(f"{inp}/{j['audio']}", sr=16000, mono=True)
            s = time.time()
            with torch.no_grad():
                # prompt has no default in the pinned pipeline (run 48733532395): None = use the prompt_embeds
                pipe(image=load_image(f"{inp}/{j['image']}").convert("RGB"), audio=wav, sampling_rate=sr, prompt=None,
                     prompt_embeds=emb[j["id"]]["pos"].to("cuda:1"), negative_prompt_embeds=emb[j["id"]]["neg"].to("cuda:1"),
                     height=h, width=w, num_frames_per_chunk=48, num_chunks=1, num_inference_steps=1, guidance_scale=4.5, output_type="np")
            one = time.time() - s
            rec["baseline"] = {"frames_per_chunk": 48, "one_cfg_step_s": round(one, 1), "est_40_steps_min_per_3s": round(one * 40 / 60, 1)}
        except Exception as e:  # noqa: BLE001
            rec["baseline"] = {"error": f"{type(e).__name__}: {str(e)[:300]}"}
    return rec


def main():
    T0 = time.time()
    if START_BY and T0 > START_BY:
        raise SystemExit("queued past START_BY")
    hits = glob.glob("/kaggle/input/**/jobs.json", recursive=True)
    if not hits:
        raise SystemExit("jobs.json not found under /kaggle/input")
    inp = os.path.dirname(hits[0])
    spec = json.load(open(f"{inp}/jobs.json"))
    if EXPECT_STAMP and spec.get("stamp") != EXPECT_STAMP:
        raise SystemExit(f"stale dataset: {spec.get('stamp')} != {EXPECT_STAMP}")
    subprocess.run(f"nvidia-smi; free -g; df -h {TMP} /kaggle/working", shell=True)
    cfg = {"max_minutes": 140, **(spec.get("settings") or {}).get("s2v", {})}
    rec = {"stamp": spec.get("stamp"), "model": f"Wan2.2-S2V-14B NF4 ({MID})", "cfg": cfg}
    try:
        run(inp, cfg, T0, rec)
        if "error" not in rec:
            rec["stage"] = "done"
    except Exception as e:  # noqa: BLE001
        rec["error"] = f"{type(e).__name__}: {str(e)[:600]}"
        rec["trace"] = traceback.format_exc()[-2500:]
        print(rec["error"], flush=True)
        print(rec["trace"], flush=True)
    rec["session_s"] = round(time.time() - T0)
    json.dump(rec, open(f"{WORK}/results.json", "w"), indent=2)
    print(json.dumps(rec, indent=2), flush=True)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "encode":
        encode(sys.argv[2], sys.argv[3])
    else:
        main()
