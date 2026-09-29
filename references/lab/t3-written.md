# T3 · "Written, not generated": Pip through two worlds
- **Technique(s) proven:** 100% code picture and sound, a 12 fps pixel world with hit-stop, a seeded line-boil hand-drawn world, a designed pencil-wipe transition, squash and stretch, anticipation, spring follow-through, and a Gemini vision QA loop
- **Source:** Ahmed Code, *I Asked Claude Opus 5.5 to Make This Video. It Wrote Every Frame.*
- **Mode:** Model only
- **Score:** 6.5/10
- **Cost:** $0 plus a few cents of Gemini
- **Time:** about 12 min. Render about 150 s for 300 frames (software GL).
- **Length/format:** 10 s, 1920×1080, 30 fps (pixel world stepped at 12 fps)

## The brief
> Build a ~10s 1920x1080 30fps piece starring an ORIGINAL tiny character … that travels through 2-3 style "worlds": (a) pixel art on a 320x180 canvas upscaled nearest-neighbour, animated on 12fps steps, with a hit-stop freeze on an impact; (b) handmade world with line-boil (re-jittered strokes 12x/sec, seeded RNG so deterministic) … Transitions between worlds must be designed, not hard cuts. AUDIO 100% synthesized … events aligned to the same timeline JSON as the visuals. Self-check loop (the key technique): render ~10 check frames, run a small script that asks Gemini … to QA a contact sheet … AND look at them yourself.

## Pipeline
1. **`timeline.js` (`window.TL`)** holds every beat: wipe, hitstop, coin, jumps, lands, anticipations, title, chime and blinks.
2. **`index.html`** is one 1920×1080 canvas.
   - **World 1** draws on an offscreen 320×180 canvas, upscaled with `imageSmoothingEnabled=false`.
   - **World 2** draws `boil()` strokes over a procedural paper canvas.
   - **Transition:** a jagged per-row clip with a code-drawn pencil scribbling down the seam.
3. **`node audio.mjs`** parses the same `timeline.js` and synthesizes:
   - an original chiptune loop, muted during the hit-stop;
   - square blips, a crunchy impact and coin dings;
   - band-passed noise for the pencil scribble, a sine pad and a scratch per title letter;
   - the result, `out/audio.wav`.
4. **Check frames** go to `out/check-sheet.jpg`, then `node qa.mjs out/check-sheet.jpg out/qa-report-pass1.md` (Gemini 3.7 Flash). Every claim is confirmed by eye, the real bugs are fixed, and it repeats for pass 2.
5. **Render:** `node ../render.mjs index.html out/t3.mp4 --w=1920 --h=1080 --fps=30 --dur=10 --audio=out/audio.wav`

## Key code patterns
**12 fps stepping plus a hit-stop freeze in one line** (`index.html:175`):
```js
const wt = t >= TL.hitstop[0] && t < TL.hitstop[1] ? TL.hitstop[0] : Math.floor(t * 12) / 12;
```
**Seeded line boil.** The RNG is keyed by stroke id and boil frame, so the wobble changes 12 times a second but is identical on every render (`index.html:111-122`):
```js
let BF = 0; // boil frame index = Math.floor(t*12)
function boil(pts, id, amp = 2.6, width = 3.2, color = "#2a2622", close = false) {
  for (let pass = 0; pass < 2; pass++) {
    const r = rng(hash(id * 7 + pass, BF)); ctx.beginPath();
    const q = pts.map(([x, y]) => [x + (r() - .5) * 2 * amp, y + (r() - .5) * 2 * amp]);
    ctx.moveTo(q[0][0], q[0][1]);
    for (let i = 1; i < q.length - 1; i++) ctx.quadraticCurveTo(q[i][0], q[i][1], (q[i][0]+q[i+1][0])/2, (q[i][1]+q[i+1][1])/2);
    ctx.lineTo(q[q.length-1][0], q[q.length-1][1]); if (close) ctx.closePath();
    ctx.strokeStyle = color; ctx.globalAlpha = pass ? .45 : .9; ctx.lineWidth = pass ? width * .6 : width; ctx.stroke();
  }
}
```
**Squash and stretch that preserves volume, plus a landing overshoot** (`index.html:36-42`):
```js
for (const [a, b] of TL.antic) if (t >= a && t < b) sy = 1 - .3 * eio((t - a) / (b - a));      // anticipation crouch
for (const j of TL.jumps) if (t >= j && t < j + .16) sy = lerp(1.3, 1, eo((t - j) / .16));       // take-off stretch
for (const l of TL.lands) if (t >= l && t < l + .35) { const u = t - l; sy = 1 - .32 * Math.exp(-11*u) * Math.cos(26*u); }
return { sx: 1 / Math.sqrt(sy) * (sy < 1 ? 1.05 : 1), sy };
```
**Deterministic follow-through spring.** It is integrated from t=0 on every call, so any frame renders on its own (`index.html:45-53`):
```js
function antenna(t) { let th = 0, v = 0, dt = 1/240;
  for (let s = 0; s < t; s += dt) {
    const vx = (pipX(s+dt) - pipX(s)) / dt, vy = (pipLift(s+dt) - pipLift(s)) / dt;
    const target = clamp(-vx*.0016 + vy*.0004*Math.sign(vx||1), -.9, .9);
    v += (-90*(th - target) - 7*v) * dt; th += v * dt;
  } return th; }
```
**Designed transition.** A jagged per-row clip reveals the new world, and a boiled zigzag marks the seam (`index.html:180-190`).

## Generative prompts used
- **Gemini QA prompt** (`qa.mjs`):
  > You are a strict animation QA reviewer. This is a contact sheet (read left-to-right, top-to-bottom) … List every concrete defect per frame (number frames 1..N): clipping/intersections, elements off-frame or cut by the edge, text overlaps or typos, the character floating above or sinking below the ground, empty/black regions, unreadable contrast, broken transition seams. Then give a short list of prioritized fixes. If a frame is clean say "clean". Be terse.
- **No image, video or TTS generation.**

## What worked
- The pixel world reads well, and the hit-stop plus a 1-pixel screen shake gives the bonk real weight.
- The pencil-wipe transition changes Pip's style halfway across the frame.
- Every sound comes from math and lands on its timeline event. The chiptune mutes during the freeze.

## What failed / bugs caught
- **Caught by Gemini, confirmed by eye:**
  - The crate flash lasted the whole freeze.
  - The coin's edge-on frame read as a stray 1 px line.
  - The world label should fade before the title.
- **Gemini false positives, about half its claims:**
  - It called the scrolling background tile order "teleporting".
  - It called the mid-animation title a "truncation".
  - It demanded a coin-counter increment that happens later by design.
- **Remaining:**
  - The paper world is sparse, with an empty mid-band.
  - Pip is small in frame, and the camera never moves.
  - The voxel world was skipped.
  - The synth audio sounds retro and thin.

## Lessons to bake into the skill
- Step character poses on twos or threes (12 fps) but keep the camera smooth every frame.
- Key every random call by (element id, boil frame) so the result is reproducible and the wobble is still alive.
- Integrate springs from t=0 inside the render function. Never carry state between frames.
- Treat AI vision QA as a first filter only. Tell it which motion is intended, and confirm every claim by eye before changing code.
- Give the character at least a third of the frame height at key moments, and move the camera (push, pan or parallax).
- Fill the frame: every world needs foreground, midground and background interest.
- Use synthesized audio for prototypes. Use real music and SFX for delivery.
