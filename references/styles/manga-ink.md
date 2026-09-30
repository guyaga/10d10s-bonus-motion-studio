# Style: Manga Ink (Sparta house style)

Template: `assets/templates/manga-ink` · Proven in: test 5 (7.5/10), test 6 (8/10), the Sparta film (checkpoint ≈ 8/10)

## 1. What this style is
High-contrast black-and-white manga ink art on flat crimson, cut like an anime trailer. Three colours only: **crimson #B31317, ink black #0C0B0B, cream #F1ECE3**. Huge ultra-condensed titles slam in; blade-cut transitions slice between scenes. It reads as bold, decisive and premium, and suits manifestos, promos, launches, benefit reels, "why join" pieces and dramatic explainers.

## 2. Story: what fits
- A clear conflict with a decisive action: noise → cut, chaos → order, weakness → training.
- Mythic archetypes as metaphors for product features (an oracle for news, a hero bearing a chest of gifts for new tools, a phalanx for community, a door for joining).
- **Native move**: the slash. A blade stroke that *is* the transition to the next scene, or cuts a word in half.

## 3. Visual language
- **Grounds**: flat crimson, solid ink, or cream paper. Switch grounds between scenes for rhythm.
- **Art**: bold brush linework, heavy solid blacks, screentone dot shading, white speed-line bursts. Characters cropped large (≥ a third of frame height at key moments), with a deliberate empty third of the frame for type.
- **Texture**: screentone overlays (`SM.halftone`), manga speed lines (`SM.speedLines`), action lines (`SM.actionLines`). Light film grain added at mux (`--grain 2`), never drawn in the page.
- **Never**: gradients, glows in other hues, photorealism, a fourth colour, red type on red.

## 4. Motion language
- Hard, fast entrances (`SM.ease.outExpo`, `snap`), then stillness. Contrast is the point: slow camera drift under explosive type.
- Title animations (rotate between them): **slam** (scale 1.9→1 in 0.22 s with a small rotation), **impact** (slam + shake + a one-frame negative flash), **split** (the word slices apart on a blade), **mask reveal** (clip-path wipe line by line).
- Impacts: 0.3–0.4 s decaying shake (`SM.shake`), a one-frame inverted flash (`SM.flash`) on the biggest hits only (2–3 per film).
- Characters from stills: parallax the layers slightly; from clips: let the clip move and add a code camera move on top.

## 5. Camera language
Push-in on eyes and decisions; pull-back for reveals (hero arrival, phalanx); crane up for divine or oracle moments; pan across long objects (a scroll, a week strip); truck sideways for connections. Use at least four across a film.

## 6. Transitions (rotate; never the same one more than twice in a row)
Slice (horizontal bands sweep across, `SM.drawSlice`), diagonal blade (`SM.bladeClip`), ink splatter (`SM.splatPath`), halftone dissolve (dots grow to cover, then shrink), zoom-through (push into a dark area), burst (radial speed lines flash to white), hard cut to black or cream on a hit.

## 7. Type
- Display: **Karantina 700** for Hebrew slams (big sizes only, ≥100 px at 1080p), **Anton** for Latin. Labels/body: **Heebo 700–800**. Digits, prices and ₪ never in Karantina (its 3 reads like ʒ): set them in Heebo as fixed LTR runs (the `price` component, `SM.runsRTL`). Speech balloons: Secular One, shouts in a burst balloon with Karantina (references/directing.md §6b). Never Assistant (references/hebrew-type.md); lay out for right-to-left reading.
- One idea per screen; 1–5 words per title. Minimum readable size about 34 px at 1080p, titles 110–220 px.
- Hebrew is RTL: set `dir="rtl"`, mind punctuation at line ends, keep Latin words (AI, ChatGPT) in Latin.
- Hold rule: characters ÷ 4.5 + 1.5 s after the title lands.

## 8. Sound
Taiko and war drums, low brass, big hits, blade shings, gongs, whooshes on every wipe; a notification-ping storm for "noise" that cuts to silence on the slash. Narration: Gemini TTS Charon (Hebrew), epic but warm. Two silences before the final line.

## 9. Pitfalls we hit
- Same slice wipe five times in one film → predictable (test 6).
- Tiny mono labels unreadable on phones (test 6 Oracle label, the film's hour cards).
- Chips placed over a character's arm (film hand-over): check label boxes against characters.
- A word sliced in half can't be read; show it whole for about a second first.
- Kling clips at 720p soften ink lines and can add a grey cast; standard clips snap between distant poses (test 5). Use a middle keyframe or a longer clip.
- Only the opening moved in test 6; stills-with-push need more life (parallax layers, `particles`, a clip for hero beats).
- Shorts: the splat transition held 0.4 s of full black at 9:16 and a fading title bled into the next scene; both are fixed in the template (keep its values). A camera offset larger than its zoom exposed a black band; the template now clamps it.
- Kling kept an upside-down chevron from a keyframe: spell brand marks out in the prompt ("points UP like ^").

## 10. Production recipe
1. Character sheets (generative.md §1), then one keyframe per scene with type space: `gen/keyframes.mjs … --lock kf`.
2. Kling clips for hero moments (4–8 per film, 2 per short): `gen/clip.mjs … --use … --lut clips/manga.cube`; everything else is stills + code camera + particles.
3. `lines.json` → `voice/tts.mjs --voice Charon [--fit]` → `voice/check.mjs` → durations → `timeline.json` (scenes, lines, titles, cams, transitions, SFX, silences, music plan).
4. `new-film.mjs manga-ink … [--aspect 9:16]`; edit `timeline.json`; render a contact sheet; fix; render a 20–30 s sample with audio; **checkpoint with the user** (a ≤30 s short: the full draft is the checkpoint).
5. `audio/eleven.mjs music` + `sfx-set` → `audio/mix.mjs` (voice-first, ducked, silences, masking warning) → `mux.mjs --grain 2` → `voice/check.mjs --mix` → blackdetect.

## 11. 9:16 shorts (four Sparta benefit shorts, 8/10 each, ≈ $1.5–2, ≈ 15 min each)
- 20–30 s, **one benefit per short**. Hook in 0–2 s: a question title over a problem image ("לבד?", "מי מספיק?").
- 4–6 scenes: problem → turn (the blade/slash or the hero arrives) → 1–2 benefit scenes → end card.
- One **code-drawn proof scene** that makes the benefit concrete: `chat` (ask Claude/ChatGPT, get the lesson + link), `terminal` (skill installs with one prompt, "✓ מותקן" stamp), `badge` LIVE→REC, `feed` card with replies, `clock` ticking hours, `price`.
- Two Kling clips for the hero moments; the rest keyframes + camera + particles.
- End card 3–4 s: "ספרטה." + "האימון לשדה הקרב." + price (if any) + URL on screen only.
- Portrait keyframes: character in the lower 60%, top third empty for the headline, nothing important in the bottom 12%.
- VO for 25 s ≈ 5–7 short lines; expect the first read to be 20–40% long and fit it (`tts.mjs --fit`).
