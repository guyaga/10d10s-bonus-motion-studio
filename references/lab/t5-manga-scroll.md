# T5 · Manga scroll studio (original swordswoman)
- **Technique(s) proven:** a consistent character across two AI keyframes (the second made with the first as reference), a first→last-frame Kling transition, an all-intra re-encode for scrubbing, a scroll-scrubbed pinned hero, a horizontal slice-band wipe, numbered list rows that fill red, and a scripted scroll recorded to video
- **Source:** Louis Borrego, *Opus 5.5 is INSANE (next level 3D animation)*, the visual style reference
- **Mode:** Model + AI gen + web
- **Score:** 7.5/10
- **Cost:** about $0.70 for Kling (5 s × $0.14/s) plus two gpt-image images (cost not read back)
- **Time:** about 16 min. Recording about 6 min for 12 s.
- **Length/format:** a 12 s demo recording at 1920×1080, 30 fps, plus a live scrollable `index.html`

## The brief
> Use an ORIGINAL character only … a swordswoman with a white scarf … (1) generate 2 keyframe images 16:9 in that exact style (flat crimson background, black ink manga linework, white highlights, lots of negative space on the left for type): KF-A character crouched ready, KF-B same character mid-leap slash — keep identity consistent (generate A, then B using A as reference) … (2) generate one first-frame→last-frame transition clip (~5s) with Kling via fal.ai … Re-encode it with ffmpeg -g 1 … (3) build index.html: a scroll-driven page — hero "EVERY FRAME / CUTS DEEP." … a horizontal slice wipe into a cream section with a 01–04 numbered list whose rows fill red on hover … Also expose window.READY + window.seek(t) that simulates scrolling through the page over ~12s.

## Pipeline
1. **Keyframe A (`kfA.png`)** made from text with gpt-image-2. **Keyframe B (`kfB.png`)** made with A as the reference image (gpt-image-2.5), so she stays the same character.
2. **Transition:** Kling O3 Standard image-to-video (`fal-ai/kling-video/o3/standard/image-to-video`) with the first and last frames set. It returned `raw.mp4` (5 s, 720p).
3. **Re-encode:** `ffmpeg -i raw.mp4 -g 1 … transition.mp4` (plus `.webm`), so every frame is a keyframe for smooth seeking.
4. **`index.html`:**
   - a sticky hero where `video.currentTime = progress × duration` over the first 78% of the hero;
   - line-mask headline reveals;
   - a flash when the slash lands;
   - 14 cream bands of uneven height wiping in alternating directions;
   - a cream "INK-FIRST PIPELINE." section with rows 01–04;
   - a black "Frames from the studio" grid.
5. **Demo driver:** `seek(t)` maps time to a scripted `scrollTo` curve, forces the row hover states by hand, and awaits `seeked` plus two animation frames.
6. **Record:** `node ../render.mjs index.html out/t5.mp4 --w=1920 --h=1080 --fps=30 --dur=12`

## Key code patterns
**Scroll → video time scrub** (`index.html:135-145`):
```js
function heroProgress() { const r = hero.getBoundingClientRect(); return clamp(-r.top / (hero.offsetHeight - innerHeight)); }
function update() {
  const p = heroProgress(), vp = clamp(p / 0.78);          // first 78% of the hero drives the clip
  if (vid.duration) { const t = vp * (vid.duration - 0.05); if (Math.abs(t - lastT) > 1e-3) { vid.currentTime = t; lastT = t; } }
  flash.style.opacity = (0.3 * Math.max(0, 1 - Math.abs(vp - .7) / .025)).toFixed(3);   // impact flash at the slash
}
```
**Uneven slice bands, alternating and staggered from the centre** (`index.html:130-160`):
```js
const N = 14, hs = Array.from({ length: N }, (_, i) => 0.6 + ((i * 37) % 11) / 11);   // hand-cut feel
const w = clamp((p - .8) / .2);
bands.forEach((b, i) => {
  const k = inOut(clamp(w * 1.6 - (i % 2 ? .04 : 0) - Math.abs(i - N / 2) * .035));
  b.style.transform = `translateX(${(i % 2 ? 1 : -1) * (1 - k) * 102}%)`;
});
```
**Recording a scroll page deterministically** (`index.html:175-203`):
```js
function scrollAt(t) { /* piecewise: linear through the hero (like a scroll wheel), eased between sections, holds on the list */ }
window.seek = async (t) => {
  scrollTo(0, scrollAt(t)); update();
  rows.forEach((r, i) => { const on = clamp((t - (9.0 + i*.5)) / .25), off = clamp((t - (9.5 + i*.5)) / .25);
    r.querySelector(".fill").style.transform = `scaleX(${ease(on) * (1 - ease(off))})`; });   // hover faked frame-accurately
  if (vid.seeking) await new Promise((r) => vid.addEventListener("seeked", r, { once: true }));
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
};
```

## Generative prompts used
The exact prompts were not saved to disk. That gap is itself a lesson. From the report:
- **KF-A:** 16:9, flat crimson #B31317 background, black-and-white manga ink linework, white highlights, an original swordswoman (black bob with a white streak, white scarf, belted long coat) crouched ready with a sword, and large empty space on the left for type.
- **KF-B:** the same character and style, made with KF-A as the reference, mid-leap horizontal slash.
- **Kling:** first frame KF-A, last frame KF-B, ink style kept on flat red. It added a white speed arc for the slash.

## What worked
- The palette, type (condensed caps) and ink look match the reference closely. At a glance it reads as the same kind of site.
- Identity held between the two keyframes when B was made from A as a reference.
- Kling kept the flat-red ink style.
- The all-intra encode made scroll scrubbing smooth.

## What failed / bugs caught
- **Caught by eye on the Kling frame sheet:**
  - A pose snap at about 2.2–2.5 s, with the head briefly cropped at the top.
  - The cause is that 5 s is too short between distant poses.
- **Caught by eye:** about 0.5 s of blank cream after the wipe before the heading arrives.
- **Remaining:**
  - Only one transition, where the reference chains three characters.
  - No screentone or speed lines over the type.
  - Kling returned 720p, which softens the ink.
  - The prompts weren't saved.

## Lessons to bake into the skill
- Save every generation prompt, model id, seed and cost to a `prompts.json` next to the output.
- Make later keyframes with the first one as a reference, to lock identity.
- For first→last-frame clips, keep the two poses close. Use a middle keyframe (two clips) or 7–8 s clips for big moves.
- Re-encode any clip you will seek or scrub with `-g 1`, and await `seeked` before capturing.
- Use Pro tiers or upscale when the style depends on thin ink lines.
- Stage the next element to arrive during a wipe, so a transition never ends on an empty frame.
- Add a texture layer (screentone, speed lines) over flat areas so manga looks printed.
