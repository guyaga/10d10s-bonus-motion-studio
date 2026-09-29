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
  fonts: ["700 120px Karantina", "400 40px Heebo"],      // checked; logs FONT NOT LOADED if missing
  setup(a) { /* build DOM, canvases */ },
  async render(t, a) { /* draw frame t */ },
});
```

## Determinism rules (why they matter)
Frames render out of order and in parallel workers. Anything that depends on the previous frame, the clock or unseeded randomness makes each worker disagree and the film flickers or jumps at segment joins.
- No `Date.now()`, `performance.now()`, `requestAnimationFrame` timing, CSS transitions or CSS animations. Compute every property from `t`.
- Random only via `SM.rng(seed)` / `SM.hash()` / `SM.noise()`. For boil/jitter, seed with the stepped time: `SM.rng(seed + Math.floor(t*12))`.
- No state carried between frames. Springs and follow-through are closed-form functions of time since their trigger (`SM.spring`).
- GSAP is fine if the timeline is paused and you call `tl.seek(t)` inside `render`.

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
