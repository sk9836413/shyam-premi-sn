# CPU check for the S2V pilot (s2v-test.yml, job keycheck), run on a GitHub runner before any Kaggle GPU session:
# builds the pinned diffusers code's transformer, VAE and audio encoder on the meta device (no weights downloaded) and
# compares every weight name and shape with the Hugging Face checkpoint headers, after s2v_kernel.RENAME.
# A weight the checkpoint lacks would stay on the meta device and stop loading on Kaggle (run 48499769396, 10 Dec 2026).
# Prints a JSON report; exits 1 if any weight is missing or has another shape.
import json, os, struct, sys

import requests

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from s2v_kernel import MID, remap_key  # noqa: E402

HUB = f"https://huggingface.co/{MID}/resolve/main"


def header(path):
    """Weight name -> shape from a safetensors file's header (two small range reads, no weights)."""
    n = struct.unpack("<Q", requests.get(f"{HUB}/{path}", headers={"Range": "bytes=0-7"}, timeout=60).content[:8])[0]
    h = json.loads(requests.get(f"{HUB}/{path}", headers={"Range": f"bytes=8-{7 + n}"}, timeout=120).content)
    return {k: tuple(v["shape"]) for k, v in h.items() if k != "__metadata__"}


def checkpoint(sub, single=None):
    if single:
        return header(f"{sub}/{single}")
    index = requests.get(f"{HUB}/{sub}/diffusion_pytorch_model.safetensors.index.json", timeout=60).json()
    out = {}
    for shard in sorted(set(index["weight_map"].values())):
        out.update(header(f"{sub}/{shard}"))
    return out


def config(sub):
    return requests.get(f"{HUB}/{sub}/config.json", timeout=60).json()


def compare(name, model, ckpt, rename=False, ignore=()):
    import re
    want = {k: tuple(v.shape) for k, v in model.state_dict().items()}
    have = {(remap_key(k) if rename else k): v for k, v in ckpt.items()}
    missing = sorted(k for k in want if k not in have)
    unexpected = sorted(k for k in have if k not in want and not any(re.search(p, k) for p in ignore))
    shape = sorted(f"{k}: code {want[k]} vs checkpoint {have[k]}" for k in want if k in have and want[k] != have[k])
    return {"model": name, "code_weights": len(want), "checkpoint_weights": len(have), "missing": missing,
            "unexpected": unexpected, "shape_mismatch": shape}


def main():
    import torch  # noqa: F401
    from accelerate import init_empty_weights
    from diffusers import AutoencoderKLWan
    from diffusers.models.transformers.transformer_wan_s2v import WanS2VTransformer3DModel
    from transformers import Wav2Vec2Config, Wav2Vec2ForCTC

    with init_empty_weights():
        tr = WanS2VTransformer3DModel.from_config(config("transformer"))
        vae = AutoencoderKLWan.from_config(config("vae"))
        audio = Wav2Vec2ForCTC(Wav2Vec2Config.from_dict(config("audio_encoder")))
    report = [
        compare("transformer", tr, checkpoint("transformer"), rename=True,
                ignore=getattr(WanS2VTransformer3DModel, "_keys_to_ignore_on_load_unexpected", None) or ()),
        compare("vae", vae, checkpoint("vae", "diffusion_pytorch_model.safetensors")),
        compare("audio_encoder", audio, checkpoint("audio_encoder", "model.safetensors")),
    ]
    print(json.dumps(report, indent=2))
    bad = [r["model"] for r in report if r["missing"] or r["shape_mismatch"]]
    if bad:
        print(f"weights missing or with another shape in: {', '.join(bad)}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
