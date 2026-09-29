# talking-head
> Edit a recording: cut pauses, glass cards on the spoken word, word-by-word captions, a face-safety check. Lessons, webinars.

Proven: lab test T2 (7/10). The full pipeline re-run inside the skill cut 2.13 s of 8 s and PASSED the face check. Mode: model + footage.

## Pipeline (scripts in `<skill>/scripts/footage/`)
1. `python transcribe.py raw.mp4 --lang he --model large-v3 > tx.json` (use small.en for English)
2. `node cut.mjs raw.mp4 --words tx.json --drop "um,uh,אממ"`: writes cut.mp4 (all-intra), cut.wav and edl.json. Pauses are found from word gaps and silence.
3. Look at one frame, set `edl.json.face.head` = [x0,y0,x1,y1], then write `cards` (`at`/`until` = spoken word or seconds, `side` L/R) and `hot` words.
4. `node verify.mjs index.html`: exits 2 if any card or caption touches the face box.
5. `render.mjs index.html`, then `mux.mjs out/video.mp4 cut.wav final.mp4`.

## Pitfalls seen (T2)
- An LLM transcript invented a word and gave loose timings. Use faster-whisper for timing.
- Card labels under 22 px are unreadable at 1080p.
- Captions over the hands pass the face check but look busy. Move `#cap` or shrink it for gesture-heavy speakers.
- One face box assumes a locked-off shot. For a moving speaker, widen the box or track per frame.
- The check only catches overlaps; stuck or ghosted elements need a look at the contact sheet.
