# T7 · "One Stroke": the lemo-opuscar pipeline, end to end
- **Technique(s) proven:**
  - DIRECTOR.md-style treatment, cue map and sound table before any code;
  - the `window.DUR / render(t) / READY / EV` contract, with `timeline.js` as the single source of truth;
  - reuse of the repo's MIT ink engine;
  - Kokoro TTS checked by Whisper;
  - a guqin score (Karplus-Strong) and procedural foley driven by `events.json`;
  - two-pass −14 LUFS mastering;
  - fast capture: GPU + JPEG + workers.
- **Source:** github.com/lemomo-ai/lemo-opuscar (MIT code, CC BY 4.0 guides)
- **Mode:** Model only (+ local TTS)
- **Score:** 6.5/10
- **Cost:** $0, all local
- **Time:** about 35 min including setup. Render 21 s for 528 frames (0.040 s/frame with 3 workers).
- **Length/format:** 22 s, 1920×1080, 24 fps, −14.0 LUFS, plus an `.srt` file

## The brief
> Follow THEIR method end to end on a short original film, and measure what their tooling gives us over ours … Direct per DIRECTOR.md: write TREATMENT.md … for a ~20-25s film in the **ink-wash** style. Original story … English narration via Kokoro (2-3 short lines), checked with their asr_check.py … Build: page with window.DUR / window.render(t) / window.READY / window.EV … score with pluck.py + sfx from EV; mux with their mux.sh … Render with their core/render/video.mjs … and RECORD the speed.

## Pipeline
1. **Setup.**
   - Run `npm install` (playwright-core, three) and `npx playwright-core install chromium-headless-shell`.
   - Create the Python env with `uv venv` and `uv pip install -r requirements.txt`.
   - Fetch the Kokoro voice (by hand with curl on Windows; see failures below).
   - Fetch the ink-wash demo pack (42 MB, it holds the fonts).
2. **Write `TREATMENT.md`:**
   - logline and arc;
   - benchmark (learn from *Feelings of Mountains and Water*; don't take its characters or shots);
   - a 6-shot list, each shot with its reason;
   - a beat sheet and a cue map (free time, then 90 BPM, digital silence, the strike, 60 BPM);
   - a sound table.
3. **`film/lines.json`** holds 3 lines (voice `bm_george`, speed 0.84–0.86). Run `.venv/Scripts/python core/tts/tts.py`, then `core/tts/asr_check.py`: all 3 matched word for word and gave word timings.
4. **`film/story.js`** is the one timeline: beats, the VO start times and the subtitle windows (at least voice + 0.6 s).
5. **`film/main.js`:**
   - imports `ink.js`, `comp.js`, `land.js`, `seal.js` and `subs.js` from `/styles/ink-wash/demo/`, plus `core/lib.js`;
   - adds our own figure rig (`fig.js`), the shots and one `cam(t)` function;
   - exports `window.EV`.
6. **Export and score.** `node core/render/events.mjs film` writes `events.json`. Then `.venv/Scripts/python film/mix.py film` builds:
   - a guqin score from pluck/strum;
   - thumps, a drum roll, rustles and a drip;
   - a compressed voice;
   - ducking plus a hard digital silence, then a limiter.
7. **Review.** `node core/render/still.mjs film …` plus `sheet.py` contact sheets. Five bugs were fixed.
8. **Render and master.** `node core/render/video.mjs film --fps 24 --workers 3`, then `sh core/render/mux.sh video24.mp4 mix.wav t7.mp4 24` (two-pass loudnorm to −14 LUFS, grain added in ffmpeg).

## Key code patterns
**The page contract, with events exported for the mixer** (`film/main.js:161-172`):
```js
window.DUR = DUR;
window.EV = [
  { t: T.dropHit, type: 'drop' },
  ...T.strokes.map((t, i) => ({ t, type: 'pluck', i })),
  { t: T.storm, type: 'stormIn' }, { t: T.roll[0], type: 'roll', d: T.roll[1] - T.roll[0] },
  { t: T.cutB, type: 'silence', d: T.strike[0] - T.cutB }, { t: T.drip, type: 'drip' },
  { t: T.strike[0], type: 'strike' }, { t: T.split, type: 'splatter' }, { t: T.bloom[0], type: 'bloom' },
  ...T.harm.map((t, i) => ({ t, type: 'harm', i })), { t: T.seal, type: 'seal' },
  ...VO.map(v => ({ t: v.t, type: 'vo', id: v.id })),
];
window.render = render; window.READY = true;
```
**One world→screen camera function.** Every shot and overlay goes through it (`film/main.js:63-75`):
```js
function cam(t) {
  if (t < T.push[0]) { const u = ss(seg(t, T.bloomEnd - 1.5, T.push[0])); return { s: 1, tx: lerp(-120, -200, u), ty: 0 }; }
  if (t < T.cutB) { const u = eio(seg(t, T.push[0], T.push[1])), s = lerp(1, 1.35, u);
    return { s, tx: lerp(-200, 470 - FIG[0] * s, u), ty: lerp(0, 1000 - FIG[1] * s, u) }; }        // push toward the figure
  if (t < T.cutC) { const tp = tipW(POSE.ready), s = 3.2 + .1 * seg(t, T.cutB, T.cutC);
    return { s, tx: 1100 - tp[0] * s, ty: 520 - tp[1] * s }; }                                      // ECU locked to the brush tip
  // ... over-shoulder, slow push, pull-back to the whole scroll
}
```
**Timeline with subtitle windows** (`film/story.js`):
```js
export const T = { drop: .3, dropHit: .8, storm: 5.0, cutB: 11.0, drip: 12.0, strike: [13.0, 13.2], seal: 19.6, /* ... */ };
export const VO = [
  { id: 'L1', t: 4.4, sub: [4.3, 7.8], text: 'Every day, a thousand pages fall.' },   // sub >= voice (2.906 s) + 0.6 s
];
```
**Mix driven by events: ducking plus a real silence with only the drip in it** (`film/mix.py:62-73`):
```python
env = np.ones(N, np.float32)
for e in ev('vo'): a, b = int(e['t']*SR), int((e['t']+3.0)*SR); env[max(0,a-2400):b] = .4      # ~8 dB duck
env = np.convolve(env, np.ones(2400)/2400, 'same').astype(np.float32)
sil = ev('silence')[0]; a, b = int(sil['t']*SR), int((sil['t']+sil['d'])*SR); fd = int(.02*SR)
mute = np.ones(N, np.float32); mute[a:b] = 0; mute[a-fd:a] = np.linspace(1,0,fd); mute[b:b+fd] = np.linspace(0,1,fd)
mix = (mus*env[:,None]*.9 + amb*env[:,None])*mute[:,None] + fol*mute[:,None] + vo*1.6
mix[drip:drip+int(.4*SR)] += fol[drip:drip+int(.4*SR)]      # the drip lives inside the silence
mix = X.limit(mix, .9)
```
**Fast capture** (their `core/render/video.mjs`; the flags come from NOTES.md): `--use-angle=gl --enable-gpu --ignore-gpu-blocklist`, JPEG q95 screenshots piped to ffmpeg stdin, one browser per worker, and segments joined losslessly.

## Generative prompts used
Kokoro TTS, voice `bm_george`, en-gb (`film/lines.json`):
1. "Every day, a thousand pages fall." (speed 0.86)
2. "Most of them are only wind." (0.86)
3. "Keep the one stroke that matters." (0.84)

No image or video generation.

## What worked
- DIRECTOR.md forced structure, so the first full render already had a shape.
- The MIT ink engine was reusable as-is. Our own code was about 300 lines.
- The Whisper check matched all 3 lines exactly and gave word timings.
- The whole score came from plucked-string synthesis and the SFX synth, with no sample downloads.
- `mux.sh` landed at exactly −14.0 LUFS and printed the measurement.
- **Measured speed on the same page:**

  | Setup | s/frame |
  |---|---|
  | swiftshader + PNG (our old way) | 1.695 |
  | swiftshader + JPEG | 0.852 |
  | GPU + PNG | 0.606 |
  | GPU + JPEG, 1 worker | 0.070 |
  | GPU + JPEG, 3 workers | 0.040 |

## What failed / bugs caught
- **Caught by eye on still sheets, all fixed:**
  - The wrong pose in the close-up.
  - The strike didn't start at the brush tip.
  - The push-in drifted off the figure.
  - The horizon floated above its mountain.
  - The vertical title order was reversed.
  - Most of these were fixed in one place via `cam()`.
- **Windows setup failures:**
  - `fetch.sh` uses `python3`, which is MSYS Python here. It crashed with cp1252 on "↓" (fixed with `PYTHONIOENCODING=utf-8`) and then failed SSL (fixed by downloading with curl and checking sha256 by hand after stripping `\r`).
  - `browser.mjs` looks for Chrome only in the Mac path. Playwright's fallback worked; set `PLAYWRIGHT_CHROME` to be safe.
  - The docs say `.venv/bin/python`; on Windows it is `.venv/Scripts/python`.
  - The fonts aren't in git, so the demo pack is needed.
  - `numba` is missing from requirements.txt.
- **Remaining:**
  - The figure is too simple (three poses).
  - The pages look like neat rectangles, not a storm.
  - The end title crowds the seal.

## Lessons to bake into the skill
- Render with GPU flags, JPEG capture piped to ffmpeg and 3 workers. Add grain in ffmpeg, never in the page.
- Export `window.EV` and build the whole mix (score, foley, VO placement, ducking, silences) from `events.json`.
- Check every TTS line with Whisper, re-generate on mismatch, and keep the word timings.
- Master with two-pass loudnorm to −14 LUFS and print the measurement.
- Route every camera and overlay position through one world→screen function.
- Write the treatment (arc, benchmark learn/don't-take, shot list with reasons, cue map, sound table) before code for anything over about 20 s.
- Plan at least two real silences, and let the first sound after the silence be one of the most important.
- On Windows, use `.venv/Scripts/python` and `PYTHONIOENCODING=utf-8`, and prefer curl for downloads.
- Keep MIT notices when importing lemo-opuscar code, and credit "LemoLab × Claude Opus 5.5" for adapted CC BY guides.
