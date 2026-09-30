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
Importing skill scripts from your own project on Windows: use `import(pathToFileURL(absPath).href)` — a bare `D:/…` path throws `ERR_UNSUPPORTED_ESM_URL_SCHEME`.

## 4. Sound effects
- Every visible action gets a sound, placed from the **same timeline events** the page uses (so it lands on the exact frame). Give each event a `gain` (0.4 for beds/whooshes, 0.6–0.8 for accents, 1.0 only for the 2–3 biggest hits).
- ElevenLabs SFX prompts that worked in the Sparta film: *"katana blade slash through air with metallic shing, anime"*, *"single big taiko drum hit, dry, powerful"*, *"ancient temple gong strike, deep, long ringing tail"*, *"heavy wooden treasure chest lid creaking open then a magical burst of light and fluttering papers"*, *"colossal ancient stone temple doors slowly grinding open with deep rumble"*, *"enormous cinematic trailer final hit, taiko and orchestra slam with long sub tail"*, *"storm of fluttering papers and notification pings swirling chaotically"*. Make them in one go with `eleven.mjs sfx-set sfx.json`; `mix.mjs` uses `audio/sfx/<type>.mp3` automatically.
- No key? `scripts/audio/sfx.mjs` synthesises whoosh, impact, blade, tick, ping, paper, creak, riser, drone (`--list`).

## 5. Mix and master
- `node scripts/audio/mix.mjs timeline.json` (→ `audio/mix.wav`). **Voice-first gain staging**: every VO clip is levelled to the same speech loudness, music sits `mix.musicDb` (default −10 dB) below the voice and ducks under every line, each SFX is peak-levelled then scaled by its own `gain` and `mix.sfxDb`; a soft limiter catches peaks. (Peak-normalising the whole mix let big hits set the level and bury the voice in two shorts.)
- **Silences** come from `timeline.silence` (`[[from, to], ...]`): music and SFX are muted, the voice is kept. Design **two** before the peak; the first sound after is a big one.
- **Masking warning**: mix.mjs warns when an SFX with gain ≥ 0.6 lands on speech — move it off the word or lower it. It errs on the cautious side; the final-mix check below is the proof.
- Master with `node scripts/mux.mjs video.mp4 mix.wav out.mp4 --fps 30 --grain 2` → two-pass loudnorm to −14 LUFS, true peak −1.2 dB (it prints the measured loudness).
- **Transcribe the final mix**: `node scripts/voice/check.mjs --mix out.mp4 --script lines.json` — every line, the numbers and the last line (CTA) must come back right. Per-line checks can all pass while the mix masks a word (129 → "189" in a lab short).
- Listen once start to finish. An AI listener (Gemini) can flag balance problems but can't replace ears; if nobody listened, say so when delivering.
