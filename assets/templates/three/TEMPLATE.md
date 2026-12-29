> three.js scene on the film contract: importmap (three 0.169 + addons), exact-size renderer, ACES tone mapping, bloom + OutputPass (sRGB), seeded, time-driven. Base for M-31, M-39, M-40 and any 3D-in-code style. The round-3 3D styles (M-41, M-42, M-43, M-45, M-46, M-47, M-48) start from their own reference build in `assets/styles/builds/M-xx/` (three 0.160.0), which already carries the studio finish below.

# three template

Start: `node scripts/new-film.mjs three ./my-film [--aspect 9:16]`, then edit the CONFIG block and `build()` / `draw(t)` in `index.html`.

## Rules (each one cost a sample a re-render)
- **Update first, render last.** In `draw(t)` set every mesh, light, camera and texture from `t`, then call `composer.render()` once at the end. Anything changed after the render shows one frame late.
- **Linear colours.** ShaderMaterial colours and emissive strengths are linear; after OutputPass they come out 3–5× brighter. Subtle glows need ~0.005–0.01, not 0.05.
- **Never a silhouette.** Keep two rim lights on at all times so dark products still show their edges; light sweeps pass over, they don't carry the only light.
- **First frame lit.** No near-black opening longer than ~0.2 s (blackdetect flags it and it reads as a glitch).
- **Seed everything** (`SM.rng(CONFIG.seed)`) so all render workers build the identical scene.
- **Springs and eases are closed-form** (`SM.spring(p)`, `SM.ease.inOutSine`) — no per-frame state.
- **A screen inside the scene:** draw the UI on a 2D canvas every frame and use it as a `THREE.CanvasTexture` (set `needsUpdate = true` after drawing). List the UI's font weights in `SM.film({fonts})` or the first frames fall back.
- **Orthographic camera looking down** (iso islands): the frame is all ground/sea — fade the sea's alpha radially and draw a screen-space gradient sky quad first.
- **Sound from the same schedule:** put layout + landing times in one ESM module that both the page and your score script import (e.g. one note per placed piece).

Render speed seen: ~0.08–0.11 s/frame at 1080p with bloom + shadows on a GPU machine.

## Studio finish (the final look for every 3D piece)
After @flxrnc's Motion Lab render recipe, proven on seven round-3 films. Drafts stay at 1x and 1 sample; turn this on for the locked picture.
1. **2x supersample.** `?hq=1` doubles `window.W/H` (3840x2160 for a 1080p film) and the canvas CSS size must equal W x H in pixels, or the frame draws into one quarter. Downsample after the render with Lanczos: `ffmpeg -i out/hq.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -crf 12 out/hq1080.mp4`.
2. **Subframe motion blur over a 0.45 shutter.** 12–16 subframes per frame at `t + (i + 0.5) / N x 0.45 / fps`: a forward shutter that **opens at t** (a 180-degree film shutter is 0.5). Never centre it: a centred shutter blends the previous shot into every cut frame and mixes frame N−1 into an event on frame N. At a hard cut, clamp the subframes to the shot's end. Moves faster than about 1 unit per subframe step show steps: use 24 samples there.
3. **Accumulate in linear light.** Per subframe: Halton (2,3) sub-pixel jitter through `camera.setViewOffset`, render the scene into `rtSub` (HalfFloat, MSAA 4), add it into `rtAcc` (HalfFloat, additive ONE/ONE). Final pass: divide by N, a hue-preserving tone shoulder (linear to 0.92, blend to white only above ~2.5, no toe so brand hexes survive), sRGB, a 1/255 dither. Background quads `toneMapped: false` keep exact hexes. Bloom, if any, runs once on the accumulated image with its threshold above the brightest lit surface.
4. **The autoClear accumulation bug.** `renderer.autoClear = false` from line one, and clear by hand: `rtSub` before every subframe, `rtAcc` once per frame. With autoClear on, every render wipes the sum and the output comes out at a fraction of its brightness (about 1/3 in flxrnc's run). If a frame is uniformly dim, check this first.
5. **Hold discrete states.** Blinks, eye pixels, pixel-step limbs, glitch slices, typed characters, counters, timecodes and labels are read from the frame time and held for all subframes; only continuous transforms (position, rotation, scale, opacity) are blurred. Otherwise digits stack into a smear and pixel pops turn into see-through ghosts (only visible in HQ).
6. **Soft light and focus for free.** Move the shadow-casting light over a ~4-unit Vogel disk per subframe for a real penumbra (sharp at contact, soft away from it); jitter the camera over a Vogel-disk aperture for depth of field.
7. **Overlays from the un-jittered camera.** Clone the projection matrix before any `setViewOffset` and project overlay points with the clone, or the Halton offset is applied twice. 2D overlays (labels, lockups, HUD) are composited after the accumulation, so they are never blurred.
8. **Grain at mux only** (`mux.mjs --grain 2..3`), never in the page; build any GIF from the grain-free 1080p video.

Render: `node scripts/render.mjs index.html --fps 60 --workers 2 --q "hq=1" --out out/hq.mp4`, Lanczos down, then `node scripts/mux.mjs out/hq1080.mp4 audio/master.wav final.mp4 --fps 60 --grain 3 --mastered`. Cost seen at 4K with 12–16 samples and 2 workers on a shared RTX 3090: 0.15–0.5 s/frame (cubes and UI films at the low end, raymarched chrome and 1,000+ tessellated parts at the high end; a long raymarch shader also spends ~2 minutes compiling per worker on Windows/ANGLE, so two workers is about the limit). Reference code: `builds/M-41` (instanced cubes, light disk), `builds/M-48` (light studio, composite backdrop, radiance-only glint), `builds/M-42` (projector light and ray-marched beam).

More 3D traps from the round-3 lab (InstancedMesh culling, reflections on flat faces, eye cubes, colour landing): `references/gotchas.md`.
