# manga-ink
> Flagship. Black-and-white manga ink on flat crimson, 3 colours, title slams, blade transitions. 16:9 films and 9:16 shorts. Promos, brand films, Sparta.

Proven: the Sparta manga film (1:44) and four 9:16 benefit shorts (8/10 each). Mode: model + AI keyframes (placeholders render without any).

## Start
```
node <skill>/scripts/new-film.mjs manga-ink ./my-film                 # 16:9 (timeline.json)
node <skill>/scripts/new-film.mjs manga-ink ./my-short --aspect 9:16  # copies timeline-9x16.json over timeline.json
```

## Files
- `timeline.json`: the only file you normally edit (schema below). `timeline-9x16.json` is the vertical example.
- `kf/<scene>.png`: keyframes at the film's size (1920x1080 or 1080x1920). Missing files render as placeholders.
- `clips/<scene>.mp4`: optional motion for hero shots, all-intra (`scripts/gen/clip.mjs` makes them that way).
- `lines.json` + `vo/`: narration (`scripts/voice/tts.mjs`). `audio/`: `music.mp3`, `sfx/<type>.mp3`, `mix.wav`.

## timeline.json schema
Top level: `fps`, `w`, `h` (frame size; portrait if h > w), `total` (s), `palette`, `scenes[]`, `ev[]`, `vo[]`, `silence[]`, `music{}`, `mix{}`.

**Scene** `{ id, in, out, … }`
| key | meaning |
|---|---|
| `kf` | keyframe path; missing → `placeholder` drawn instead |
| `placeholder` | `figure` `eyes` `storm` `burst` `crowd` `final`, or `none` for a code-only scene (chat, terminal, price…) |
| `bg` | scene background colour (shows under clips pulled back, and for `placeholder:"none"`) |
| `clip`, `clipFrom`, `clipUse` | motion clip; start `clipFrom` s into it, use `clipUse` s (cut the bad tail). The clip is slowed to fit the scene (rate 0.5–1), never sped up |
| `feather` | `true` fades the art's edges (for clips/keyframes that don't fill the frame) |
| `tone` | `false` removes the screentone + vignette (clean code-drawn UI scenes) |
| `cam` | `[kind, scaleFrom, scaleTo, [x%,y%] from, [x%,y%] to]`. Offsets are clamped to what the scale covers, so the stage never shows. `kind` is a label (push/pull/pan/crane/truck): use at least 4 different moves per film |
| `tin` | transition INTO the scene: `cut` `slice` `diag` `splat` `halftone` `zoom` (outgoing shot rushes in + ink iris) `burst` `white` `black` (fades up after `pre` s) `through`. Never the same one more than twice in a row. Full black never lasts more than ~1 frame |
| `pre` | seconds of hold for `white`/`black` |
| `speed` | speed lines `{cx, cy, seed, count, inner, color}` |
| `particles` | life for stills: `{kind: "paper"|"ember"|"dust", count}` |
| `titles[]` | `{text, t0, t1, size, scheme, anim, pos, css}` — `anim` slam · impact · slow · reveal (box wipes in reading direction) · split; `scheme` ink · red · cream · clear · plain (ink text, no box, for cream frames); `pos` top · upper · center · lower · bottom · left · right · topleft · topright (portrait presets place text centred inside the Instagram Reels safe zone x 60..960, y 250..1500). Hebrew → Karantina 700 RTL (big sizes only; a title with digits gets `css:"font-family:var(--lab);font-weight:900"` or the `price` component, since Karantina's 3 reads like ʒ); Latin → Anton caps |
| `overlays[]` | `{html | component, size, css, t0, t1?, anim, exit}` — `anim` slide · slideR · rise · pop · type · none; `exit` (at `t1`) fade · slide · drop. `size` sets the component's font-size (it scales with it) |

**Components** (`overlay.component`) — the benefit-video kit ported from the shorts:
| component | fields |
|---|---|
| `price` | `amount`, `currency` (₪ drawn in Heebo — Anton lacks it), `sub` |
| `url` | `text` (URL on screen only — never spoken) |
| `cta` | `text`, `red` |
| `badge` | `text` (LIVE), `kind` live·rec, `switchAt`, `switchText` (REC), `switchKind` |
| `feed` | `chip`, `who`, `text`, `replies:[{who, text, at}]` |
| `terminal` | `title`, `cmd`, `prompt`, `type0`, `type1`, `bar0`, `bar1`, `stamp`, `stampText`, `rtl` — give it a box in `css` (left/right/top/height) |
| `chat` | `tabs[]`, `active`, `q`, `qAt`, `typingAt`, `replyAt`, `replyTitle`, `replySub`, `link`, `linkAt` — product names as type only, never real logos |
| `clock` | `from` (hour), `ticks:[t…]` — "09:00" flipping to the next hour at each tick |

**Events** `ev[]`: `{t, type, gain?, shake?, neg?}` — `type` is a sound (`scripts/audio/sfx.mjs --list`, or `audio/sfx/<type>.mp3`); `type:"none"` is a silent marker; `shake` px (decaying); `neg: true` = 1-frame negative flash (2–3 per film). Keep `gain` < 0.6 for anything that lands on speech.

**Voice** `vo[]`: `{file, t0, gain_db?, dur?, words?}` — `tts.mjs --timeline` fills `dur`, `check.mjs --write-words` fills `words`.
**Silences** `silence`: `[[from, to], …]` — music + SFX muted there. **Music** `music`: `{file, db, style, sections:[{name, from, to, style}]}` — `eleven.mjs music` composes it, `mix.mjs` mixes it. **Mix** `mix`: `{musicDb: -10, duck: 0.36, sfxDb: -4}`.

## Keyframe prompt pattern (with the character sheet as reference)
"Black-and-white manga ink illustration, heavy blacks, screentone shading, speed lines, on a flat crimson (#B31317) background, cream highlights, single panel, no panel borders, <16:9: character on the right two-thirds, empty left third for text | 9:16: character in the lower 60%, top third empty for a headline>, <subject + action>, <what is NOT in the scene yet>, no text, no logos." Then `palette-lock.mjs`.

## Pitfalls seen
- Labels under ~34 px vanish on phones. The same wipe used five times gets predictable. Stills with only a camera push feel less alive than one real motion clip per act: add `particles`.
- A clip's last 1–1.5 s often dissolves: set `clipUse`.
- Hebrew titles are Karantina 700 (Guy's rule: display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant). Karantina is for big slams only (≥100 px at 1080p); labels, subs, prices and small text use `--lab` (Heebo). Numbers never go in Karantina: its 3 reads like ʒ. Keep titles to 1–4 words.
- In shorts, titles that echo the VO can hold ~1.2–1.5 s after landing; new information (price, URL) needs the full reading time.
