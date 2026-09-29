# T4 · Paper storybook: "Why is the sky blue?"
- **Technique(s) proven:** the five-block director's storyboard prompt, a procedural paper-cutout look (grain, torn edges, white cut outline, drop shadows), seeded 12 fps boil, a puppet-stage frame, a continuous scroll-roll transition, Gemini TTS narration, and lip sync driven by loudness
- **Source:** Andy Lo, *Claude Opus 5.5 Is Insane for Educational Animations*
- **Mode:** Model only (+ TTS)
- **Score:** 7/10
- **Cost:** about $0 (a few cents of Gemini TTS)
- **Time:** about 25 min. Render about 10 min (full-page PNG screenshots).
- **Length/format:** 17 s (the plan was 12 s; the VO ran long), 1920×1080, 30 fps with 12 fps boil

## The brief
> Write director-prompt.md in Andy's 5-block structure (STYLE / MAIN CHARACTER / TRANSITIONS / SCENES with timestamps + VO / SOUND & TECH) for a ~12s, 2-scene explainer on a simple topic … with an ORIGINAL narrator character … Generate the VO lines with Gemini TTS … warm storybook narrator … compute an RMS loudness envelope per frame (30fps) from the VO → mouth.json … puppet-stage framing … paper textures … stop-motion "boil" stepped at 12fps with a seeded RNG, parallax layers, one seamless paper transition … mouth open amount driven by mouth.json.

The full director prompt is saved in `director-prompt.md`.

## Pipeline
1. **Write `director-prompt.md`** with the five blocks: style, the character Pip (an original paper fox with a teal scarf and a kite), the transition, 2 scenes with the VO lines, and sound/tech.
2. **Voice:** Gemini TTS (gemini-tts skill, voice **Sulafat**, warm storybook delivery) writes `out/vo1.wav` and `out/vo2.wav`, about 7.9 s each, so the film grew to 17 s.
3. **`node audio.mjs`**:
   - places the VO at 0.4 s and 8.8 s;
   - synthesizes the music box (plucked sine partials), paper rustles and blue "tings";
   - mixes them into `out/mix.wav`, with the music at 0.045 under the VO;
   - computes the 30 fps loudness curve from the VO only, then normalizes and smooths it into `mouth.json` / `mouth.js`.
4. **`index.html`** draws on canvas:
   - `rough()` gives torn, jittered edges keyed by `BF = floor(t*12)`;
   - `paper()` fills with grain, a white outline and a drop shadow;
   - the puppet stage has curtains, a kraft border and a wooden floor;
   - the camera pushes toward the sun, then the sky backdrop rolls up, revealing the navy "inside the air" layer.
5. **Check sheets** 1–3 were read by eye, fixes made, then the final render: `node ../render.mjs index.html out/t4.mp4 --w=1920 --h=1080 --fps=30 --dur=17 --audio=out/mix.wav`

## Key code patterns
**Loudness → mouth envelope, computed from the VO only** (`audio.mjs:63-71`):
```js
const hop = SR / FPS, frames = Math.round(DUR * FPS), env = [];
for (let f = 0; f < frames; f++) {
  let s = 0; const a = Math.round(f * hop), b = Math.min(N, Math.round(a + hop * 1.5));
  for (let i = a; i < b; i++) s += vo[i] * vo[i];
  env.push(Math.sqrt(s / Math.max(1, b - a)));
}
const mx = Math.max(...env), m = env.map((e) => Math.min(1, Math.max(0, (e / mx - 0.06) / 0.55)));
const sm = m.map((v, i) => +(0.25 * (m[i-1] ?? v) + 0.5 * v + 0.25 * (m[i+1] ?? v)).toFixed(3));
fs.writeFileSync("mouth.json", JSON.stringify({ fps: FPS, tings: TINGS, v: sm }));
```
**Mouth drawn from the envelope** (`index.html:174-178`):
```js
const mh = 2 + m * 17;
ctx.fillStyle = "#4a1f1a"; ctx.beginPath(); ctx.ellipse(0, -2 + mh * .5, 9 + m * 4, mh * .5 + 1, 0, 0, 7); ctx.fill();
if (m > .35) { ctx.fillStyle = "#e0707a"; ctx.beginPath(); ctx.ellipse(0, -2 + mh * .78, 6, mh * .2, 0, 0, 7); ctx.fill(); } // tongue
```
**Torn paper edge that boils at 12 fps** (`index.html:37-47`):
```js
function rough(pts, amp, key, closed = true) {
  const out = [], n = pts.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n], len = Math.hypot(x2-x1, y2-y1), steps = Math.max(1, Math.round(len / 14));
    for (let s = 0; s < steps; s++) { const k = s / steps, j = i * 97 + s;
      out.push([lerp(x1, x2, k) + (hash(key, j, BF) - .5) * amp, lerp(y1, y2, k) + (hash(key + 7, j, BF) - .5) * amp]); }
  }
  return out;
}
```
**Scroll-roll transition** (`index.html:236-247`). The new layer is drawn underneath, the old one is clipped above `rollY`, and a gradient cylinder with a shadow sits at the edge:
```js
const roll = ease(seg(t, 8.2, 9.4)), rollY = lerp(FLOOR, IN.y - 60, roll);
if (roll > 0) drawAirLayer(t);
if (roll < 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, rollY); ctx.clip(); drawSkyLayer(t); ctx.restore();
  if (roll > 0) { /* linear-gradient cylinder, shadowBlur 20, roundRect at rollY, radius 26+16*roll */ } }
```
Camera push toward the sun: `cz = 1 + .08*push`, centred by lerping to (1150, 440), then settling after the roll (`index.html:232-235`).

## Generative prompts used
- **Director prompt:** see `director-prompt.md`. It sets the style (paper cutout, 12 fps boil, puppet stage), the character (the paper fox Pip), the transition (the sky rolls up like a scroll), 2 scenes with VO, and sound/tech.
- **VO lines, Gemini TTS, Sulafat, warm storybook delivery:**
  1. "Why is the sky blue? Sunlight is secretly every colour, all mixed together."
  2. "Tiny bits of air bounce the blue light all around, so blue fills the whole sky."

## What worked
- It reads like a real picture book: grain, torn white-edged cutouts, soft shadows and the stage frame.
- There is one continuous move with no hard cuts: the push-in, then the sky rolls up to the navy layer.
- The science beat is visual: red and yellow pass straight through, blue bounces out with a "ting" on each burst.
- The loudness lip sync worked end to end with no manual timing.

## What failed / bugs caught
- **Caught by eye on check sheets:**
  - The camera push exposed dark gaps and dropped Pip below the floor and behind the curtain.
  - The rainbow fan covered the kite.
  - The title was clipped by the curtain.
  - All were fixed.
- **Remaining:**
  - Pip barely acts (a head bob, blinks, tail sway, scarf flutter), and he slides instead of walking.
  - The mouth only opens and closes, with no mouth shapes, and is subtle at this size.
  - The ending has no final beat.
  - The music box is generic, and the render was slow.

## Lessons to bake into the skill
- Write the five-block director prompt before any code. It is the fastest route to a coherent first cut.
- Time scenes from the real TTS durations, not the plan. TTS usually runs long.
- Compute lip sync from the dry VO track (before the music), smooth it over 3 frames, and close the mouth fully in pauses.
- Make paper looks procedural: jitter keyed to the boil frame, a white cut outline and a soft offset shadow.
- Clamp every camera move to the set bounds, and check the push at its most extreme frame.
- Give the narrator real acting beats (anticipation, gestures on key words, a walk cycle) and a clear final beat.
