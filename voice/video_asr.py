# Whisper transcript of a FINISHED story video, laid on its scenes, for the pronunciation gate (scripts/facts.mjs qa) when the
# per-scene voice files are gone (.github/workflows/story-publish.yml). Same model as facts_asr.py. Each heard word goes to the
# scene whose text it aligns with best, so a name said wrongly stays wrong: nothing is corrected here.
#   python voice/video_asr.py --spec <spec.json> --video <mp4> --out asr.json
import argparse, difflib, json, re
from facts_asr import pcm16k


def main():
    p = argparse.ArgumentParser()
    for a in ("--spec", "--video", "--out"):
        p.add_argument(a, required=True)
    a = p.parse_args()
    from faster_whisper import WhisperModel
    scenes = json.load(open(a.spec, encoding="utf-8"))["scenes"]
    segs, _ = WhisperModel("large-v3", device="cpu", compute_type="int8").transcribe(pcm16k(a.video), language="hi", beam_size=5, condition_on_previous_text=False, temperature=0)
    heard = " ".join(s.text.strip() for s in segs).split()
    print("heard:", " ".join(heard), flush=True)
    norm = lambda w: re.sub(r"[^\u0900-\u097f]", "", w).replace("\u093c", "")
    ref = [(i, w) for i, s in enumerate(scenes) for w in (s.get("tts") or "").split()]
    out = {i: [] for i, s in enumerate(scenes) if (s.get("tts") or "").strip()}
    for tag, r1, r2, h1, h2 in difflib.SequenceMatcher(None, [norm(w) for _, w in ref], [norm(w) for w in heard], autojunk=False).get_opcodes():
        for k in range(h1, h2):  # a changed stretch is shared out in order, an extra word goes to the scene before it
            r = r1 + (k - h1) * max(1, r2 - r1) // max(1, h2 - h1) if r2 > r1 else max(0, r1 - 1)
            out[ref[min(r, len(ref) - 1)][0]].append(heard[k])
    json.dump({"model": "faster-whisper large-v3 int8 (whole video)", "lines": [{"i": i, "heard": " ".join(w)} for i, w in out.items()]}, open(a.out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
