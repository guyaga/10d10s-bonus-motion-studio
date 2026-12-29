# Two formats: 16:9 and 9:16 from one page

Every catalog style can be delivered in **16:9 (1920x1080), 9:16 (1080x1920), or both**. Each style has a **native** format (INDEX.md, `styles.json` → `native`); the other one is **adapted** and must meet the same bar. Adapted means **recomposed, never cropped**: the same story, beats, timing and audio, laid out again for the new frame.

Proven on the whole catalog (pilots M-09, M-17, M-28, then the roll-out, 2026-09-30).

## 1. The contract
- One page, two layouts. The page reads its format from the URL: `?ar=16x9` or `?ar=9x16`. The style's native format is the default.
- **Only layout depends on the format**: positions, type sizes, art/plate choice, camera framing and paths, and reveal directions if they have to change. `DUR`, the schedule (beat times) and the audio are format-independent, so one master audio track serves both renders.
- **Both = one page, two renders, same audio.** Render the native format, mix and master it as usual, then render the adapted format and copy the master's audio onto it (§6).

```html
<script src="lib/motion.js"></script>
<script>
  const F = SM.format({ native: "16x9", canvas: "#c" });  // reads ?ar=, sets window.FORMAT, W/H, --W/--H, <html class="ar16x9|ar9x16">, canvas size
  const LY = F.pick({                                      // ALL frame-dependent numbers in one layout object per format
    wide: { title: [1780, 180], titleMax: 150, figScale: 1.5, cam: [[0, 0, 0, 1], [6, 120, -40, 1.2]] },
    tall: { title: [932, 330],  titleMax: 136, figScale: 1.15, cam: [[0, 0, 0, 1], [6, 0, -120, 1.1]] },
  });
  SM.film({ dur: 10, fonts: [...], setup, render: draw });  // no w/h: SM.film takes them from the format
</script>
```

| Helper | What it gives you |
|---|---|
| `SM.format({ native, canvas })` | `window.FORMAT = { ar, W, H, native, isNative, wide, tall, pick(), safe() }`; also `window.W/H`, CSS vars `--W/--H`, `html.ar16x9` / `html.ar9x16`, and `width/height` on the listed canvases (a canvas with a hard-coded size needs both this and the film size, or the renderer falls back to 1920x1080) |
| `SM.pick({ wide, tall })` or `SM.pick({ "16x9": a, "9x16": b })` | the per-format value; throws when the current format has none, so a missing layout is loud |
| `SM.safe()` | safe box `{ x0, y0, x1, y1, w, h, cx, cy }`. **9:16: x 88–932, y 278–1480** (the IG box 60–960 × 250–1500 inset for type; centre x = **510**, not 540). **16:9: title-safe x 96–1824, y 54–1026.** `SM.safe({ inset: 0 })` = raw box |
| `SM.fitFont(text \| lines, "800 160px 'Suez One'", maxW, { min })` | canvas: largest px (≤ the font's px) that fits `maxW` → `{ px, font, w }` |
| `SM.fitText(el, maxW, maxPx, minPx)` | DOM: fits a one-line (`nowrap`) title; returns px. An RTL `nowrap` line wider than its box spills to the LEFT and looks ~100 px off-centre: fit it |
| `SM.fitsRow([w1, w2], width, gap)` | does a side-by-side pair still fit on one row? In 9:16 most don't: stack them |
| `SM.coverSrc(sw, sh, W, H, { fx, fy, zoom })` | cover-crop source rect for `drawImage` (plates, footage); `fx(t)` from your own keys = a tracked crop |

Rules that keep the native output identical:
- DOM styles: write the native CSS as is and put every adapted override under `html.ar9x16` (or `html.ar16x9`).
- Canvas code: either one `LY` object per format with the native values untouched, or separate `stateX9()` functions dispatched by `F.tall`, leaving the native states byte-for-byte as they were. Longer term, split each state into `layoutX(F)` (numbers) and `drawX(t, L)` (choreography).
- A schedule file that the audio script also loads (`vm` / import): let it read `?ar=` from `location` when there is one; the audio (no `location`) always gets the native geometry, and the event times are the same in both.
- Keep the seekable contract: `SM.format` runs once at load, every frame is still a pure function of `t` (contract.md).

## 2. Phone rules (9:16) and filling the frame
- All type ~28 px inside the IG box: **x 88–932, y 278–1480** (`SM.safe()`). Nothing touching an edge. Overlays centred on x 510, never pinned in corners. After each state settles, check no glyph is clipped by a mask (render the rest frame with clipping on and off and diff them).
- **Hebrew body ≥ 44 px** (≥ 40 px for tertiary lines), headlines big, subtitles 72–80 px (`voice/subs.mjs` does this). Drop a secondary English row rather than set it tiny.
- Key action inside the box too. Moving figures may dip their contact points ≤ 40 px below y 1500 (the ground usually lands in the bottom UI band).
- **No empty bands**, in either direction. The first M-28 16:9 left the bottom 30 % empty and was sent back. Balanced margins; a header band and a footer/CTA band are fine, a void is not.
- **Never fill the extra space with bigger versions of the same boxes.** Add a second view of the same data driven by the same times (a hero number, a total, a live mirror of the current item), so the sound still lands.
- Pills and chips from measured text (`SM.badge`); decoration (flourish, swatch + arrow) centred as one unit from measured widths.
- 16:9 keeps inside title-safe (`SM.safe()` in 16:9).

## 3. Wide → tall (16:9 native → 9:16)
- **Stack pairs.** Anything side by side becomes stacked in reading order: word | numeral → word / English twin / numeral, the hero numeral taking the leftover height. Width-fitted words get short in a 844 px measure: cap them at ~20 % of the band and give the height to the hero. Check every same-row pair with `SM.fitsRow`; stack or shorten what fails ("Thursday – Saturday" → "Thu – Sat").
- **Text column + art below/above.** Put the text block in a quiet band (sky, wall, table top) at the top of the safe box and the subject below it, or the reverse; centre the block on x 510.
- **Break long display strings on meaning**: a date → `12–14 / 11.26`; two Hebrew words → two right-aligned lines at the same size.
- **Grids re-shape** with the same fill order (10×4 → 20×2 across the measure). Bars with two labels become two rows (Hebrew right on top, English left under it). Row wipes: scale the band count with H (6 → 8) so a band stays about one grid row tall.
- **Switch the object, not the crop**: a handscroll becomes a hanging scroll, a wide proscenium a tall one, a 320x180 pixel level a 180x320 level, a wide plate a companion tall plate. The camera story (close-up → travel → pull-back) stays; only its keys are re-aimed.
- **Scale figures to the frame's short side**, not its height (a rider sized for 1080 px of height took over a 1080 px-wide frame: 1.5 → 1.15). Figure scale is a layout value.
- **Follow-cams need a per-format zoom**: in 9:16, zoom ≤ 1080 / (widest element on screen + 100).
- Trails and blooms: add rows bottom-up for the tall frame instead of stretching the existing ones.
- Theatre/frame styles: fill the IG top and bottom bands with frame furniture (a deeper valance, an apron with footlights), not letterbox bars.
- Code-drawn worlds: draw the scene in fixed scene units and show it through a per-format gate (crop + scale). Put new art at negative y (extra storeys, sky) for the tall gate; characters, beats and masks need no retiming. Effects sized by aspect (film-damage burn radii) must follow the gate's aspect.
- A cursor becomes a thumb-tap marker on the same beats (phones have no pointer).
- Header: drop an English running label in 9:16 and keep the Hebrew cluster.

## 4. Tall → wide (9:16 native → 16:9): use the width
- **List right + hero panel left.** In RTL the primary sequence (list, steps, cards) goes in the right column, where reading starts; the left column holds a hero derived from the same schedule (the current item at poster scale, swapping on every beat and ending on the winner/total). CTA bottom left, where the eye ends. Keep the native component sizes (the 860 px card worked unchanged).
- **Fill the height**: a header band across the top (eyebrow + one-line title right, date/subtitle left), the columns through the middle, the CTA band at the bottom. A title that stacked on two lines in 9:16 usually goes to one line (keep both slam beats).
- The hero panel must not wait empty: give it an intro state (a teaser) until the first item arrives.
- Speaker + captions reel: speaker hero on the left, captions and hook in a right column; end card split (answer right, avatar + CTA left). Don't centre a hook across the width if the hero springs in under it.
- A centred tall column with empty sides is a fail.

## 5. Art, 3D and footage
**Illustrated / image plates.** Never crop to a sliver. If the plate's short side covers under ~60 % of the target frame, pan inside the plate (if it has the height), re-lay the layers, or generate a **companion plate** for the other orientation:
- Generate it with the original plate as the reference image: GPT Image 2.5 (`gpt2-image` skill), or `scripts/gen/keyframes.mjs` with the plate in `refs` and `"ar": "9:16"`. With Codex, **pass a JPEG copy of the reference**: PNG refs can fail silently (Codex reports "Unknown filter method" and saves the reference itself as the result). Check the output's size matches the requested aspect before using it.
- Prompt with explicit bands: a quiet band for text, the subject band, a quiet band for the UI zone. Codex under-delivers percentages ("0–40 % wall" came out ~30 %), so name what must stay out: "the roof, arch and awning must all start BELOW 46 %".
- **Mirror padding**: a 2:3 plate that can't cover 9:16 at the zoom you need can be padded to the exact aspect by mirroring a plain band (wall, table). Mirroring the top band drops the subject lower and leaves the wall for type.
- Code-derived layers (ink extraction, glow masks, stroke reveals) usually run unchanged on the companion plate; re-check thresholds on the sheet.

**3D (three.js).** Change the camera per format, never crop: `camera.fov`, distance, `lookAt`/target and path keys come from `F.pick`. Frame the subject by its **width** in 9:16 (dolly back or widen the vertical FOV until it sits inside x 88–932), and aim so it centres on the safe box (y ≈ 880, x ≈ 510; `camera.setViewOffset` or a lookAt offset), leaving the top band for type. Set `renderer.setSize(F.W, F.H)` and `camera.aspect = F.W / F.H`.

**Footage (Kling clips, recordings).**
- Subject fits the tall frame (a presenter usually does): a centred or **tracked crop** (`SM.coverSrc` with `fx(t)` keyed to the subject).
- It doesn't fit: a new plate + clip for that format (Kling), not a crop.
- A static edge above/below the clip: **extend from live pixels**. Place the clip at its own aspect lower in the tall frame and fill the missing wall above with a canvas that stretches and blurs the clip's own top ~100 rows, masked into the clip over ~100 px. It follows the light and camera push, with no seam (cheaper and more faithful than a plate or a new clip).

**One generation at a time.** Run Codex and Kling jobs one after another, never in parallel. If several agents share the machine, guard each with a lock file (wait while it exists, create it, run, delete it in `finally`); on Guy's machine: `D:\Claude Animation\sparta-series\.codex.lock` and `.kling.lock`.

## 6. Render, audio, delivery
```
node scripts/render.mjs film/index.html                                   # native (say 16:9) → out/video.mp4
node scripts/render.mjs film/index.html --ar 9x16 --every 0.625 --safe ig # adapted sheet → out/sheet-9x16.jpg (IG zones drawn)
node scripts/render.mjs film/index.html --ar 9x16                         # adapted → out/video-9x16.mp4
node scripts/mux.mjs film/out/video.mp4 film/audio/mix.wav film/M-xx.mp4 --grain 2            # native master as usual
node scripts/mux.mjs film/out/video-9x16.mp4 film/M-xx-9x16.mp4 --audio-from film/M-xx.mp4 --grain 2
node scripts/deliver.mjs film/M-xx-9x16.mp4 --id M-xx-9x16 --out film --poster 9.2s     # or --id M-xx --ar 9x16
```
- `render.mjs` takes the size from the page (`window.W/H`, set by `SM.format`), so `--ar 9x16` (= `--q "ar=9x16"`) is all it needs. `--ar` also suffixes the default outputs (`video-9x16.mp4`, `stills-9x16/`, `sheet-9x16.jpg`), so the native files are never overwritten. `--safe` draws the IG zones on a 9:16 page and title-safe on a 16:9 page.
- `mux.mjs --audio-from` copies the master's audio stream bit-for-bit (no second loudnorm) and cuts to the video length with `-t`. Don't mux by hand with `-shortest`: it dropped the last frame (299 of 300) because AAC priming ends the audio a hair early.
- `deliver.mjs` sizes the loop by its short side (720 → 720x1280 for 9:16). Names: native `M-xx.*`, adapted `M-xx-9x16.*` or `M-xx-16x9.*`, sheets `sheet-9x16.jpg`.
- `--stills` / `--every` wipe `<out>/stills*/` first: render into a scratch folder if the out folder holds files you need.

## 7. Native-regression check (before you deliver the adapted one)
The native render must stay the same after you add the adapted layout.
```
node scripts/render.mjs film/index.html --stills 1,3,5,7,9 --out film/_base/x.mp4        # BEFORE editing: baseline stills
node scripts/render.mjs film/index.html --stills 1,3,5,7,9 --compare film/_base/stills    # AFTER: PSNR per still
```
- GPU canvas is **not bit-exact** run to run: two renders of an untouched page gave 62–99 dB (shadowBlur and filters are the worst). So judge against the page-vs-itself noise: render the baseline twice to see the floor, and read ≥ 70 dB as the same picture. For inf, render both sides with `--cpu` (slower, bit-stable).
- A real regression shows far lower (a moved box or missing layer is ~30 dB). Look at any still below 70 dB.
- A full re-render vs the approved master lands ~50–54 dB because of grain and encoding; that is not a regression.

## 8. Checklist
- [ ] `SM.format({ native })` at the top; every frame-dependent number in `F.pick` / `LY`; adapted CSS under `html.ar…`
- [ ] Same `DUR`, schedule and audio in both formats
- [ ] 9:16: everything in x 88–932 / y 278–1480, Hebrew body ≥ 44 px, overlays centred, `--safe ig` sheet reviewed
- [ ] 16:9 from 9:16: two columns in RTL order, the height filled, no centred column with empty sides
- [ ] No empty bands, no crop to a sliver, no clipped glyph at rest
- [ ] Native regression checked with `--compare` (≥ 70 dB, or inf with `--cpu`)
- [ ] Adapted master via `mux.mjs --audio-from`, delivered with `-9x16` / `-16x9` names

## 9. Export for X (GIF and MP4)
After @flxrnc's export notes and X's media limits; proven on M-41, M-43 and the 02 lab loop.
| Spec | GIF | Video |
|---|---|---|
| Size | ≤ 15 MB | 140 s without Premium |
| Frame | up to 1280 wide, **at most 1080 high** | 1920x1080 for 16:9; aspect between 1:3 and 3:1 |
| Frames | **at most 350** (24 fps → 14.5 s max) | up to 60 fps |
| Format | one palette, loops forever | H.264 High, yuv420p, AAC, `+faststart` |
```
# GIF: 24 fps from the grain-free 1080p render, one palette for the whole clip (square: 1080, never 1200 high)
ffmpeg -i out/video1080.mp4 -vf "fps=24,scale=1080:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" -loop 0 out/raw.gif
python -I -X utf8 scripts/gifdelay.py out/raw.gif final.gif 4,4,4,4,4,5     # the 40/50 ms trick
# MP4 for an X post
ffmpeg -i final.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -movflags +faststart final-x.mp4
```
- **The 40/50 ms trick.** GIF delays are stored in hundredths of a second, so a 24 fps frame (41.7 ms) can't be stored exactly; ffmpeg rounds every frame to 40 ms and the loop runs 4% fast, off the beat grid. `scripts/gifdelay.py` rewrites the delays as five frames at 4 cs and one at 5 cs (250 ms per 6 frames = exactly 24 fps): a 6 s loop stays 6.00 s, a 10 s loop 10.00 s.
- **350-frame cap:** at 24 fps that is 14.5 s; a 4–10 s loop (96–240 frames) fits. Longer pieces go as MP4.
- **Max 1080 high:** a 16:9 GIF at 1080 high is wider than X allows; scale 16:9 to 1280 (or 720) wide, square to 1080x1080.
- **GIF size is motion, not dither:** grain made one GIF 23.8 MB (11.2 MB from the grain-free render), and 1,056 moving cubes changed every pixel (38 MB at 1200 px; 14 MB at 720 px and 112 colours). Build from the pre-grain video, then shrink width or colours (`palettegen=max_colors=112`); turning dither off saves only ~5%.
- **Loop check:** play it three times back to back (`ffmpeg -stream_loop 2 -i final.mp4 -c copy loop_check.mp4`) and watch the seam (contract.md, "Loops by construction").
