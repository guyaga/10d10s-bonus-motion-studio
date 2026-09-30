# blank
> Empty canvas on the film contract: CONFIG (size, palette, fps stepping, scenes), a smooth camera, a title slam. Base for any catalog style without its own template.

Use it when a style spec (`references/styles/M-xx-*.md`) says `template: blank`. The spec gives you the palette,
textures, motion rules and structure; you write the drawing code inside `draw(t)`.

Rules that keep it renderable:
- Every property is a function of `t` (no Date.now, no CSS animations, no state carried between frames).
- Randomness only via `SM.rng(seed + Math.floor(t * CONFIG.charFps))` for boil/stepping, `SM.rng(seed)` for layout.
- Characters/boil step at `CONFIG.charFps`; the camera moves every frame.
- Size lives in `CONFIG.w/h` (`--aspect 9:16` sets 1080x1920; recompose the layout for vertical).
- Titles must not start with dots or other neutral characters: the page picks text direction from the first
  character, so "...רגע" renders left-to-right. Write "רגע..." instead.
