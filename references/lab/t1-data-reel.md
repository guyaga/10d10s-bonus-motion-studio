# T1 · Data-driven reel ("5 videos. 1 map.")
- **Technique(s) proven:** data → JSON → video template, 3D card flip-ins, exponential count-ups, spring pops, SFX placed on exact event frames, synthesized music bed
- **Source:** Adrian, *Opus 5.5 Creates Killer Animated Videos & Programmatic Edits*
- **Mode:** Model only
- **Score:** 6.5/10
- **Cost:** $0
- **Time:** about 14 min total, of which the render was 8.5 min (1.7 s/frame, PNG + software GL)
- **Length/format:** 10 s, 1080×1920 (9:16), 30 fps, H.264 + AAC

## The brief
> Build a ~10s 1080x1920 9:16 reel at 30fps from a JSON data file: "5 videos, 1 map — techniques learned" countdown. Data = the 5 analysed videos (creator, title short, and a COMPUTED count of distinct techniques from each analysis file's '## 6' section bullet count … compute it with a script, don't invent). Required: data→JSON→HTML generation, 3D perspective card flip-ins (rotateY + shadow), count-up numbers with exponential ease-out, spring pop, SFX triggered at exact event frames (synthesize … whoosh/tick/impact WAVs … plus a quiet synthesized music bed), mixed with ffmpeg.

## Pipeline
1. `node data.mjs` reads `../../analysis/*.md`, counts the `## 6` bullets for each video, and writes `data.json` and `data.js` (5, 6, 6, 8, 8; total 33).
2. `timeline.js` is loaded by both the browser and Node. Its `TL.build(DATA)` lays out the cards' timing and produces one `events` list (impact, whoosh, tick, pop).
3. `index.html` is DOM + CSS 3D: `perspective:1600px`, with cards hinged on `transform-origin:0 50%`. It exposes `window.seek(t)` and sets `READY = document.fonts.ready`.
4. `node synth.mjs` renders SFX from the same `events` list into `out/sfx.wav`, plus a pad/kick bed in `out/music.wav`. ffmpeg mixes them into `out/mix.wav`.
5. `node ../render.mjs index.html out/t1.mp4 --w=1080 --h=1920 --fps=30 --dur=10 --audio=out/mix.wav`
6. Check frames with `--frames=…`, read them by eye, fix, render the final, then tile `out/t1-sheet.jpg`.

## Key code patterns
**One event list for picture and sound.** A tick is emitted on the exact millisecond each digit changes (`timeline.js:30-37`):
```js
const countVal = (n, t, s, d) => Math.round(n * expoOut(prog(t, s, d)));
T.cards.forEach((c) => {
  ev.push({ t: c.flip - 0.05, type: "whoosh", g: 0.8 });
  let last = 0;
  for (let t = c.countStart; t <= c.countStart + c.countDur + 0.01; t += 0.001) {
    const v = countVal(c.techniques, t, c.countStart, c.countDur);
    if (v !== last) { ev.push({ t, type: "tick", g: 0.5, pitch: 1 + v * 0.06 }); last = v; }
  }
  ev.push({ t: c.countStart + c.countDur, type: "pop", g: 0.6 });
});
```
**Closed-form spring** (no simulation, so any frame renders on its own; `timeline.js:7-11`):
```js
const spring = (t, w = 18, z = 0.38) => { if (t <= 0) return 0;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); };
```
**Card flip, landing pop and shake from events** (`index.html:70-92`):
```js
const p=prog(t,c.flip,c.flipDur),e=spring(t-c.flip,15,.5);
c.el.style.transform=`translateZ(${-260*(1-cubicOut(p))}px) rotateY(${-100*(1-e)}deg)`;
c.num.textContent=Math.round(c.techniques*expoOut(prog(t,c.countStart,c.countDur)));
const dt=t-(c.countStart+c.countDur);
c.num.style.transform=`scale(${dt>=0?1+.18*Math.exp(-dt*9)*Math.cos(dt*30):1})`;
// screen shake summed from impact events
let sh=0;T.events.forEach(e=>{if(e.type!=='impact')return;const q=t-e.t;if(q>=0&&q<.25)sh+=Math.sin(q*90)*12*e.g*Math.exp(-q*18)});
```
**Grain without flicker cost.** Three pre-baked noise frames cycle at 12 fps (`index.html:57-62`). (Lesson from T7: move grain to ffmpeg instead.)

## Generative prompts used
None. Everything is code.

## What worked
- Real data drove the whole reel with no hand-typed numbers. Re-running `data.mjs` rebuilds it.
- The ticks land on the exact frame each digit changes, because picture and audio read the same event list.
- A clean dark layout with Anton and Inter Tight, plus a sheen sweep and depth shadow on each card.

## What failed / bugs caught
- **Caught by eye on check frames:** the "5 VIDEOS." and "1 MAP." lines overlapped, so the headline was respaced.
- **Caught by eye:** tied counts (8/8, 6/6) had been shown as a strict 5→1 ranking. Ranks now share ties (5, 3, 3, 1, 1), and both #1 cards are highlighted.
- **Remaining:**
  - The render took 1.7 s/frame (509 s).
  - Two #1s make a weak ending.
  - The lower half stays empty for too long.
  - Every card uses the same hinge move.
  - The synthesized SFX sound like a demo.

## Lessons to bake into the skill
- Compute every number shown on screen from a data script. Never type it into the template.
- Build one event list and let the picture, the SFX synth and the mixer all read it.
- Use closed-form springs and easings, not simulations, so any frame renders on its own.
- Design ties and edge cases on purpose (shared ranks, a tiebreak or a single winner). Rankings need one clear peak.
- Plan the composition so the frame never sits half-empty for more than about 1.5 s. Stage content into the empty region.
- Give repeated elements two or three different entrance moves.
- Render with GPU + JPEG + workers (see T7), not PNG + software GL.
