# data-reel
> 9:16 countdown from data.json: 3D card entrances, count-ups, a hero total, frame-exact SFX. Weekly recurring reels.

Proven: lab test T1 (6.5/10). The card entrances are now varied, which was T1's main critique. Mode: model only.

## Use
- Edit `data.json` (rows: label, sub, value). Generate it from a sheet or API for recurring content.
- Render: `render.mjs index.html --w 1080 --h 1920`.
- Sound: `audio/events.mjs index.html --w 1080 --h 1920 > events.json`, then `audio/mix.mjs events.json --music bed.mp3`, then `mux.mjs`.

## Pitfalls seen (T1)
- Ties produce two #1s and a weak ending. Break ties in the data or design a shared-winner beat.
- The lower half is empty until the last cards arrive. With 3 rows, raise `#list` or enlarge the cards.
- Mark sample numbers as illustrative. Never present invented numbers as real.
