# T2 · Talking-head auto-edit
- **Technique(s) proven:** transcribe → cut dead air → remap word times → word-synced glass cards and karaoke captions → automated face-overlap verification
- **Source:** Nate Herk, *Opus 5.5 Just Changed Video Editing Forever* (5-step framework)
- **Mode:** Model + footage (the footage itself was AI-generated with Veo)
- **Score:** 7/10
- **Cost:** about $1.20 (one 8 s 1080p Veo 3.1 Fast clip with audio on fal). Transcription was local and free.
- **Time:** about 17 min. Render ran at about 2.7 s/frame.
- **Length/format:** 5.93 s (cut from 8.00 s), 1920×1080, 30 fps

## The brief
> Get an ORIGINAL presenter clip (no real/famous person) … Script line (with small natural pauses) something like: "Opus can edit video now. It transcribes, it cuts the pauses, and it animates exactly on the word." Step 2: word-level transcription with timestamps … Step 3: detect silences (ffmpeg silencedetect) and cut them, with 100-200ms padding; remap word timestamps. Step 4: build an HTML overlay composition … with the cut video as a <video> element seeked per frame … word-synced graphics: keyword highlight captions at bottom, left/right liquid-glass cards (backdrop-filter blur) … placed away from the face … write a verify script that checks overlay element rects vs face box on every 10th frame.

## Pipeline
1. `node gen.mjs` calls `fal-ai/veo3.1/fast` (8 s, 1080p, 16:9, `generate_audio:true`, seed 7) and saves `raw.mp4`.
2. **Transcribe.**
   - Gemini's word timings were loose, and it invented the word "Cut.", so it was rejected.
   - Local **faster-whisper small.en** produced `tx.json` with accurate word timestamps.
   - Gemini also returned the head box across the whole clip: x 760–1210, y 55–500.
3. **Find cuts.** ffmpeg `silencedetect` plus an energy trace set the `KEEP` segments. Veo's junk vocalisations ("kyle,", "cut.") are treated as filler and dropped.
4. **Cut.** `python cut.py` trims and concats with 12 ms audio fades at every join, then writes:
   - `cut.mov`, all-intra (`-g 1`), so the page can seek it frame by frame;
   - `cut.mp4` and `cut.wav`;
   - `edl.json`, with the kept segments, the remapped word times and the face box.
5. **Overlay.** `index.html` holds a `<video>` plus six glass cards and captions. `seek(t)` awaits `seeked`, then calls `draw(t)`.
6. **Verify.** `node verify.mjs` checks every 10th frame: every visible `.card` and caption rect against the head box with 30 px of padding. It passed.
7. **Render and QA.** `node ../render.mjs index.html out/t2.mp4 --w=1920 --h=1080 --fps=30 --dur=5.93 --audio=cut.wav`, then look at check frames by eye.

## Key code patterns
**Cut with fades and remap word times onto the new timeline** (`cut.py:4-20`):
```python
KEEP=[(0.00,1.50),(2.30,3.48),(3.76,4.90),(5.64,7.74)]
for i,(a,b) in enumerate(KEEP):
    fv.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}]")
    fa.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-0.012:.3f}:d=0.012[a{i}]")
# ... concat=n=4:v=1:a=1, encode -g 1 (all-intra) for per-frame seeking
def remap(t):
    off=0
    for a,b in KEEP:
        if a-0.05<=t<=b+0.05: return round(off+min(max(t,a),b)-a,3)
        off+=b-a
    return None
```
**Seek a `<video>` deterministically** (`index.html:146-151`):
```js
window.READY = new Promise((res) => { if (v.readyState >= 2) res(); else v.addEventListener('loadeddata', res, { once: true }); });
window.seek = async (t) => {
  const target = Math.min(t, E.dur - 0.03) + 0.001;
  if (Math.abs(v.currentTime - target) > 1e-4) { await new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = target; }); }
  draw(t);
};
```
**Card envelope keyed to a word** (lead the word by 0.05 s so it reads as "on" the word; `index.html:78-89`):
```js
const on = (i) => W[i].start - 0.05;
function card(el, t, tin, tout, side) {
  const a = expoOut(clamp((t - tin) / 0.5)), b = inCubic(clamp((t - tout) / 0.28));
  el.style.opacity = a * (1 - b);
  el.style.transform = `translateX(${side*(1-a)*70 + side*b*40}px) scale(${0.92 + 0.08*backOut(clamp((t-tin)/0.55))})`;
  el.style.filter = `blur(${(1 - a) * 12 + b * 6}px)`;
}
```
**Face-box verifier** (`verify.mjs:9-13`):
```js
for (let f = 0; f < Math.round(E.dur * 30); f += 10) {
  await p.evaluate((t) => window.seek(t), f / 30);
  const rects = await p.evaluate(() => [...document.querySelectorAll(".card, #cap span")]
    .filter((e) => +getComputedStyle(e).opacity > 0.05)
    .map((e) => { const r = e.getBoundingClientRect(); return { id: e.id || e.textContent, r: [r.left, r.top, r.right, r.bottom] }; }));
  for (const { id, r } of rects) if (r[0] < hx1 + PAD && r[2] > hx0 - PAD && r[1] < hy1 + PAD && r[3] > hy0 - PAD) fails.push(`f${f} ${id}`);
}
```
The glass card CSS is `backdrop-filter: blur(26px) saturate(170%)`, a 145° white gradient at 5–18%, a 1 px `rgba(255,255,255,.26)` border and an inset top highlight (`index.html:9-12`).

## Generative prompts used
Veo 3.1 Fast (`gen.mjs`):
> Medium close-up, static locked-off camera, of a fictional presenter in her early 30s with short dark curly hair, olive skin, wearing a charcoal crew-neck sweater, standing centered in a softly lit modern video studio with a dark warm-grey background and subtle bokeh lights. She looks directly into the camera and speaks in a clear, confident, friendly American English voice, with natural short pauses between sentences.
> Dialogue: "Opus can edit video now. ... It transcribes. ... It cuts the pauses. ... And it animates exactly on the word."
> Clean studio audio, no music, no subtitles, no on-screen text.

`negative_prompt: "text, subtitles, captions, watermark, music"`

## What worked
- Veo gave usable speech and lip sync, a solid stand-in presenter.
- faster-whisper word timings were accurate.
- Removing 5 gaps (8.00 → 5.92 s) with 12 ms fades gave clean joins.
- The cards show real data: actual words with timestamps, the true cut timeline collapsing to "−2.08s", keyframe diamonds at the true word starts, and an onset readout with the frame number.
- The face verifier passed on every 10th frame.

## What failed / bugs caught
- **Caught by script comparison:** Gemini's transcript invented a word and had loose timings, so it was replaced with Whisper.
- **Caught by eye on check frames:**
  - Cards were pinned to the top edge (no `top` set).
  - Unspoken caption words showed as ghosts.
  - The scaled active word swallowed the space in "it transcribes".
  - All three were fixed and re-verified.
- **Remaining:**
  - Card eyebrow labels and timestamps are too small at 1080p.
  - The 520 px cards feel empty.
  - Captions sit over her hands.
  - The face box is a single union box, not tracked per frame.
  - No music or SFX, and the cuts were not listened to by ear.

## Lessons to bake into the skill
- Use local faster-whisper for word timings. Use Gemini for boxes and judgement, not for timestamps.
- Cut with 100–200 ms padding and 10–15 ms audio fades at every join, then remap every word time through the kept-segment list.
- Encode footage all-intra (`-g 1`) before seeking it frame by frame, and always await `seeked`.
- Lead graphics about 0.05 s before the word onset so they read as landing on the word.
- Run a programmatic overlay-vs-face check, and still look at frames: the script missed three layout bugs the eye caught.
- Keep secondary text at 28 px or more at 1080p (it should be readable on a phone). Otherwise drop it.
- Track the face per frame (or per shot) whenever the subject moves.
- Always add music and SFX and duck them under speech. Silent overlays feel unfinished.
