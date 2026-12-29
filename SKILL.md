---
name: motion-studio
description: "Make motion-design videos, animations and AI-assisted films with code — Claude writes a seekable web page for every frame, adds AI keyframes/clips where code can't draw, narrates with TTS, scores and mixes sound, then renders fast with headless Chrome + ffmpeg. Includes a 50-style motion catalog (M-01…M-51, M-50 merged into M-02: manga ink, paper storybook with a torn-paper variant, watercolour, whiteboard, Swiss type, art deco, blueprint, risograph, data reels, isometric infographics, keynote UI, AI video + callouts, silent film, VHS, low-poly, glass and studio product films, cube builds, a projection booth, liquid chrome titles, neural constellation docs, light UI launch films, an acid showreel, a mascot on a timeline, a Swiss dot reel, a zine riso overlay and more) with working reference builds cross-referenced to 32 title styles (T-xx), six templates, keyframe/clip/TTS/check/subtitle scripts (AI clips with Happy Wan, Kling 4.5 or Seedance 2.6 on fal, Pika or Higgsfield, price first; models in one models.json; an optional Codex route where GPT-6.3 Astra writes scene code and Claude checks it), a 0.04 s/frame renderer, −14 LUFS mastering, and a lab of tested techniques. Use it whenever the user wants a video, promo, reel, short, explainer, trailer, animated title sequence, benefits video, manga/anime-style animation, kinetic typography, a narrated animation, a video from data, or to animate/edit something \"with code\" or \"with Opus\" — including Hebrew videos — even if they don't say \"motion design\"."
---

# Motion Studio

Make films the way our lab proved works: **Claude writes a web page whose picture is a pure function of time, the renderer captures it frame by frame, and sound is built from the same timeline.** Image/video models supply only what code can't draw.

What's in this skill:
- `scripts/`
  - `new-film.mjs` start from a template (`--list`, `--aspect 9:16`) · `render.mjs` fast capture, contact sheets, `--serve` live preview (frame size is read from the page) · `mux.mjs` −14 LUFS master + grain · `palette-lock.mjs` lock images to the palette, `--lut` for clips
  - `gen/keyframes.mjs` GPT Image 2.5 or Nano Banana 3 keyframes (shared style, reference images, 16:9/9:16, `--lock`) · `gen/clip.mjs` Happy Wan, Kling 4.5 or Seedance 2.6 image-to-video or first→last frame, trimmed, all-intra, palette-graded
  - `voice/tts.mjs` Gemini 3.8 TTS per line, trimmed, `--fit <seconds>`, pronunciation lexicon (`references/pronounce.json`, spoken text only) · `voice/check.mjs` transcribe-back check of every line **and the final mix** · `voice/subs.mjs` burned-in subtitles that render Hebrew/RTL correctly (+ `.srt`)
  - `audio/mix.mjs` voice-first mix from the timeline (+ masking warning) · `audio/eleven.mjs` ElevenLabs SFX + scored music · `audio/sfx.mjs` 33 synthesized sounds (incl. snip, scrape, nib, marker, cap_click, stamp_thud) · `audio/music.mjs` no-API score by genre preset (lofi, swing, synthwave, taiko, acoustic, piano, strings 3/4, festive, noir; `--hits` on the picture's events) · `audio/mouth.mjs` lip-sync envelope · `audio/events.mjs`
  - `gifdelay.py` X GIF frame delays (40/50 ms trick, formats.md §9) · `deliver.mjs` catalog/web delivery: bitrate-capped master, a ≤2 MB muted 720p loop (two-pass, light denoise), poster, black check that also catches single black frames (`--check` runs only the check on any mp4)
  - `footage/` `transcribe.py` word timings · `cut.mjs` pause/filler cutting · `verify.mjs` face-box check
- `assets/templates/` — `manga-ink` (16:9 + 9:16 presets, benefit-video components), `paper-storybook`, `data-reel` (9:16), `talking-head`, `handmade-pixel`, `blank` (empty canvas on the film contract, the base for catalog styles without their own template), `three` (three.js scene: importmap, tone mapping, bloom, seeded, time-driven — for M-31, M-39, M-40; its TEMPLATE.md holds the **studio 3D finish**: 2x supersample, 0.45-shutter subframe motion blur, the autoClear bug, Lanczos, grain). Each renders out of the box with placeholder art.
- **Style catalog** — `references/styles/INDEX.md` (50 motion styles, M-01…M-51; M-50 is merged into M-02) → one spec per style; `references/styles/TITLES.md` (T-xx title styles); `references/styles/USE-CASES.md` (member use cases + the practical end layer); `assets/styles/styles.json`; reference samples in `assets/styles/samples/`; working reference builds for M-41…M-51 (and the M-02 torn-paper variant) in `assets/styles/builds/<ID>/` (helper scripts there point at this skill's `scripts/` on Guy's machine: fix the path elsewhere). `styles.json` still lists only M-01…M-40.
- `assets/lib/motion.js` — deterministic helpers (easing incl. sine/quad, springs, seeded noise, `SM.chromaKey` for green-screen cels, shake, speed lines, halftone, slice/blade/splatter transitions, type slams, video seeking, the film contract; plus write-on strokes, RTL text reveals, stamps, gold + sheen, gradient halftone, seamless paper, iso + one-point perspective, camera keys with cuts, and clip remap/blending, `SM.runsRTL` for Hebrew lines with fixed-LTR numbers/prices/times (+ `SM.price` → "129 ₪"), `SM.badge` for pills sized from the measured text; unknown ease names throw a clear error — table in references/contract.md).
- `references/` — read the ones the job needs (table in step 2).

## 0. First run in a project
Check `node -v` (20+) and `ffmpeg -version`. Then install the script dependencies once (puppeteer + @google/genai):
```
cd "<skill dir>/scripts" && npm install
```
Optional keys (ask only if the chosen technique needs them): `GEMINI_API_KEY` (TTS, Nano Banana 3 keyframes, Gemini Helium checks), a video route for clips (fal via the genmedia CLI or `FAL_KEY`, `PIKA_API_KEY`, or the Higgsfield CLI: `node scripts/gen_video.mjs --doctor` says what is ready), `ELEVENLABS_API_KEY` (music, SFX; `ELEVEN_API_KEY` still works). A film can be made with none of them: code visuals + synthesized audio. Model names and prices: `references/models.json` (every script reads it). A voice in Eleven v4 comes from the elevenlabs skill when the user prefers it to Gemini TTS.

## 1. Take the brief — one round of questions
Settle the style and topic, then ask **once, in one message**, only what you can't decide:
- facts you may claim (and their source), names/logos/products to show;
- their own material: voice recording or preferred voice, music, images, brand kit (`references/brand.md`);
- format (16:9 / 9:16 / both), rough length, language (Hebrew is fully supported);
- whether they want a storyboard before production (default: you'll send a checkpoint anyway, see step 6).
Skip what the request already answers. Then summarise the brief in a few lines and start.

## 2. Pick the style
**Style catalog first.** Members pick looks from a catalog of 50 motion styles (M-01…M-51; M-50 is folded into M-02) and 32 title styles (T-01…T-32). Resolve the request like this:
- **Names an ID** ("M-12", "סגנון M-07") → open `references/styles/INDEX.md` to confirm, then read **only** that style's file `references/styles/<ID>-<slug>.md`. Follow its Look / Motion / Structure / Sound / Build recipe exactly; its template is the starting point (for M-41…M-51, its reference build in `assets/styles/builds/<ID>/`).
- **Names a style in words** ("like the paper one", "art deco", "הלוח המחיק") → match it in INDEX.md (Hebrew and English names), say which ID you picked in one line, then as above.
- **Adjustments** ("M-12 but in my brand colours, faster, 9:16") → apply them only through the spec's *Adjustable knobs*. A change outside the knobs changes the style: say so and suggest the closer catalog style.
- **Several at once** ("M-34 with titles T-05", "M-01 + T-06") → the M-xx spec sets the picture, TITLES.md maps T-xx to the ai-video-titles skill (use it if installed; otherwise rebuild the look with motion.js slams/reveals).
- **No style named** → suggest 2–3 IDs from INDEX.md "Pick by goal" with one line each, then proceed with the user's pick (or your best guess if they said "you choose").
Never load all 50 specs; INDEX.md + the one or two files you need is enough. If `assets/styles/samples/<ID>.mp4` exists (✓ in INDEX), match its look.
**Build on a member use case.** Before choosing beats, pick one use case from `references/styles/USE-CASES.md` (launch, event, webinar/podcast opener, lesson hook, milestone, feature reveal, local business, weekly reel, community call). The piece — and every catalog sample — ends on that use case's practical layer (date / offer / CTA / details), fully on screen and held ≥1.5 s. For 8–10 s pieces follow the spec's "8–10 s catalog cut"; deliver loops with `scripts/deliver.mjs`.

Then match the goal to techniques. Read `references/techniques.md` (the full catalogue with starter prompts) when unsure.

| Goal | Template | Read |
|---|---|---|
| **9:16 short / reel** (benefit, promo, one idea) | `manga-ink --aspect 9:16` | `styles/manga-ink.md` §11 (shorts structure), `generative.md`, `audio.md` |
| Brand piece, promo, trailer, benefits film, manga/anime look | `manga-ink` | `styles/manga-ink.md`, `generative.md`, `audio.md` |
| Narrated explainer / kids / storybook | `paper-storybook` | `techniques.md#storyboard`, `audio.md` |
| Recurring social reel from data (rankings, news, stats) | `data-reel` | `techniques.md#datareel` |
| Edit a talking-head recording (cuts, captions, cards) | `talking-head` + `scripts/footage/` | `techniques.md#autoedit` |
| Retro / handmade / pixel / "written, not generated" | `handmade-pixel` | `techniques.md#craft`, `#handmade` |
| Any catalog style (ink wash, woodcut, 80s cel, Swiss, deco, blueprint…) | the style's `template` (often `blank`) | its `references/styles/M-xx-*.md` |

**9:16 shorts that worked (four Sparta benefit shorts, 8/10 each, ~$1.5–2, ~15 min):** 20–30 s · hook in 0–2 s (a question or a problem image) · 4–6 scenes · one benefit per short · one code-drawn "proof" scene (a terminal, chat window, price, badge — see the template's components) · two AI clips for hero moments, stills + camera for the rest · end card 3–4 s (brand line, price if any, URL on screen only).

Always read `references/directing.md` (rules that separate a directed film from a generated one) and `references/contract.md` (how pages must be written to render).

## 3. Plan
For anything over ~20 s write `TREATMENT.md` (logline, benchmark learn/don't-take, shot list with reasons, beat sheet, cue map, sound table) — `directing.md` §2. Short pieces can use the directed prompt (GOAL / OUTPUT / TIME / LOOK / MOTION / SHOTS / BAN / QA + a swappable BRAND block, `directing.md` §2b) with motion written as numbers (§3b), or the five-block director prompt (style / character / transitions / scenes with VO / sound & tech). Loops are built by construction (`contract.md`).
Write `SCRIPT.md` with every claim's source. Then `timeline.json` becomes the **single source of truth** for size, scenes, lines, titles, camera, transitions, SFX events, silences and the music plan — the page, `mix.mjs` and `eleven.mjs` all read it, so nothing drifts. The schema is in the template's `TEMPLATE.md`.

## 4. Make the assets
- **Voice first** (`audio.md` §1):
  ```
  node scripts/voice/tts.mjs my-film/lines.json --voice Charon --fit 22 --timeline my-film/timeline.json
  node scripts/voice/check.mjs my-film/lines.json --write-words my-film/timeline.json
  ```
  One WAV per line, trimmed and measured; `--fit` brings a long read down to length (brisker takes, then ≤1.1× speed). Time the whole film from the real durations — TTS always runs long (+40% in one short).
- **Art** (`generative.md`): character model sheets → one keyframe per scene with space for type → palette lock → look at every image.
  ```
  node scripts/gen/keyframes.mjs my-film/prompts.json --out kf/raw --lock kf
  node scripts/palette-lock.mjs --lut my-film/clips/manga.cube
  node scripts/gen/clip.mjs my-film/kf/S03.png --prompt "..." --out my-film/clips/S03.mp4 --use 4 --lut my-film/clips/manga.cube
  ```
  Clips only for hero moments (2 per short, 4–8 per film). `clip.mjs` prints the price on every route and stops; tell the user the total for the batch, then rerun each with `--yes`. Draft at 480p (`--res 480p`) when the motion is uncertain.
- **Music and SFX** can wait until the picture is locked: `node scripts/audio/eleven.mjs music my-film/timeline.json` composes to `timeline.music.sections` (short sections are merged; +2 s tail) and `eleven.mjs sfx-set` makes real SFX; without a key the synth covers everything.

## 5. Build
```
node "<skill dir>/scripts/new-film.mjs" manga-ink ./my-film --aspect 9:16      # or 16:9 (default)
```
Read the template's `TEMPLATE.md`, then edit `timeline.json` and drop in keyframes/clips (the templates render with procedural placeholders until you do). Frame size lives in `timeline.json` (`w`/`h`); layout presets and phone safe zones follow it, and the renderer reads it from the page. Recompose for vertical, don't crop. Keep every property a function of `t` (contract.md). Preview live with `node scripts/render.mjs my-film/index.html --serve` then open `?t=12.5` or `?play` — pages fetch JSON, so `file://` won't work.
Craft checklist while building: subject ≥ ⅓ of frame at key moments · four+ camera moves · no transition used more than twice in a row · titles ≥ 34 px and held long enough (`directing.md` §3) · text never over faces, hands or the product · text the camera leaves exits the frame fully or fades, never parked half-cut · pills and buttons via `SM.badge` (generous padding) · one signature shot · no scene left as a bare still (particles, parallax, a camera move, or a clip).

## 6. Checkpoint — before any long render
```
node scripts/render.mjs my-film/index.html --every 1            # contact sheet (portrait sheets tile 8 across)
node scripts/render.mjs my-film/index.html --stills 8.0,8.2,8.4 # key-action strip → out/sheet-stills.jpg (never overwrites the contact sheet)
node scripts/render.mjs my-film/index.html --fps 60 --beats 60,120 # beat strips: 5 frames around each beat → out/sheet-beats.jpg
node scripts/render.mjs my-film/index.html --from 20 --to 45    # riskiest section
```
Mix audio for that section and mux it. **Look at every sheet yourself** (frame-by-frame checks caught bugs in every lab test; AI vision QA got about half its claims wrong — use it only as a lead). Send the user the sheet, the sample and an honest critique with the one thing you're least sure about, and **wait for their notes**. Direction changes cost minutes here and hours after a full render. (A ≤30 s short can go straight to a full draft render — it takes about a minute — and the draft is the checkpoint.)

## 7. Full render, mix, master, verify
```
node scripts/render.mjs my-film/index.html
node scripts/audio/mix.mjs my-film/timeline.json                 # -> audio/mix.wav; heed any "loud SFX on speech" warning
node scripts/mux.mjs my-film/out/video.mp4 my-film/audio/mix.wav my-film/<name>.mp4 --fps 30 --grain 2   # add --mastered if the WAV is already mastered (never loudnorm twice)
node scripts/voice/check.mjs --mix my-film/<name>.mp4 --script my-film/lines.json
node scripts/deliver.mjs my-film/<name>.mp4 --check              # black runs + single black/collapsed frames + first-frame luma
node scripts/voice/subs.mjs my-film/timeline.json my-film/lines.json my-film/<name>.mp4 my-film/<name>-subs.mp4 --srt my-film/<name>.srt   # burned Hebrew subtitles (RTL-safe)
```
Delivery gate: loudness ≈ −14 LUFS (mux prints it) · the **final-mix** check passes, including numbers and the last line (an SFX once turned the price 129 into 189 only in the mix) · no black longer than 0.1 s and no single black frame unless designed · watch it once with sound. Don't claim the audio balance is right if nobody has listened: say so.

## 8. Deliver
`<name>.mp4` (plus a ≤30 MB web copy if sending it through chat: `ffmpeg -i in.mp4 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 160k out-web.mp4`), `poster.jpg`, `<name>.srt` if narrated, `TREATMENT.md`, `SCRIPT.md`, and the source folder with a one-line build note. Report cost (images, clips, TTS, ElevenLabs credits) and render time. For X, export the GIF with `formats.md` §9 (24 fps, the 40/50 ms delay trick, ≤ 350 frames, ≤ 1080 px high, ≤ 15 MB). If the user shares on social, offer the other format (a recomposed 9:16 or 16:9, `references/formats.md`).

## Codex route (optional)
If `codex --version` works and `codex login status` says logged in, offer GPT-6.3 Astra as a second coder for a scene's
page code (HTML, canvas, three.js, GSAP): write the task with the style spec, the film contract and exact timings, then
`codex exec -m gpt-6.3-astra -s workspace-write -C my-film -o codex_last.txt - < task.txt` (one scene per call; a
ChatGPT login that refuses the model takes `-m gpt-6-astra`). Claude stays the director: read the code, render stills
(`render.mjs --stills`) and look at them, run the checkpoint in step 6, then accept, fix or send it back. Without Codex,
Claude writes the code. Details: `references/codex-route.md`.

## Evidence
`references/lab/` holds the record of every lab test (brief, pipeline, code patterns, prompts, what failed, lessons) — read the matching one before repeating a technique; `lab/README.md` has the top lessons ranked. The code those records quote now lives in the scripts and templates above.

## Two formats: 16:9, 9:16 or both
**Every catalog style can be delivered in both formats.** Each has a native one (INDEX.md); the other is recomposed, never cropped. Read `references/formats.md` whenever a piece is not in its style's native format, or is wanted in both.
- **Which format:** ask in the brief round; if the user doesn't say, use the platform's format (Reels / TikTok / Shorts / Stories → 9:16; YouTube, site, deck, LinkedIn video → 16:9), else the style's native one.
- **Both = one page, two renders, same audio.** `SM.format({ native })` reads `?ar=16x9|9x16` and sizes the page; layouts come from `SM.pick({ wide, tall })`, safe boxes from `SM.safe()`, type from `SM.fitFont` / `SM.fitText`. Render the adapted one with `render.mjs --ar 9x16`, copy the native master's audio with `mux.mjs --audio-from`, and check the native render didn't change with `render.mjs --compare`.

## 9:16 default: the Instagram Reels safe zone (applies to every vertical output)
Learned on "The Five Types" (Sparta, 2026-09-30): the app's UI covers the edges of a 1080x1920 video, so anything placed there is lost.
- **Safe area**: keep all text, subtitles, cards and key action inside **x 60..960, y 250..1500**. The top ~250 px (account/audio bar), the bottom ~420 px (caption, username, audio line, controls) and the right ~120 px (like/comment/share column) are covered. Nothing important in the corners.
- **Centre, don't pin**: titles, trading cards, stat bars, post cards and overlays sit on the safe column's centre (x≈510) and read as one composition with the subject. The template's portrait presets (`top` y 270, `upper` y 440, `center`, `lower`) already do this; give overlays `left`/`right` inside 60..960 (e.g. `left:80px;right:150px`).
- **Keep cards off faces**: vertical keyframes put heads around y 500–750. With a top card, shrink it (zoom ≈0.6) and lower the art with the camera offset (`cam` y +6…+8 %, scale ≥ 1.16; +y moves the art down).
- **Subtitles for phones**: `subs.mjs` defaults for 9:16 — 76 px bold Heebo (72–80 px at 1080 wide), at most 2 lines × ~22 Hebrew characters (longer lines become consecutive cues), a near-solid box whose bottom sits at y≈1500 (not the bottom edge), right-to-left correct. `--safe none` turns the zone off.
- **Check it**: `node scripts/render.mjs film/index.html --every 3 --safe ig` draws the covered zones and the safe box on every still. Look at the sheet before rendering, and again on frames of the final MP4 (subtitles are burned in after the render).

## Hebrew type & RTL (default for every piece with Hebrew)
- **Display / headlines:** **Suez One** (premium, classic, crafted), **Karantina** (punchy manga/comic/pop, big sizes only) or **Secular One** (tech, data, UI). **Supporting text:** **Rubik**, **Heebo** or **Alef**. **Never Assistant.** Latin may keep a style-appropriate face; Hebrew never falls back to it. Other Hebrew faces only if the user explicitly asks.
- **Numbers, prices, times and dates are fixed LTR runs** in Rubik / Heebo / Secular One (Karantina's 3 reads like ʒ, Suez One's digits are old-style and its ₪ reads like "שח", Alef's ₪ reads like ש). Lay mixed lines out with `SM.runsRTL`; prices read "129 ₪" (`SM.price`).
- Lay the frame out for **right-to-left reading**: blocks anchored right, hierarchy from the top right, steps / lists / counters / callouts / reveals / typing running right→left, the CTA where the eye ends, no Latin-first lines, no leading dots.
- Per-style guidance, pairings, digit/₪ legibility, the RTL checklist and RTL motion code: `references/hebrew-type.md`. Each style spec names its pairing.

## Gotchas we hit
The round-3 lab gotchas (reflection angles on flat faces, `frustumCulled` on InstancedMesh, Hebrew bidi in canvas, puppeteer screenshots over 16,384 px, motion blur on discrete states, eye cubes mirroring the env, the spread-operator name clash, sound and mastering) are in `references/gotchas.md`; read it before any 3D, motion-blurred or code-scored piece.
- `window.READY` must be exactly `true` (not a Promise) and `window.DUR` a positive number — `SM.film()` handles both.
- Fonts load from Google Fonts at render time, so rendering needs network. `FONT NOT LOADED` in the log is an error, not a warning: Hebrew silently falls back otherwise. Anton and most Latin display faces have no ₪ or Hebrew — set prices, times and the ₪ in Heebo, Rubik or Secular One (lining digits, a clear ₪).
- Clips used inside pages must be all-intra (`-g 1`) or seeking stutters; `clip.mjs` does it. Clips often dissolve in their last 1–1.5 s: trim with `--use` / the scene's `clipUse`.
- Pause cutting: silencedetect alone under-cuts AI or room-tone audio; give `cut.mjs` word timings (`--words`) so it cuts word gaps.
- Palette-lock every generated keyframe (models drift; one ground came out (142,34,36) vs #B31317). Keyframe prompts: "single panel, no panel borders", say where the empty space is, say what must NOT be in the scene yet, and lock brand marks ("the chevron points UP like ^").
- Grain at mux time only.
- Titles must not start with dots or other neutral characters: the page picks text direction from the first character, so "...רגע" renders left-to-right with the words flipped. Write "רגע..." instead.
- Burned subtitles with plain libass flip Hebrew punctuation and move Latin words; always use `voice/subs.mjs` (auto base direction + RLM marks, real pixel sizes, 9:16: 76 px, ≤2 lines, inside the Instagram safe zone x 60..960 / y 250..1500).
- Brand names and ambiguous Hebrew: add them to `references/pronounce.json` (or a `pronounce.json` next to lines.json); the lexicon changes only what the voice reads, never the subtitles.
- The renderer picks GPU flags per platform (Windows d3d11 — `--use-angle=gl` gave white frames) and falls back to CPU with a warning; it throws away one warm-up frame per worker so first frames aren't stale.
- Never declare a global function named `render` in a page: `SM.film` owns `window.render` (it now guards the recursion and warns, but name yours `draw`).
- Font check: pass `{ font: "400 96px 'Suez One'", he: true }` for faces that must carry Hebrew; a Latin-only face (Anton, Inter, VT323, Rubik Mono One) logs "no Hebrew glyphs" — never set Hebrew in it. In terminal/mono looks, give Hebrew its own right-aligned row in Heebo instead of a monospace face.
- Importing a skill script (e.g. `audio/sfx.mjs`, `audio/music.mjs`) from your own project on Windows needs a file URL: `import(pathToFileURL("C:/.../sfx.mjs").href)` — a bare `C:/…` path throws ERR_UNSUPPORTED_ESM_URL_SCHEME.
- Canvas `destination-out` cuts punch through to whatever is under the canvas (the previous scene): paint cut-out shapes into their own offscreen canvas, then composite.
- 3D (`three` template): update every object before `composer.render()`; shader/emissive colours are linear (subtle glow ≈ 0.005–0.01); keep rim lights on so nothing is a silhouette.
- When writing files from a shell, apostrophes inside heredocs can break quoting; prefer your file-writing tool. (Git Bash heredocs holding Hebrew + JS template literals failed with `unexpected EOF`.)
- Hand-drawn looks (marker, crayon): get the look from Secular One (or Rubik for notes) with a same-colour outline stroke, not from a handwriting face — Hebrew handwriting faces are cursive or illegible as labels.
- AI clips for photoreal styles (M-34/35/36/40): no manga style lock in the prompt; cover-crop the result to the film size (Kling can return 3:2). One 5 s clip can fill 8–10 s with `SM.remap` + `SM.drawVideoBlended` (references/generative.md §3b).
- `mux.mjs` stops with a clear message when the mix is silent or NaN (usually an unclamped index or an event after the end) instead of an ffmpeg "Result too large".

## Windows notes
Use forward slashes or quoted paths; Python venvs live in `.venv/Scripts/python`; set `PYTHONIOENCODING=utf-8` for scripts that print Hebrew or arrows; ffmpeg can't glob on Windows (the scripts use concat lists). `#` or `%` in a folder name breaks ffmpeg — use lowercase-hyphen names.

Credits: the directed-prompt grammar, motion numbers, studio 3D finish, loops by construction, X export and frame-timed sound follow @flxrnc's "Opus 5.5 Motion Lab" (x.com/flxrnc), re-proven in our round-3 lab. Fast capture and two-pass loudnorm adapted from lemo-opuscar (MIT, github.com/lemomo-ai/lemo-opuscar); directing rules adapted from its DIRECTOR.md (CC BY 4.0).
