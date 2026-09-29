# T6 · Sparta in manga ink ("the noise")
- **Technique(s) proven:**
  - AI keyframes with a character reference (the user's Spartan likeness), a strict three-colour palette lock after generation, and a Kling image-to-video opening;
  - code motion: a GSAP type-slam timeline, blade-cut slice-band wipes, procedural speed lines, a 1-frame negative flash, a 3-frame impact shake, a notification wall;
  - Hebrew display type with verified font loading, and synthesized SFX from the same timeline.
- **Source:** Louis Borrego's style applied to Sparta (the V2 "noise" script from `sparta-variations/SCRIPTS.md`)
- **Mode:** Model + AI gen
- **Score:** 8/10 (Gemini said 8.5)
- **Cost:** about $1: four Nano Banana Pro images (about $0.55), Kling v2.5 Turbo Pro 5 s (about $0.35), and Gemini cents
- **Time:** about 20 min. Render about 6.5 min.
- **Length/format:** 22.5 s, 1920×1080, 30 fps, Hebrew on-screen text, no VO

## The brief
> Sparta-themed manga-style animation … CHARACTER: the existing Sparta "Spartan" = the user's own likeness in black armour with red trim … STYLE (strict): crimson #B31317 flat grounds, ink black #0C0B0B, manga cream #F1ECE3 — nothing else … horizontal slice/scanline wipes as the "blade cut" transition, type slams, a patterned texture wall … a wall of tiny notification/news cards … SCRIPT (Hebrew, sourced V2) … Hebrew display font: Karantina … Verify fonts actually load … PIPELINE (hybrid: AI keyframes + code motion; ~20s) … Generate 4 keyframes with nano-banano-pro … If budget allows, generate ONE Kling … Build index.html with a paused GSAP timeline … Audio: synthesize … taiko-ish low hits, blade "shing" … a notification-ping chaos bed in beat 1 that cuts to silence on the slash.

## Pipeline
1. **`node gen-kf.mjs`**:
   - sends the Spartan reference image plus STYLE + ID + SCENE prompts to `gemini-3-pro-image-preview` (16:9, 2K);
   - saves `kf/KF1–KF4.png`, with the prompts in `kf/prompts.json`.
2. **`python palette.py`** snaps every keyframe onto crimson/ink/cream and writes `kf/KFn_p.png`. KF4's red had drifted pinkish.
3. **`node kling.mjs`**:
   - sends KF1 to `fal-ai/kling-video/v2.5-turbo/pro/image-to-video` (5 s) for the swirling notification storm;
   - saves `kf/KF1_kling.mp4`, which is re-encoded to `kf/k1v.mp4` and time-stretched to scene 1 (0–4.2 s).
4. **`timeline.js` (`window.__TL`)** holds the scenes, wipes, slash time, text slam times, hype cut, day stamps, hour ticks and the full SFX cue list.
5. **`index.html`:**
   - a paused `gsap.timeline()` for the Karantina word slams (`yPercent:115 → 0`, `expo.out`, `stagger .09`);
   - canvas speed lines stepped at 12 fps and a notification-card wall;
   - 14 ink/red slice bands that cover right-to-left and exit left;
   - a flash at the slash and the hype cut, and a 3-frame shake on impacts;
   - an Oracle clock running through the hours, a week strip landing on Sunday 10:00, and "ההייפ" sliced in half.
6. **`node synth.mjs`** renders the ping chaos bed (cut at the slash), taiko hits, the blade "shing", whooshes, ticks and a drone into `out/audio.wav`.
7. **Render and review:** `node ../render.mjs … --dur=22.5 --audio=out/audio.wav`, then a Gemini watch of the MP4 (`out/gemini-critique.md`) and an eye check of the slash and title hits.

## Key code patterns
**Palette lock.** Red-ness maps to crimson scaled by value, and neutrals map to an ink→cream ramp (`palette.py:4-15`):
```python
INK=np.array([12,11,11],float); CREAM=np.array([241,236,227],float); RED=np.array([179,19,23],float)
a=np.asarray(Image.open(f"kf/{n}.png").convert("RGB")).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
sat=np.clip((r-np.maximum(g,b)-28)/80.0,0,1)[...,None]           # red-ness 0..1
lum=(0.299*r+0.587*g+0.114*b)[...,None]/255.0
neutral=INK+(CREAM-INK)*np.clip((lum-0.04)/0.86,0,1)            # ink->cream ramp
red=np.clip(INK+(RED-INK)*np.clip(np.maximum(r,1)[...,None]/170.0,0,1.15),0,255)
out=neutral*(1-sat)+red*sat
```
**Blade-cut slice wipe** (cover from the right for RTL, exit left, staggered like scanlines; `index.html:224-237`):
```js
const N=14, WD=.25;
function drawBands(t){
  let active=null; for(const w of TL.wipes){ if(t>=w && t<w+2*WD) active=w; }
  bands.forEach((b,i)=>{
    if(active===null){ b.style.transform="translateX(110%)"; return; }
    const lt=t-active, off=((i*7)%N)/N*.09; let x;
    if(lt<WD){ const p=ease.out(clamp((lt-off)/(WD-.09))); x=110-110*p; }
    else     { const p=ease.inout(clamp((lt-WD-off)/(WD-.09))); x=-110*p; }
    b.style.transform=`translateX(${x}%)`; b.style.background = i%3===1 ? "#B31317" : "#0C0B0B";
  });
}
```
**Procedural speed lines stepped at 12 fps** (`index.html:211-221`):
```js
function speedLines(c,t,cx,cy,seed,count,inner,color){
  c.clearRect(0,0,1920,1080); const r=rng(seed+Math.floor(t*12)); c.fillStyle=color;
  for(let i=0;i<count;i++){ const a=r()*Math.PI*2, w=.004+r()*.012, r0=inner+r()*260;
    c.beginPath(); c.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);
    c.lineTo(cx+Math.cos(a-w)*2400,cy+Math.sin(a-w)*2400); c.lineTo(cx+Math.cos(a+w)*2400,cy+Math.sin(a+w)*2400); c.closePath(); c.fill(); }
}
```
**GSAP slams on a paused timeline, a 1-frame flash, a 3-frame shake, and verified fonts** (`index.html:152-156, 257-282`):
```js
const tl = gsap.timeline({paused:true});
tl.fromTo(inner,{yPercent:115,scale:1.25},{yPercent:0,scale:1,duration:.45,ease:"expo.out",stagger:.09},x.t);
// in seek(t):
tl.seek(t,false);
$("#stage").style.filter = Math.min(Math.abs(t-TL.slash),Math.abs(t-TL.hypeCut))<0.5/FPS ? "grayscale(1) contrast(3) invert(1)" : "none";
// shake: alternate ±k px for 3 frames after each impact (k=14 on the big hits, 7 otherwise)
await document.fonts.load("700 100px Karantina","אבג");
window.FONTS_OK = document.fonts.check("700 100px Karantina","אבג") && document.fonts.check("700 30px Heebo","אבג");
```

## Generative prompts used
The shared prefix, used verbatim in `kf/prompts.json`:
- **STYLE (strict):** black-and-white Japanese manga ink illustration, bold brush-pen linework, heavy solid blacks, screentone dot shading, dramatic high contrast, like a premium seinen manga splash page. The ONLY colours in the whole image: flat crimson red #B31317, ink black #0C0B0B and manga cream/off-white #F1ECE3. No other hues … no skin colour (skin is cream paper with black ink hatching). No text, no letters, no logos except the mark described.
- **CHARACTER:** the man in the attached reference image, redrawn as a manga hero: same face (short dark hair, full dark beard, strong brows), black Corinthian Greek helmet, black muscle-cuirass armour with thin red trim, pleated armoured skirt, bracers. Keep him clearly recognisable as the same man.

Scenes (full text in the file):
- **KF1:** half-buried in a storm of blank notification cards, arm shielding his face. The right third is empty crimson.
- **KF2:** extreme close-up of the eyes through the helmet's T-slit. The right third is ink-black space.
- **KF3:** a horizontal xiphos slash cutting the cards in half, with speed lines.
- **KF4:** a heroic calm stance with a spear and a round shield bearing a bold crimson "^" chevron, on cream, with the right two-thirds empty.

Kling v2.5 Turbo Pro:
> Black-and-white manga ink illustration on flat crimson, animated. The paper notification cards and chat bubbles swirl violently around the Spartan in a tight vortex, fluttering and spinning past the camera; he strains against the storm, arm shielding his eyes, slight body sway. Camera slowly pushes in. Keep the exact flat manga ink style, same three colours, same face, no new objects.

`negative_prompt: "blur, colour, photorealistic, 3d render, text, morphing face"`

## What worked
- The ink art, strict palette, heavy narrow Hebrew type and blade wipes read as premium manga. The user's reaction: "the manga ink is sick, I love it".
- The Spartan stays recognisable across all four keyframes, thanks to the reference image plus the "keep him clearly recognisable" line.
- The strongest shots are the eyes close-up and the final hero frame.
- The Oracle clock, the week strip to Sunday 10:00 and the sliced "ההייפ" turn the claims into visual beats.
- The palette lock rescued an off-colour keyframe with no regeneration.

## What failed / bugs caught
- **Caught by eye:** KF4's red drifted pinkish, and the palette lock fixed it.
- **Gemini watch, confirmed:**
  - The same slice wipe was used five times and became predictable.
  - The small Oracle label was unreadable on a phone.
  - "ההייפ" was hard to read after the slice.
- **Gemini false positives:**
  - It called the Hebrew "garbled". That was mid-slide letters at its 5 fps sampling.
  - It said the SFX "missed the slash". The SFX are placed on the exact event times, and the slash and title hits were re-checked by eye.
- **Remaining:**
  - Only scene 1 moves as video. The other character shots are stills with a push-in.
  - No narration.
  - The render was slow (6.5 min).

## Lessons to bake into the skill
- Write the style block once, verbatim with hex codes, and prefix it to every image prompt. Put a character ID block with a reference image in every prompt that features the character.
- Run a palette-lock pass on every generated image before use. It is cheaper than regenerating.
- Ask for negative space on a named side in every keyframe prompt so type has a home.
- Keep a transition library and never use the same wipe more than twice in a row: slice bands, diagonal slash, ink splatter, impact zoom, halftone dissolve.
- Frame-lock the SFX for every cut and slash to the event time, and verify by eye and ear. Don't trust a 5 fps AI watch for sync.
- For Hebrew, load and `check()` the font with Hebrew sample glyphs and fail loudly on fallback.
- Keep one idea per screen with minimum hold times. Drop micro-labels.
- Animate the hero moments too (Kling/Seedance image-to-video), not only the opener.
