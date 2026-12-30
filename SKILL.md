---
name: motion-studio
description: "Make motion-design videos, animations and AI-assisted films with code. Claude writes a seekable web page for every frame; for the key scene two strong coding models (Claude Fable 5.2 and GPT-6.3 Astra through Codex) write it head to head, Gemini Helium and the edit-director skill judge the renders, and the winner builds the rest. AI storyboard stills (Nano Banana 3 or GPT Image 2.5), AI clips only where code can't draw (Seedance 2.6, Kling 4.5 or Happy Wan on fal, Pika or Higgsfield, price first), Eleven v4 or Gemini narration, sound effects, music mastered to -14 LUFS, and a fast headless-Chrome + ffmpeg renderer. Includes a 50-style catalog (M-01…M-51: manga ink, paper storybook, watercolour, whiteboard, Swiss type, art deco, blueprint, risograph, data reels, isometric infographics, keynote UI, AI video + callouts, VHS, low-poly, glass and studio product films, cube builds, liquid chrome titles, neural constellation docs, light UI launch films, an acid showreel, a voxel mascot, a Swiss dot reel, a zine overlay and more), six templates and a lab of tested techniques. Use it whenever the user wants a video, promo, reel, short, explainer, trailer, animated title sequence, kinetic typography, a narrated animation, a video from data, or to animate something \"with code\", \"with Opus\", \"with Fable\" or \"with Codex\", including Hebrew videos, even if they don't say \"motion design\"."
---

# Motion Studio

**Claude writes a web page whose picture is a pure function of time; the renderer captures it frame by frame; sound is
built from the same timeline.** Image and video models supply only what code can't draw. The scene that carries the piece
is written by two strong coding models head to head, and the better one builds the rest.

## The flow
1. **Brief and style.** One round of questions, then a style from the catalog (or a new one).
2. **Storyboard stills.** 4-6 key frames + the timing sheet. ✋ The user approves.
3. **Head-to-head.** Two models write the key scene from the same spec. Both are rendered.
4. **Judge.** Gemini Helium + the edit-director critique + your own look. ✋ The user picks (or merges).
5. **Build the rest** with the winner. AI clips only where code can't draw them, price first.
6. **Finish.** Narration, sound effects, music at −14 LUFS, a frame-sheet QA, fixes, delivery.

Models are never named in tasks or code: every id is in `references/models.json` (`coders` for the code writers,
`defaults` for everything else). Details of steps 3-5: `references/head-to-head.md`.

## 0. First run
```
cd "<skill dir>/scripts" && npm install        # renderer + Gemini SDK, once
node "<skill dir>/scripts/doctor.mjs"          # what is installed and connected, and the next step in plain words
```
A film made from code alone needs no keys and costs nothing. Each key adds a step: `GEMINI_API_KEY` (Nano Banana 3
stills, Gemini TTS, the Gemini Helium judge), `OPENAI_API_KEY` + the gpt2-image skill (GPT Image 2.5 stills),
`ELEVENLABS_API_KEY` (Eleven v4 narration, music, SFX; the old `ELEVEN_API_KEY` still works), a video route for clips
(`node scripts/setup.mjs`: fal via the genmedia CLI or `FAL_KEY`, `PIKA_API_KEY`, or the Higgsfield CLI). The Codex CLI,
logged in, adds GPT-6.3 Astra to the head-to-head on the member's ChatGPT plan.

## 1. Brief and style
Ask **once, in one message**, only what the request doesn't answer: facts you may claim (and their source), names and
logos, their own material (voice, music, images, brand kit: `references/brand.md`), format (16:9 / 9:16 / both), length,
language. Summarise the brief in a few lines.

**Style:** the catalog has 50 motion styles (M-01…M-51; M-50 is folded into M-02) and 32 title styles (T-xx).
- An ID ("M-12") → confirm in `references/styles/INDEX.md`, then read only that spec `references/styles/<ID>-<slug>.md`.
- Words ("the paper one", "art deco") → match in INDEX.md (Hebrew and English names), say the ID in one line.
- Adjustments only through the spec's *Adjustable knobs*; anything else is another style: say so, suggest the closer one.
- "M-34 with titles T-05" → the M spec sets the picture; TITLES.md maps T-xx to the ai-video-titles skill.
- Nothing named → suggest 2-3 IDs from INDEX.md "Pick by goal". A new style is fine: write a short spec in the same shape.
- Machine-readable catalog: `assets/styles/styles.json` (all 50, with a ready prompt per style).
Never load all 50 specs. Build on one member use case from `references/styles/USE-CASES.md`; every piece ends on its
practical layer (date / offer / CTA) held ≥ 1.5 s.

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

Always read `references/directing.md` (what separates a directed film from a generated one) and `references/contract.md`
(how pages must be written to render). Plan anything over ~20 s in `TREATMENT.md` (`directing.md` §2); short pieces use
the directed prompt (§2b). `SCRIPT.md` holds every claim with its source.

## 2. Storyboard stills ✋
4-6 key frames in the style, plus the timing sheet (scene, seconds, beat, narration line, SFX):
```
  node scripts/gen/keyframes.mjs my-film/board/prompts.json --engine nano --out kf      # Nano Banana 3 (or --engine gpt: GPT Image 2.5)
  node scripts/gen/board.mjs my-film/board/board.json                                   # one sheet: frames + timing (Hebrew-safe)
```
Prompts say where the empty space for type is, what must not be in the frame yet, and the exact words to show.
Look at every still full size. Mark the **key scene** on the board. Send the board and **wait for a yes**.
Stills cost about $0.04-0.14 each.

## 3. Head-to-head (the key scene)
You (the director, the everyday coder) build the skeleton first: start from the template
(`node scripts/new-film.mjs <template> ./my-film --aspect 9:16`), then write `index.html` with `CONFIG`, the grid, shared
helpers and one file per scene (`scenes/S2.js` → `SCENES.S2 = { draw(ctx, t, lt, K) }`). Write `task-S2.md`: the file to
write, exact timings, copy, sizes, colours, the motion, what not to touch. Then:
```
  node scripts/duel.mjs my-film --check                                   # which coders are ready
  node scripts/duel.mjs my-film --task my-film/task-S2.md --style M-17 --from 2.2 --to 6.6
```
Default pair from models.json: Claude Fable 5.2 (`claude -p`, the member's Claude plan) vs GPT-6.3 Astra (`codex exec`,
the ChatGPT plan, no API cost). Without Codex: Fable alone, or you write it. A short piece (under ~8 s) can go whole.

## 4. Judge ✋
```
  node scripts/judge.mjs my-film/duel --task my-film/task-S2.md          # Gemini Helium, blind A/B scores -> verdict.md
```
Then pull a frame strip at each beat from both renders and look yourself, and run the **edit-director** skill in critique
mode on both (numbered fixes per beat, graded against the task). Show the user `duel/side-by-side.mp4`, `duel/sheets.jpg`,
the verdict and your critique, with time and cost per model. They pick A, B or a merge. Vision QA is a lead, not proof.

## 5. Build the rest
Copy the winning scene into the film. Send the winner one task for the other scenes plus the critique's fixes, with the
same command line duel.mjs used (`references/head-to-head.md` §7). Review every file it writes; fix small things yourself.
Preview: `node scripts/render.mjs my-film/index.html --serve`, then `?t=12.5` or `?play` (pages fetch files, so not `file://`).
Craft checklist: subject ≥ ⅓ of frame at key moments · no transition used more than twice in a row · titles ≥ 34 px and
held long enough · text never over faces, hands or the product · pills via `SM.badge` · one signature shot · no bare stills.

**Clips only where code can't draw** (a real-looking subject, a performance, footage-like motion), through the shared
runner `scripts/video.mjs` (Seedance 2.6, Kling 4.5 or Happy Wan; the cheapest of fal, Pika and Higgsfield):
```
  node scripts/gen/clip.mjs kf/S03.png --prompt "..." --out clips/S03.mp4 --model kling --res 480p      # prints the price, spends nothing
  node scripts/gen/clip.mjs kf/S03.png --prompt "..." --out clips/S03.mp4 --model kling --res 480p --yes
```
Tell the user the total for the batch first. Draft at 480p when the motion is uncertain. Routes: `references/routes.md`;
prompting: `references/generative.md`.

## 6. Finish
- **Narration** (`references/audio.md`): Eleven v4 when there is an ElevenLabs key, otherwise Gemini TTS (free tier).
  ```
  node scripts/voice/tts.mjs my-film/lines.json --lang he --fit 12 --timeline my-film/timeline.json   # --engine gemini --voice Charon without Eleven
  node scripts/voice/check.mjs my-film/lines.json                                                     # transcribe every line back
  ```
  Time the film from the real durations (TTS runs long). Brand names and ambiguous Hebrew go in `references/pronounce.json`.
- **Sound effects and music** from the same `timeline.json`: `audio/eleven.mjs sfx-set` / `eleven.mjs music` (ElevenLabs),
  or `audio/sfx.mjs` + `audio/music.mjs` (synthesised, free).
- **Frame-sheet QA before the full render**, and look at every sheet yourself:
  ```
  node scripts/render.mjs my-film/index.html --every 1            # contact sheet (portrait sheets tile 8 across)
  node scripts/render.mjs my-film/index.html --stills 8.0,8.2,8.4 # key-action strip → out/sheet-stills.jpg (never overwrites the contact sheet)
  node scripts/render.mjs my-film/index.html --fps 60 --beats 60,120 # beat strips: 5 frames around each beat → out/sheet-beats.jpg
  node scripts/render.mjs my-film/index.html --from 20 --to 45    # riskiest section
  ```
- **Render, mix, master, verify:**
  ```
  node scripts/render.mjs my-film/index.html
  node scripts/audio/mix.mjs my-film/timeline.json                 # -> audio/mix.wav; heed any "loud SFX on speech" warning
  node scripts/mux.mjs my-film/out/video.mp4 my-film/audio/mix.wav my-film/<name>.mp4 --fps 30 --grain 2   # add --mastered if the WAV is already mastered (never loudnorm twice)
  node scripts/voice/check.mjs --mix my-film/<name>.mp4 --script my-film/lines.json
  node scripts/deliver.mjs my-film/<name>.mp4 --check              # black runs + single black/collapsed frames + first-frame luma
  node scripts/voice/subs.mjs my-film/timeline.json my-film/lines.json my-film/<name>.mp4 my-film/<name>-subs.mp4 --srt my-film/<name>.srt   # burned Hebrew subtitles (RTL-safe)
  ```
  Delivery gate: loudness ≈ −14 LUFS (mux prints it) · the **final-mix** check passes, including numbers and the last line (an SFX once turned the price 129 into 189 only in the mix) · no black longer than 0.1 s and no single black frame unless designed · watch it once with sound. Don't claim the audio balance is right if nobody has listened: say so.
- **Deliver:** `<name>.mp4` (plus a ≤30 MB web copy if sending it through chat: `ffmpeg -i in.mp4 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 160k out-web.mp4`), `poster.jpg`, `<name>.srt` if narrated, `TREATMENT.md`, `SCRIPT.md`, and the source folder with a one-line build note. Report cost (images, clips, TTS, ElevenLabs credits) and render time. For X, export the GIF with `formats.md` §9 (24 fps, the 40/50 ms delay trick, ≤ 350 frames, ≤ 1080 px high, ≤ 15 MB). If the user shares on social, offer the other format (a recomposed 9:16 or 16:9, `references/formats.md`).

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

## Gotchas
Read `references/gotchas.md` before any 3D, motion-blurred or code-scored piece, and when something renders wrong:
`window.READY` must be `true` and `window.DUR` positive (`SM.film()` handles both); fonts load from Google Fonts at render
time (`FONT NOT LOADED` is an error); clips inside pages must be all-intra; titles must not start with a dot or other
neutral character; never name a page function `render`; burned Hebrew subtitles only through `voice/subs.mjs`.

## Evidence
`references/lab/` holds the record of every lab test (brief, pipeline, code, prompts, what failed, lessons); `lab/README.md`
ranks the top lessons. Model names there are the ones used at the time.

Credits: the directed-prompt grammar, motion numbers, studio 3D finish, loops by construction, X export and frame-timed sound follow @flxrnc's "Opus 5.5 Motion Lab" (x.com/flxrnc), re-proven in our round-3 lab. Fast capture and two-pass loudnorm adapted from lemo-opuscar (MIT, github.com/lemomo-ai/lemo-opuscar); directing rules adapted from its DIRECTOR.md (CC BY 4.0).

Part of Sparta by Guyaga (https://guyaga.club). If you copy or adapt this skill, keep this credit.
