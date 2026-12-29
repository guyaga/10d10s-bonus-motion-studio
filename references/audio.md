# Audio: voice, music, sound effects, mix

Sound is half the film. Order of work: **voice first** (it sets the timing), then the timeline, then music sections cut to the scene boundaries, then SFX from timeline events, then the mix, the master, and a transcribe-back check of the final mix.

## 1. Narration

| Language / need | Use | Notes |
|---|---|---|
| Hebrew, cinematic | **Gemini 3.8 Flash TTS**, voice **Charon** | Won a 4-voice listening test for epic-but-warm Hebrew narration (vs Algenib, Orus, Alnilam). Used in the Sparta film and all four benefit shorts. Needs `GEMINI_API_KEY`. |
| Hebrew, alternatives | ElevenLabs v4 (Hebrew voices or your cloned voice) | Best when the club owner's own voice is wanted. |
| English, free & local | Kokoro (lemo-opuscar `core/tts/tts.py`) | No Hebrew. |
| Storybook narrator | Gemini TTS, a warm voice (Sulafat worked in test 4) | |

How:
1. `lines.json`: one object per line `{id, text, style}` (+ `num` when a number is written in words, e.g. `"num": "129"` for "מאה עשרים ותשע", so the checks can verify it). `style` is a direction for delivery, e.g. *"epic manga trailer, low, confident, short pause after the first word"*. Short punchy sentences read best.
2. Generate **one WAV per line** (so timing stays editable):
   ```
   node scripts/voice/tts.mjs lines.json --voice Charon [--takes 2] [--fit 22] [--max-pause 0.35] [--timeline timeline.json]
   ```
   It calls the Gemini Interactions API directly (no other skill needed), trims head/tail silence, measures, writes `vo/<id>.wav`, `vo/dur.json`, `dur` into lines.json and (with `--timeline`) into matching `vo[]` entries.
3. **Check every line**: `node scripts/voice/check.mjs lines.json --write-words timeline.json` transcribes each WAV back, compares it with the script (word diff + numbers) and exits 2 on any mismatch. Gemini (default, no download) was reliable for match/mismatch but its word onsets are loose (±0.2 s); for tight word timings use `--engine whisper` (faster-whisper; large-v3 ≈ 3 GB for Hebrew) or combine Gemini with `silencedetect` gaps.
4. **Only then** build the timeline, from the real durations.
5. Numbers: spell them out in the TTS text, write digits on screen. Unsourced numbers are said approximately ("more than a thousand").

### Fit narration to a length (TTS always runs long)
Measured: test 4 grew 12 → 17 s; the Skills short came to 34 s of voice for a 25 s brief (+40%). Fix in this order — `tts.mjs --fit <seconds>` does steps 1–3 automatically:
1. **Brisker delivery**: re-take each line with *"brisk trailer pace, minimal pauses between phrases"* added to its style, 2 takes, keep the shortest clean take (saved ~3.8 s on a 27 s read).
2. **Cap inner pauses**: `--max-pause 0.35` removes pauses longer than 0.35 s.
3. **Speed up, at most 1.1×** (`atempo`): transparent on Charon; faster starts to sound rushed.
4. Still long? **Shorten the script** (drop a line that repeats another beat), don't go faster.
Re-run `check.mjs` after fitting.

## 2. Lip sync (code-drawn characters)
`node scripts/audio/mouth.mjs vo/L01.wav@1.2 ...` → `mouth.json` (loudness per frame, smoothed, 0..1); map to mouth-open with a small threshold so pauses close fully. It reads as a puppet up close; for more realism, map word/phoneme timings to 5–8 mouth shapes.

## 3. Music
- **ElevenLabs music with a composition plan** is the best option we tested. The plan lives in the timeline and is shared with the mixer:
  ```json
  "music": { "file": "audio/music.mp3", "db": -10, "style": "epic cinematic anime trailer score, Japanese taiko drums, orchestral",
             "sections": [ { "name": "noise", "from": 0, "to": 5.9, "style": "tense pulsing strings" }, ... ] }
  ```
  `node scripts/audio/eleven.mjs music timeline.json` composes to those boundaries. The API refuses sections under 3 s (`ERR 422 … duration_ms … greater than or equal to 3000`), so shorter ones are merged into a neighbour automatically; it also asks for a +2 s tail because generated scores tend to fade early (the Oracle short's last 1.5 s went near-silent). Needs `ELEVEN_API_KEY` / `ELEVENLABS_API_KEY`.
- Free alternatives: lemo-opuscar's sampler with CC0 instrument libraries, Karplus–Strong plucked strings (`pluck.py`, great for guqin/koto/shamisen), or `scripts/audio/sfx.mjs` synthesis for drones, risers and chiptune. Synthesis alone sounds thin and retro for finished pieces (tests 1, 3).
- Balance the low end: synthetic scores get bass-heavy; keep 20–120 Hz around −3 dB relative to the rest.

**No key? `scripts/audio/music.mjs`** makes an original score from math by preset: `lofi` (82 bpm, e-piano, boom-bap, vinyl), `swing` (150 bpm, walking bass, swung kit, brass stabs), `synthwave` (104 bpm, saw pads, octave bass, seeded arpeggio), `taiko` (96 bpm, drums + low brass drone), `acoustic` (92 bpm, marimba, pluck bass, shaker). Pass the picture's event times as `--hits` (a hit + chord stab on each), `--stops start:len` for stop-time silences, `--sections time:energy` for intro/build/outro. It reads as a strong synth demo, not a band; real stems still win for finished films.
Importing skill scripts from your own project on Windows: use `import(pathToFileURL(absPath).href)` — a bare `C:/…` path throws `ERR_UNSUPPORTED_ESM_URL_SCHEME`.

## 4. Sound effects
- Every visible action gets a sound, placed from the **same timeline events** the page uses (so it lands on the exact frame). Give each event a `gain` (0.4 for beds/whooshes, 0.6–0.8 for accents, 1.0 only for the 2–3 biggest hits).
- ElevenLabs SFX prompts that worked in the Sparta film: *"katana blade slash through air with metallic shing, anime"*, *"single big taiko drum hit, dry, powerful"*, *"ancient temple gong strike, deep, long ringing tail"*, *"heavy wooden treasure chest lid creaking open then a magical burst of light and fluttering papers"*, *"colossal ancient stone temple doors slowly grinding open with deep rumble"*, *"enormous cinematic trailer final hit, taiko and orchestra slam with long sub tail"*, *"storm of fluttering papers and notification pings swirling chaotically"*. Make them in one go with `eleven.mjs sfx-set sfx.json`; `mix.mjs` uses `audio/sfx/<type>.mp3` automatically.
- No key? `scripts/audio/sfx.mjs` synthesises whoosh, impact, blade, tick, ping, paper, creak, riser, drone (`--list`).

## 5. Mix and master
- `node scripts/audio/mix.mjs timeline.json` (→ `audio/mix.wav`). **Voice-first gain staging**: every VO clip is levelled to the same speech loudness, music sits `mix.musicDb` (default −10 dB) below the voice and ducks under every line, each SFX is peak-levelled then scaled by its own `gain` and `mix.sfxDb`; a soft limiter catches peaks. (Peak-normalising the whole mix let big hits set the level and bury the voice in two shorts.)
- **Silences** come from `timeline.silence` (`[[from, to], ...]`): music and SFX are muted, the voice is kept. Design **two** before the peak; the first sound after is a big one.
- **Masking warning**: mix.mjs warns when an SFX with gain ≥ 0.6 lands on speech — move it off the word or lower it. It errs on the cautious side; the final-mix check below is the proof.
- Master with `node scripts/mux.mjs video.mp4 mix.wav out.mp4 --fps 30 --grain 2` → two-pass loudnorm to −14 LUFS, true peak −1.2 dB (it prints the measured loudness). **Master once:** if the WAV is already mastered (a score script that limits and normalises itself, §6), use `--mastered`: it skips loudnorm and encodes the WAV straight to AAC. **Never loudnorm an already-mastered mix:** a second loudnorm put a +2.6 dBFS click into one lab film (decoded +3.8 dBTP), where a plain AAC encode of the same WAV peaked at −2.1.
- **Transcribe the final mix**: `node scripts/voice/check.mjs --mix out.mp4 --script lines.json` — every line, the numbers and the last line (CTA) must come back right. Per-line checks can all pass while the mix masks a word (129 → "189" in a lab short).
- Listen once start to finish. An AI listener (Gemini) can flag balance problems but can't replace ears; if nobody listened, say so when delivering.

## 6. Sound timed to frames (code-synthesised scores)
From @flxrnc's Motion Lab sound prompts and every round-3 lab film (M-41…M-51), where the whole score was synthesised in code and checked by measurement.
- **One schedule for picture and sound.** The event list lives in the page (`window.EVENTS`, `window.SCHED`, or a `<script id="sched" type="application/json">` block, or a classic `schedule.js`) and the score script reads that same list, so every hit follows the picture and the data. Render the score in headless Chrome with an `OfflineAudioContext` (examples: `assets/styles/builds/M-41/sound/`, `M-46/sound/`, `M-44/audio.mjs`).
- **Each hit peaks 1 frame after its picture** (light before sound: a sound that arrives early feels wrong sooner than one a frame late). Build every tonal hit as a buffer whose attack ends on a **cosine crest at exactly sample (F + 1) × (48000 / fps)** (800 at 60 fps, 1600 at 30), with a 0.5–1 ms attack and no waveshaper, and make that first crest the largest (a 3 ms transient at ~60% of the envelope stops a slow body from peaking on its second cycle). Filtered-noise risers peak early on a random sample: clamp the noise to 80% and put a 1 ms raised-cosine pulse on the crest.
- **Hits 3–6 dB over the bed** (K-weighted, first 60 ms). Drop the bed's kick on any beat where a hit lands (the hit is the downbeat); give sustained bed notes a slow attack so they don't crest with the hits; keep 150 Hz–6 kHz loud enough for phone speakers (one first mix had 80% of its energy under 60 Hz).
- **Measure, then follow up only from numbers:** per-hit peak offset against frame + 1 (window −5 … +8 ms; an "isolated" hit looks back as far as the longest tail; measure ticks on a 1.5 kHz high-passed copy under a bass bed), hit-over-bed dB from separate hit and bed stems, limiter gain per hit. Builds ship `measure.py` / `master.py` for this.
- **Loops:** render the score over two loops and keep the second, so tails and the limiter's lookahead wrap across the seam; keep the seam silent if the picture's seam is a hold.
- **Master once, then AAC.** Volume + a lookahead limiter to −14 LUFS, re-measured *after* the limiter (sparse SFX mixes land 2–4 dB short on the first pass; dense transients need a gentle compressor, not a higher ceiling). Limit the WAV to −2.2 … −3 dBTP, because the AAC encode adds 0.1–1.6 dB of true peak. Then `mux.mjs --mastered` (or `-c:a aac -b:a 192k` by hand) and **no loudnorm**. Encode every deliverable's audio from the WAV, never AAC from AAC.
- **Verify the decoded MP4:** loudness, true peak under −1 dBTP, and a 0-sample offset against the master (FFT cross-correlation; `tools/avcheck.py` in builds/M-41 and M-46). For a single-loop MP4, AAC padding makes the file start and stop hard: add a 2 ms raised-cosine fade to the first and last 96 samples of that copy only.
- If nobody has listened to the mix, say so: every round-3 score was measured, not heard.
