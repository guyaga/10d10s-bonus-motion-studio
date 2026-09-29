---
name: motion-studio
description: Make motion-design videos, animations and AI-assisted films with code — Claude writes a seekable web page for every frame, adds AI keyframes/clips where code can't draw, narrates with TTS, scores and mixes sound, then renders fast with headless Chrome + ffmpeg. Includes the Sparta manga-ink house style (16:9 and 9:16), paper storybook, data-driven reels, talking-head overlays and handmade/pixel looks, keyframe/clip/TTS/check scripts, a 0.04 s/frame renderer, −14 LUFS mastering, and a lab of tested techniques. Use it whenever the user wants a video, promo, reel, short, explainer, trailer, animated title sequence, benefits video, manga/anime-style animation, kinetic typography, a narrated animation, a video from data, or to animate/edit something "with code" or "with Opus" — including Hebrew videos and Sparta club content — even if they don't say "motion design".
---

# Sparta Motion

Make films the way our lab proved works: **Claude writes a web page whose picture is a pure function of time, the renderer captures it frame by frame, and sound is built from the same timeline.** Image/video models supply only what code can't draw.

What's in this skill:
- `scripts/`
  - `new-film.mjs` start from a template (`--list`, `--aspect 9:16`) · `render.mjs` fast capture, contact sheets, `--serve` live preview (frame size is read from the page) · `mux.mjs` −14 LUFS master + grain · `palette-lock.mjs` lock images to the palette, `--lut` for clips
  - `gen/keyframes.mjs` Nano Banana Pro keyframes (shared style, reference images, 16:9/9:16, `--lock`) · `gen/clip.mjs` Kling image-to-video or first→last frame, trimmed, all-intra, palette-graded
  - `voice/tts.mjs` Gemini 3.8 TTS per line, trimmed, `--fit <seconds>` · `voice/check.mjs` transcribe-back check of every line **and the final mix**
  - `audio/mix.mjs` voice-first mix from the timeline (+ masking warning) · `audio/eleven.mjs` ElevenLabs SFX + scored music · `audio/sfx.mjs` 27 synthesized sounds · `audio/mouth.mjs` lip-sync envelope · `audio/events.mjs`
  - `footage/` `transcribe.py` word timings · `cut.mjs` pause/filler cutting · `verify.mjs` face-box check
- `assets/templates/` — `manga-ink` (flagship; 16:9 + 9:16 presets, benefit-video components), `paper-storybook`, `data-reel` (9:16), `talking-head`, `handmade-pixel`. Each renders out of the box with placeholder art.
- `assets/lib/motion.js` — deterministic helpers (easing, springs, seeded noise, shake, speed lines, halftone, slice/blade/splatter transitions, type slams, video seeking, the film contract).
- `references/` — read the ones the job needs (table in step 2).

## 0. First run in a project
Check `node -v` (20+) and `ffmpeg -version`. Then install the script dependencies once (puppeteer + @google/genai):
```
cd "<skill dir>/scripts" && npm install
```
Optional keys (ask only if the chosen technique needs them): `GEMINI_API_KEY` (TTS, keyframes, checks), `FAL_KEY` (Kling/Veo clips), `ELEVEN_API_KEY` (music, SFX). A film can be made with none of them: code visuals + synthesized audio.

## 1. Take the brief — one round of questions
Settle the style and topic, then ask **once, in one message**, only what you can't decide:
- facts you may claim (and their source), names/logos/products to show;
- their own material: voice recording or preferred voice, music, images, brand kit (`references/brand.md`);
- format (16:9 / 9:16 / both), rough length, language (Hebrew is fully supported);
- whether they want a storyboard before production (default: you'll send a checkpoint anyway, see step 6).
Skip what the request already answers. Then summarise the brief in a few lines and start.

## 2. Pick the approach
Match the goal to a template and techniques. Read `references/techniques.md` (the full catalogue with starter prompts) when unsure.

| Goal | Template | Read |
|---|---|---|
| **9:16 short / reel** (benefit, promo, one idea) | `manga-ink --aspect 9:16` | `styles/manga-ink.md` §11 (shorts structure), `generative.md`, `audio.md` |
| Brand piece, promo, trailer, benefits film, manga/anime look | `manga-ink` | `styles/manga-ink.md`, `generative.md`, `audio.md` |
| Narrated explainer / kids / storybook | `paper-storybook` | `techniques.md#storyboard`, `audio.md` |
| Recurring social reel from data (rankings, news, stats) | `data-reel` | `techniques.md#datareel` |
| Edit a talking-head recording (cuts, captions, cards) | `talking-head` + `scripts/footage/` | `techniques.md#autoedit` |
| Retro / handmade / pixel / "written, not generated" | `handmade-pixel` | `techniques.md#craft`, `#handmade` |
| A named film style (ink wash, woodcut, 80s cel, Swiss…) | lemo-opuscar library | `techniques.md#styles` |

**9:16 shorts that worked (four Sparta benefit shorts, 8/10 each, ~$1.5–2, ~15 min):** 20–30 s · hook in 0–2 s (a question or a problem image) · 4–6 scenes · one benefit per short · one code-drawn "proof" scene (a terminal, chat window, price, badge — see the template's components) · two AI clips for hero moments, stills + camera for the rest · end card 3–4 s (brand line, price if any, URL on screen only).

Always read `references/directing.md` (rules that separate a directed film from a generated one) and `references/contract.md` (how pages must be written to render).

## 3. Plan
For anything over ~20 s write `TREATMENT.md` (logline, benchmark learn/don't-take, shot list with reasons, beat sheet, cue map, sound table) — `directing.md` §2. Short pieces can use the five-block director prompt (style / character / transitions / scenes with VO / sound & tech).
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
  Clips only for hero moments (2 per short, 4–8 per film).
- **Music and SFX** can wait until the picture is locked: `node scripts/audio/eleven.mjs music my-film/timeline.json` composes to `timeline.music.sections` (short sections are merged; +2 s tail) and `eleven.mjs sfx-set` makes real SFX; without a key the synth covers everything.

## 5. Build
```
node "<skill dir>/scripts/new-film.mjs" manga-ink ./my-film --aspect 9:16      # or 16:9 (default)
```
Read the template's `TEMPLATE.md`, then edit `timeline.json` and drop in keyframes/clips (the templates render with procedural placeholders until you do). Frame size lives in `timeline.json` (`w`/`h`); layout presets and phone safe zones follow it, and the renderer reads it from the page. Recompose for vertical, don't crop. Keep every property a function of `t` (contract.md). Preview live with `node scripts/render.mjs my-film/index.html --serve` then open `?t=12.5` or `?play` — pages fetch JSON, so `file://` won't work.
Craft checklist while building: subject ≥ ⅓ of frame at key moments · four+ camera moves · no transition used more than twice in a row · titles ≥ 34 px and held long enough (`directing.md` §3) · text never over faces, hands or the product · one signature shot · no scene left as a bare still (particles, parallax, a camera move, or a clip).

## 6. Checkpoint — before any long render
```
node scripts/render.mjs my-film/index.html --every 1            # contact sheet (portrait sheets tile 8 across)
node scripts/render.mjs my-film/index.html --stills 8.0,8.2,8.4 # key-action strip
node scripts/render.mjs my-film/index.html --from 20 --to 45    # riskiest section
```
Mix audio for that section and mux it. **Look at every sheet yourself** (frame-by-frame checks caught bugs in every lab test; AI vision QA got about half its claims wrong — use it only as a lead). Send the user the sheet, the sample and an honest critique with the one thing you're least sure about, and **wait for their notes**. Direction changes cost minutes here and hours after a full render. (A ≤30 s short can go straight to a full draft render — it takes about a minute — and the draft is the checkpoint.)

## 7. Full render, mix, master, verify
```
node scripts/render.mjs my-film/index.html
node scripts/audio/mix.mjs my-film/timeline.json                 # -> audio/mix.wav; heed any "loud SFX on speech" warning
node scripts/mux.mjs my-film/out/video.mp4 my-film/audio/mix.wav my-film/<name>.mp4 --fps 30 --grain 2
node scripts/voice/check.mjs --mix my-film/<name>.mp4 --script my-film/lines.json
ffmpeg -i my-film/<name>.mp4 -vf blackdetect=d=0.03:pix_th=0.05 -an -f null -
```
Delivery gate: loudness ≈ −14 LUFS (mux prints it) · the **final-mix** check passes, including numbers and the last line (an SFX once turned the price 129 into 189 only in the mix) · no black longer than 0.1 s unless designed · watch it once with sound. Don't claim the audio balance is right if nobody has listened: say so.

## 8. Deliver
`<name>.mp4` (plus a ≤30 MB web copy if sending it through chat: `ffmpeg -i in.mp4 -c:v libx264 -crf 25 -preset slow -c:a aac -b:a 160k out-web.mp4`), `poster.jpg`, `<name>.srt` if narrated, `TREATMENT.md`, `SCRIPT.md`, and the source folder with a one-line build note. Report cost (images, clips, TTS, ElevenLabs credits) and render time. If the user shares on social, offer a 9:16 cut.

## Evidence
`references/lab/` holds the record of every lab test (brief, pipeline, code patterns, prompts, what failed, lessons) — read the matching one before repeating a technique; `lab/README.md` has the top lessons ranked. The code those records quote now lives in the scripts and templates above.

## Gotchas we hit
- `window.READY` must be exactly `true` (not a Promise) and `window.DUR` a positive number — `SM.film()` handles both.
- Fonts load from Google Fonts at render time, so rendering needs network. `FONT NOT LOADED` in the log is an error, not a warning: Hebrew silently falls back otherwise. Karantina and Anton have no ₪ — use the template's `price` component (Heebo sign). Karantina's "3" reads like "ʒ": spell small numbers out in Karantina titles or set digits in Anton.
- Clips used inside pages must be all-intra (`-g 1`) or seeking stutters; `clip.mjs` does it. Clips often dissolve in their last 1–1.5 s: trim with `--use` / the scene's `clipUse`.
- Pause cutting: silencedetect alone under-cuts AI or room-tone audio; give `cut.mjs` word timings (`--words`) so it cuts word gaps.
- Palette-lock every generated keyframe (models drift; one ground came out (142,34,36) vs #B31317). Keyframe prompts: "single panel, no panel borders", say where the empty space is, say what must NOT be in the scene yet, and lock brand marks ("the chevron points UP like ^").
- Grain at mux time only.
- The renderer picks GPU flags per platform (Windows d3d11 — `--use-angle=gl` gave white frames) and falls back to CPU with a warning; it throws away one warm-up frame per worker so first frames aren't stale.
- When writing files from a shell, apostrophes inside heredocs can break quoting; prefer your file-writing tool.

## Windows notes
Use forward slashes or quoted paths; Python venvs live in `.venv/Scripts/python`; set `PYTHONIOENCODING=utf-8` for scripts that print Hebrew or arrows; ffmpeg can't glob on Windows (the scripts use concat lists). `#` or `%` in a folder name breaks ffmpeg — use lowercase-hyphen names.

Credits: fast capture and two-pass loudnorm adapted from lemo-opuscar (MIT, github.com/lemomo-ai/lemo-opuscar); directing rules adapted from its DIRECTOR.md (CC BY 4.0).
