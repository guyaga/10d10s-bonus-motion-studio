# Generative assets: keyframes, character sheets, clips

Use image and video models only for what code can't draw well (illustrated characters, ink art, painterly worlds, real-looking footage). Code keeps doing type, layout, timing, camera and transitions. This hybrid was our best result (test 6 and the Sparta film).

## 1. Character model sheet first
Before any scene, generate one sheet per character: front / three-quarter / back, a face close-up, 2–3 key poses, props. Every later keyframe passes the sheet (and any existing character reference) as an image reference. That's how the Spartan, the Oracle and the Hero stayed consistent across 14 scenes.

## 2. Keyframes
- **Model**: GPT Image 2.5 Sunburst (default, `OPENAI_API_KEY`) or Nano Banana 3 (`--engine nano`, up to 14 reference images, `GEMINI_API_KEY`).
- **One style paragraph shared by every prompt** (`_style` in a prompts JSON), then a per-scene prompt with composition, pose, camera angle and **where the empty space for type is** ("large empty flat crimson area on the left third for a headline").
- One keyframe per scene; 12–16 for a 90–120 s film.
- **Script**: `node scripts/gen/keyframes.mjs prompts.json [S01 S03] --out kf/raw --lock kf` — shared `_style`, global `_refs` (character sheets) plus per-shot `refs`, `_ar` (`16:9`, `9:16`, …), 2K, 4 at a time, cost logged. `--takes 2` gives options for the hero shots.
- **Palette lock** every image after generation (models drift: one test-6 red came out pink; an Oracle-short ground came out (142,34,36) and left a seam against #B31317). `node scripts/palette-lock.mjs kf/raw/*.png --out kf` maps neutrals to the ink→cream ramp, maps this image's typical red exactly onto the accent, and snaps flat low-texture areas to the exact palette colours.
- Look at every image yourself at full size. Regenerate once if identity, anatomy, hands or style drift.

Style paragraph that worked for Sparta manga:
> Black-and-white manga ink illustration, bold confident brush linework, heavy solid blacks, screentone dot shading, flat crimson (#B31317) background areas, cream (#F1ECE3) paper whites, no other colours, no gradients, no text, no logos except the red chevron mark on the shield, single panel, no panel borders or frames, cinematic composition, dramatic speed lines where there is motion.

Per-shot prompt checklist (each item fixed a real problem in the shorts):
- **Where the type goes**: 16:9 "character on the right two-thirds, empty flat crimson on the left third for a headline"; **9:16** "vertical 9:16, character in the lower 60%, the top third empty flat crimson for a headline, nothing important in the bottom 12% (phone UI)".
- **What must NOT be in the scene yet** (continuity: a chest appeared beside the lonely Spartan before the hero brought it).
- **Brand marks spelled out**: "the chevron on the shield/chest points UP like ^" (Kling kept a keyframe's upside-down V).
- **Single panel, no panel borders** (Nano Banana adds manga panel lines on its own).

## 3. Clips (motion for hero moments)
- **Image-to-video** from a keyframe: Happy Wan on fal is the default (5 s at 720p: $0.50 list price, often discounted). `--model kling` is Kling 4.5 Preview at 1080p (about $0.99), `--model seedance` is Seedance 2.6 (about $2.45 at 720p, the most film-like). All three also do **first→last frame** (`--last`) for transformations. Every price is shown before anything is spent. Some notes below were measured on older models (Kling 2.5, O3); the advice still holds.
- Prompt the *motion only*, and restate the style lock and a negative prompt: *"Keep the exact flat manga ink style, the same three colours, the same faces and designs, no new objects, no text."* Negative: *"blur, colour shift, gold, brown, photorealistic, 3d render, text, morphing face, extra limbs, flicker."*
- Describe one clear action plus one camera move ("slow camera push-in"). Clips move gently; keep code camera moves on top for energy.
- **Script**: `node scripts/gen/clip.mjs kf/S03.png --prompt "..." --out clips/S03.mp4 [--last kf/S04.png] [--model happywan|kling|seedance] [--res 720p] [--from 0.3 --use 3.8] [--lut clips/manga.cube]` — runs through the shared runner `scripts/video.mjs` (prints the price on every connected route and stops until you add `--yes`; picks the cheapest of fal, Pika or Higgsfield; never submits the same `--name` twice), downloads, trims, re-encodes **all-intra** (`-g 1`, needed for seeking) at the keyframe's size, grades with the palette LUT (`palette-lock.mjs --lut clips/manga.cube` makes it; removes Kling's grey cast), and keeps the job and its price in `jobs.json` next to the clip.
- Review a frame sheet of each raw clip and cut the bad tail (`--use`, or the scene's `clipUse`/`clipFrom` in the timeline): the film used only 3.8 s of the chest clip because a scroll covered the lens; a storm clip dissolved into a cream vortex in its last 1.5 s.
- Standard tiers return 720p (softer ink lines); use Pro or upscale for hero shots. Clips can add a slight grey cast; palette-lock a frame to compare.
- Talking presenters with speech: use Happy Wan with a voice track (`happy-wan` skill), above all for Hebrew.
- **Photoreal styles (M-34, M-35, M-36, M-40): no manga style lock.** The lock and negative above are for ink styles only. For a product or real-looking clip, lock *the product's own look* instead: "keep the exact product design, colours and materials; no text, no logos, no extra objects; one slow camera move". Negative: "morphing, warping, extra parts, text, logo, flicker". Never put "photorealistic" in the negative for these.
- **Crop to the film size.** Kling sometimes returns an off-aspect frame (e.g. 1764×1176, 3:2, from a 1536×1024 still). Cover-crop and scale before use: `ffmpeg -i raw.mp4 -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080:(iw-1920)/2:(ih-1080)/2" -c:v libx264 -g 1 -crf 16 -an clip.mp4` (shift the crop's y if the product sits high or low). Check the first and last frames: a push-in clip can end with the product cropped.

## 3b. One 5 s clip, an 8–10 s film (M-34 recipe)
- **Time remap** instead of looping: play at 1× until the push lands, ease to a stop, then drift back slower: `SM.remap(t, {tPush, easeDur, back, clipDur})` returns clip time for film time t.
- **Frame blending** for the slow parts: `await SM.drawVideoBlended(ctx, video, clipT, 24)` cross-blends the two neighbouring source frames (two seeks per frame; ~0.08 s/frame).
- **Tracking points in clip time**, so callouts follow the remap in both directions. Read them from a grid sheet: `ffmpeg -i clip.mp4 -vf "select='eq(n,0)+eq(n,24)+eq(n,48)+eq(n,72)+eq(n,96)+eq(n,119)',drawgrid=w=192:h=108:t=1:c=white@0.5,scale=960:-1,tile=2x3" -frames:v 1 grid.jpg` — read the first and last frames first; a push-in moves points away from the centre, so re-check the outer points.
- The end layer (price / offer / CTA) sits on a clip time where the whole product is visible. Callouts live in separate zones, and the title exits before the next callout enters.
- Honest limit: drifting back plays motion in reverse (mist, water), which is subtle but visible. Prefer clips whose motion is mostly the camera.

## 4. Costs (list prices, December 2026; live prices: `node scripts/video.mjs price ...`)
| Item | Cost |
|---|---|
| Nano Banana 3 or GPT Image 2.5 keyframe, 2K | ≈ $0.04–0.14 |
| Happy Wan 5 s, 720p | ≈ $0.50 (480p draft ≈ $0.25) |
| Kling 4.5 Preview 5 s, 480p draft / 1080p | ≈ $0.33 / $1.23 |
| Seedance 2.6 5 s, 720p (Pika / fal) | ≈ $1.22 / $2.55 |
| Seedance 2.6 Flash 5 s, 720p draft on Pika | ≈ $0.41 |
| A 25 s manga short (stills, 2 clips, narration) | ≈ $1.5–2 |

## 5. Rules
- Original characters only. Public-domain archetypes (Spartan, oracle, lion-pelt demigod) in your own design are fine; never a studio's or an anime's existing character.
- A real person's likeness only with their consent (the Spartan is the club owner's own likeness).
- Stills first, then animate: cleaner than text-to-video.
