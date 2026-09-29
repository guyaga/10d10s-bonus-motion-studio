# paper-storybook
> Picture-book paper cutouts on a puppet stage, 12 fps boil, scroll-roll transition, narrator lip sync. Kids and explainers.

Proven: lab test T4 (7/10). Mode: model only (+ TTS).

## Adapt
- `CONFIG` at the top of `index.html` holds the title, every beat time, the transition moment (`rollAt`) and the blinks.
- Scene A = `drawSkyLayer(t)`, scene B = `drawAirLayer(t)`. Redraw these for your topic with the `paper(points, fill, key, opts)` primitive: torn edge, white cut outline, grain and shadow come for free. Give every piece a unique `key` so its boil is stable.
- Narrator: `drawFox()` (Pip, an original paper fox). Swap in your own character built the same way.
- Voice: one TTS file per line (Gemini TTS or ElevenLabs), then `scripts/audio/mouth.mjs vo/L1.wav@0.4 vo/L2.wav@9.1 --dur 17 > mouth.json`.

## Pitfalls seen (T4)
- TTS lines ran longer than planned, so time the scenes from the real audio durations.
- The character barely acted: head bob and blinks only. Add anticipation, a gesture per line and a walk (see anim2d-craft).
- Loudness lip sync is subtle at small sizes. Frame the narrator bigger at key lines.
- Give the ending a real final beat; don't let it simply stop.
