"""Word-level transcription with faster-whisper (local, free). Prints {"words":[{w,start,end}], "text": ...} as JSON.

    pip install faster-whisper
    python transcribe.py raw.mp4 [--model small] [--lang he|en] > tx.json

Why this and not an LLM: in lab test T2, Gemini's word times were loose and it invented a word ("Cut.");
faster-whisper small.en gave tight onsets. Use "large-v3" for Hebrew (small models are weak on Hebrew).
Also used as the TTS check: transcribe each generated voice line and compare with the script.
"""
import json, sys, argparse
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument("media")
ap.add_argument("--model", default="small")
ap.add_argument("--lang", default=None)
a = ap.parse_args()
model = WhisperModel(a.model, device="auto", compute_type="auto")
segs, info = model.transcribe(a.media, word_timestamps=True, language=a.lang, vad_filter=False)
words, text = [], []
for s in segs:
    text.append(s.text.strip())
    for w in s.words or []:
        words.append({"w": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3), "p": round(w.probability, 3)})
json.dump({"language": info.language, "text": " ".join(text), "words": words}, sys.stdout, ensure_ascii=False, indent=1)
