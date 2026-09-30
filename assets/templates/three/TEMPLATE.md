> three.js scene on the film contract: importmap (three 0.169 + addons), exact-size renderer, ACES tone mapping, bloom + OutputPass (sRGB), seeded, time-driven. Base for M-31, M-39, M-40 and any 3D-in-code style.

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
