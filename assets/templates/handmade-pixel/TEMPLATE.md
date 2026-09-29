# handmade-pixel
> "Written, not generated": 12 fps pixel world with hit-stop, a pencil wipe into a line-boil paper world. Zero assets.

Proven: lab test T3 (6.5/10). Mode: model only; every pixel and sound comes from code.

## Adapt
- All beat times and texts live in `TL` at the top (jumps, lands, anticipation windows, hit-stop, wipe, title).
- Pixel world: draw on the 320x180 `p` context in `drawPixelWorld`, scaled up nearest-neighbour. Paper world: use `boil(points, id)` for any wobbly pencil stroke.
- Pip (an original robot) shows squash & stretch, anticipation, landing overshoot and a spring antenna recomputed from t=0 each frame.
- Sound: `sfx.mjs` has `blip`, `coin`, `boing`, `thud`, `paper` and `impact`. Put them in an events file with the TL times and mix.

## Pitfalls seen (T3)
- The paper world is sparse and the camera never moves. Add a push-in or parallax and more staging.
- The character is small in frame. At key moments the subject should fill at least a third of the frame height.
- Math audio sounds retro and thin; that's fine for this look, but use real sounds for other styles.
