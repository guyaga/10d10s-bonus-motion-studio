# The page contract (how every film renders)

A film is a static web page whose picture is a **pure function of time**. The renderer (`scripts/render.mjs`) opens it in headless Chrome, calls `render(t)` for every frame, screenshots it as JPEG and pipes it into ffmpeg, split across workers.

```js
window.DUR = 42.5;                // seconds
window.render = async (t) => {};  // draw exactly the frame at time t
window.READY = true;              // set only after fonts, images and videos are loaded
```

`SM.film({...})` in `assets/lib/motion.js` sets all three for you:

```js
SM.film({
  dur: 42.5,
  images: { storm: "kf/storm.png", eyes: "kf/eyes.png" },
  videos: { oracle: "clips/oracle-eyes.mp4" },          // all-intra encodes only (see below)
  fonts: [{ font: "400 120px 'Suez One'", he: true }, "400 40px Heebo"], // checked; logs FONT NOT LOADED if missing
  setup(a) { /* build DOM, canvases */ },
  async render(t, a) { /* draw frame t */ },
});
```

## Two formats
A page is two-format when `?ar=16x9|9x16` changes only layout: `DUR`, the schedule and the audio are format-independent. Call `SM.format({ native })` before `SM.film` (it sets the size), take per-format values from `SM.pick`, and see `references/formats.md` for the helpers, layout patterns and the render/mux/compare commands.

## Determinism rules (why they matter)
Frames render out of order and in parallel workers. Anything that depends on the previous frame, the clock or unseeded randomness makes each worker disagree and the film flickers or jumps at segment joins.
- No `Date.now()`, `performance.now()`, `requestAnimationFrame` timing, CSS transitions or CSS animations. Compute every property from `t`.
- Random only via `SM.rng(seed)` / `SM.hash()` / `SM.noise()`. For boil/jitter, seed with the stepped time: `SM.rng(seed + Math.floor(t*12))`.
- No state carried between frames. Springs and follow-through are closed-form functions of time since their trigger (`SM.spring`).
- GSAP is fine if the timeline is paused and you call `tl.seek(t)` inside `render`.

## Loops by construction
A seamless loop is designed, not trimmed (method after @flxrnc; every round-3 loop closed this way).
- **Render frames 0 … N−1, never N.** Frame N is frame 0 again; showing it twice is the hiccup at the seam. `DUR` = N / fps exactly.
- **Drive every cyclic motion from phase = frame / N with whole-number cycles:** a square turns exactly 90° per loop, a wave completes exactly 2 cycles, a breath runs 4 times. Organic drift: sample a 2-D noise along a circle (x = r·cos 2πφ, y = r·sin 2πφ) so it returns to its start, or sum a few sines with whole cycles per loop (`SM.noise` is 1-D and does not wrap).
- **Match pose and velocity at the seam.** Put the seam where motion is slowest (a drop's apex, a held pose) or make one phase function cross it unchanged (the M-41 rain falls through frame 0; the M-43 drop hangs at its apex). Springs and follow-through must be closed-form functions of time that wrap (a convolution over the last ~1.6 s, `springResp` in builds/M-47), never state carried between frames.
- **Mechanisms from position, not time:** a reel's angle from the film position F (θ = ∫dF / r), with F(N) = F(0); a coasting part gets exactly 2π of free spin.
- **Two different shapes can loop** (character → word → character) with an offscreen identity swap: a cube that leaves the top of the frame as the word's "O" returns as a leg cube; nobody sees it.
- **Frame 0 is a finished composition** (it is the poster and the first thing a GIF shows while it loads). No black opener.
- **Sound loops too:** score over two loops and keep the second, so tails wrap across the seam (audio.md §6).
- **Check:** the luma (or PSNR) step from frame N−1 to 0 must sit within the neighbouring steps (M-41: 5.81 vs 6.13–6.56); `ffmpeg -stream_loop 2 -i loop.mp4 -c copy loop_check.mp4` and watch the seam.

## Studio finish for 2D canvases
Canvas 2D films get the same finish as 3D (three TEMPLATE.md "Studio finish"): draw each subframe into the 2D canvas, upload it as a texture, add it into a WebGL2 RGBA16F target with ONE/ONE blending after sRGB→linear, then divide by the sample count and convert back with a 1/255 dither. 12 samples over a 0.45-frame shutter opened at t, Halton (2,3) jitter, `?hq=1` at 2x, Lanczos down. Working code: `assets/styles/builds/M-44/index.html` and `M-49/index.html`. Draw screen text from the frame time and the world from the subframe time.

## Video inside a film
Browsers can only seek to keyframes quickly. Re-encode every clip all-intra before using it:
```
ffmpeg -i in.mp4 -c:v libx264 -g 1 -crf 16 -pix_fmt yuv420p -an clip.mp4
```
then in `render`: `await SM.seekVideo(a.vid.oracle, t - sceneStart)` and draw it (`ctx.drawImage(video, …)` or show the element).

## Previewing while you build
Open the page through any static server (`npx serve` or `python -m http.server`), then:
- `index.html?t=12.5` freezes on one frame;
- `index.html?play` loops in real time (approximate; the render is the truth).

## Rendering
```
node scripts/render.mjs film/index.html --every 1.5          # contact sheet → film/out/sheet.jpg
node scripts/render.mjs film/index.html --stills 3.2,3.4,3.6 # key-action strip
node scripts/render.mjs film/index.html --from 20 --to 50    # sample section → film/out/video.mp4
node scripts/render.mjs film/index.html --fps 30 --workers 3 # full film
node scripts/mux.mjs film/out/video.mp4 film/audio/mix.wav film/<name>.mp4 --fps 30 --grain 2
```
Measured: about 0.04–0.15 s per 1080p frame with 3 workers on a GPU machine. If GPU flags fail, `--cpu` works but is roughly 10× slower. Draw film grain with `--grain` at mux time, never in the page: grain makes every frame incompressible and slow.

## Page gotchas (from the catalog samples)
- Name your drawing function `draw` (or anything but `render`): `SM.film` owns `window.render`. It guards the recursion now, but a global `render` still confuses readers of the code.
- List every font weight you draw on a canvas in `SM.film({fonts})`, e.g. `"700 46px Heebo"`; unlisted weights fall back on the first frames. Mark faces that must carry Hebrew: `{ font: "800 96px Heebo", he: true }`.
- `render.mjs --every` writes stills as `out/stills/s_000_0.00s.jpg` (index + time), not frame numbers.
- A shared schedule for picture and sound: put event times (typing, plate sweeps, landings) in one `script.js` / ESM module that both the page (`<script src>`) and your audio script (`import`) read, so every hit lands on its frame.
- `destination-out` cuts go through to the scene under the canvas; do cut-outs in their own offscreen canvas.
- A schedule that both the page and Node must read: if the page loads it as a classic `<script src="line.js">` (setting `window.X`), load the same file in Node with `vm.runInThisContext(fs.readFileSync("line.js","utf8"))` and read `globalThis.X` — no bundler, no ESM/classic mismatch.
- Eased clip-rect reveals: ease the rect's position and its width with the SAME eased value, or the window slides the wrong way (the middle of the word appears first).
- Hebrew + digits in canvas: a hyphen or dot between Hebrew and a number can land on the wrong side ("מ-15.10"), and "39 ₪" renders as "₪ 39". Lay mixed lines out with `SM.runsRTL` (numbers, prices, times and dates as their own LTR runs) or use words ("15 באוקטובר").
- Pills, buttons and chips: size them with `SM.badge` from the measured text (padding ≈0.9 em sideways, 0.5 em vertically). Guessed widths overflowed in several samples.
- `destination-in` per `fill()` keeps only that one sub-path and wipes everything else on the canvas (a town layer rendered flat black). Draw the whole silhouette into its own canvas first, then mask with one `drawImage`.
- Canvas text state persists on a reused context: `letterSpacing`, shadows and `direction` leak into the next reveal. `SM.runsRTL`/`SM.badge` reset them; reset them yourself elsewhere.
- Clamp before geometry: anything computed from a spring or a `t − t0` before its trigger can go negative (`ctx.arc` throws IndexSizeError on a negative radius).
- Explainer/lesson hook structure that worked (M-22): question → the bad habit as a character ("the suspect") → 3 evidence gags → verdict → answer strip + CTA. Leave a free band for the answer strip from the start; don't let the end card cover the evidence.

## Helpers in motion.js (added from the catalog samples)
| Helper | For |
|---|---|
| `SM.path(pts)` → `{len, at(s), tangent(s)}` | resampled polylines (index clamped, so no NaN tip in the last frames) |
| `SM.curveTime(path, {slow})` | pen timing: fast on straights, slow into curves (one-line drawing) |
| `SM.writeOn(ctx, path, p, {width, wobble, seed, t, boilFps, timing})` | stroke draw-on with hand wobble; returns the tip for a nib/marker sprite |
| `SM.revealRTL(ctx, text, x, y, p, {font, stroke, feather})` | Hebrew right-to-left text reveal; `stroke` = same-colour outline (marker look); returns the reveal front x |
| `SM.stamp(label, {erode})` + `SM.stampSlam(t, t0)` | rubber stamp canvas (own canvas, eroded) + slam scale; CTA stamps erode ≤ 0.15 |
| `SM.gold(ctx, y0, y1, off)` + `SM.sheen(ctx, x0, x1, p)` | deco gold gradient + a shine sweep (draw the glyphs twice; source-atop fails on opaque canvases) |
| `SM.tone(ctx, x, y, w, h, {cell, amt(u,v)})` | gradient halftone (dot size as a function of position), one batched path |
| `SM.paperPattern(ctx, hex, {seed})` | seamless paper texture (blobs wrap ±size, so no tiling grid) |
| `SM.iso.project / box / face / shadow` | isometric scenes; `face()` sets a transform so signage sits flat on a wall |
| `SM.depthScale(z, c, F)` | one-point perspective tunnels (M-19): scale = F / (z − c); draw the final scene at the last layer's depth |
| `SM.camKeys([[t,x,y,s,cut?],…])` | camera keys where some are hard cuts and the rest ease |
| `SM.remap(t, {...})` + `SM.drawVideoBlended(...)` | stretch one 5 s AI clip over an 8–10 s film (see generative.md §3b) |
| `SM.runsRTL(ctx, runs, x, y, {font, color, gap, align, measure, reveal})` | one line of Hebrew + fixed-LTR runs (numbers, prices, times, dates) laid out right→left in reading order; each run may carry its own font/colour; returns `{x0, x1, w, parts}` so the next element is placed from measured widths; `reveal` opens it from the right |
| `SM.price("129", {curFont, curScale, before})` | a price run for `runsRTL`: "129 ₪" on screen (₪ right of the digits, ~0.75×); `before:true` → "₪129". Set the ₪ in Heebo/Rubik/Secular One, never Alef/Suez One/Karantina |
| `SM.badge(ctx, {text \| runs, font, x, y, align, padX, padY, radius, fill, stroke, color})` | pill / button / price chip sized from the measured text with generous padding (0.9 em × 0.5 em by default; `"24px"` for pixels); `y` is the vertical centre; returns the box |
| `SM.ease.<name>` | a misspelt or missing ease throws `SM.ease.x does not exist. Valid eases: …` instead of a cryptic "not a function" |
