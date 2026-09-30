# Directing

A film is judged in this order: **sound, rhythm, camera, directing**. Good-looking frames are only the starting point. These rules merge lemo-opuscar's DIRECTOR.md (CC BY 4.0, lemomo-ai), Nate Herk's editing framework, and what our own lab tests caught (lab.md).

## 1. Story
- **One subject, one goal, one turn.** Something changes; it ends differently from how it began.
- **Hook in the first 3 seconds.** No slow logo reveal before anything happens.
- **An ending that echoes** the opening: bookend, scale reveal, or the right action done a second time.
- **One native move** at the emotional peak: something only this medium can do (a blade slash that becomes the transition, ink that blooms into the next scene, type that snaps into the logo).
- **Cut the extras.** One idea per screen. If a beat needs explaining, remove it.

## 2. Plan before you draw: TREATMENT.md + timeline.json
Write `TREATMENT.md`:
1. Logline and arc (setup → turn → ending).
2. Benchmark: 1–2 reference works. *Learn*: composition, pacing, camera grammar, colour logic. *Don't take*: characters, designs, melodies, specific shots, logos.
3. Shot list: framing, angle, camera move, duration, and **why**.
4. Beat sheet, second by second.
5. Cue map: tempo, bar grid, on which beat each cut, action and title lands.
6. Sound table: ambience, foley and music state per section.

Then write `timeline.json`, the **single source of truth**: scenes, lines (with real VO durations once recorded), titles, camera moves, transitions and SFX events. The page, the audio mixer and the subtitles all read it. Never hand-copy a time into two places.

## 3. Rhythm
- Record the voice first, then time everything to the real audio. TTS always runs longer than the plan.
- Vary the pace: fast and slow, one clear acceleration, one breath (a long hold).
- One action, one sound, one cut, but don't cut on every beat.
- **Reading time**: a title stays at least 1.8 s and never less than its line + 0.6 s. After text lands, hold about (letters ÷ 15 + 1.5) s in English, (characters ÷ 4.5 + 1.5) s in Hebrew. Title cards hold 4 s.
- **Echo titles are the exception.** When a title repeats the words being spoken (typical in 20–30 s shorts, where every line has a title), the viewer reads along with the voice: hold it until the spoken line ends + 0.6 s, which is often only 1.2–1.5 s after it lands. Titles that add NEW information (a number, a price, a URL, a name not in the VO) follow the full rule.
- Fast is fine: make it fast with fewer words per screen, not by cutting before people finish reading.

## 4. Camera
- At least **four different moves** (push, pull, pan, crane, truck, parallax, rack focus) and real changes of framing.
- One **signature shot** people remember.
- Transitions come from the medium and vary: slice, diagonal blade, ink splatter, halftone dissolve, zoom-through, burst, a hard cut to black on a hit. **Never use the same transition more than twice in a row** (test 6 repeated one five times and it went flat).
- At key moments the subject fills at least a third of the frame height.
- Characters may step at 12 fps; the camera moves smoothly every frame.
- **Text the camera leaves must leave completely, or fade.** Never let a push, pan or zoom park a title, column or card half-cut at the frame edge (a blueprint push left a text column half off-screen for 3 s). Either frame the move so the text exits fully, or fade it by the camera's progress (e.g. `alpha = 1 − clamp((s − 1.06) / 0.14)` on zoom `s`). Screen-space cards pinned to world points: clamp them inside the frame or fold them away before the move.
- A covering wipe enters from the side away from the most important line, or passes over it last. Masked reveals finish at least 0.8 s before the state ends: a frame caught mid-reveal reads as clipped type.

## 5. Sound is half the film
- Every visible action has a sound, matched to its material (paper, steel, wood, fire).
- Three layers: ambience, foley, music. Duck music under narration (about 10 dB below the voice).
- **At least two real silences**, before the turn or the peak. The first sound after silence is one of the most important in the film.
- Use sound as a transition at least twice (bring the next scene's sound in early, or let it run over the cut).
- Score in the style's own instruments. Manga/Sparta: taiko, war drums, low brass, blade hits. Avoid generic piano and strings.

## 6. Performance
- Anticipation, action, follow-through on every meaningful move. Characters change emotion; they don't just slide.
- Blend poses with easing; never switch poses inside an `if` (except a deliberate one-frame comic pop).
- Check faces at final size: "worried" and "angry" are one eyebrow flip apart.

## 6b. Speech balloons (comics, manga, two-voice pieces)
- **Bubble and tail are ONE path.** Build the outline once (ellipse, flat-bottom or burst) with the tail spliced into the arc, fill it, then ink it once. A tail stroked as a separate shape leaves a seam notch inside the balloon (Guy called the first attempt "weird").
- **Short, curved tails aimed at the mouth**: about 0.55× the balloon height, a wide base, a slight curve, stopping well short of the mouth (≈150 px at 1080p). Never long thin spikes into the neck or cheek, and tails never cross each other or the other balloon. Measure the mouth on a gridded keyframe; estimating by eye put tails on an eye.
- **Burst balloons for shouts**: a spiky outline with Karantina 700 inside; normal speech in Secular One. Two short lines per balloon, size the ellipse from the measured text (rx ≈ √2·(w/2 + 0.4·cap), ry ≈ √2·(h/2 + 0.28·cap)).
- Stack balloons in reading order (the first speaker top-right), and keep them off faces and the product. A muted loop must read without sound: dialogue in balloons, TTS optional.

## 7. The failures we saw most (and in our own lab)
- Subject too small, too far, or pushed against the edge.
- Colour on the same colour (red on red), too dark to read.
- **Text too small for a phone.** Anything under ~34 px at 1080p is decoration, not information (tests 2 and 6).
- Captions or labels over hands, faces or the product (test 2, the film's hand-over chips).
- Empty space for too long (test 1's bottom half; test 5's blank cream beat).
- A stepped camera, blank frames in transitions, a follow effect that doesn't track after the camera moves (use one world→screen function).
- Art placed where the end card's text will go. Reserve the practical-layer rectangle first (date, offer, CTA), then place props, arcs and characters around it; anything a figure holds must clear the type too.
- Lines still typing or revealing in the last 1.5 s. In an 8–10 s piece every line finishes ≥ 1.5 s before the end.

## 8. Checkpoint before the long render (non-negotiable)
Render a contact sheet (one frame every 1–1.5 s), 0.2 s strips of key actions, and a ~20–30 s sample of the riskiest section with full audio. Look at every sheet yourself. Send them to the user with your honest critique and **wait for notes**. Changing direction here costs minutes; after the full render it costs hours.

## 9. Before delivery
- Watch once at full speed with sound; optionally have Gemini watch the MP4 (treat its claims as leads, not facts: it sampled too few frames and invented problems in tests 3 and 6 and the shorts).
- Loudness ≈ −14 LUFS; every VO line transcribes back correctly **and the final mix transcribes back correctly** (`scripts/voice/check.mjs --mix`): SFX only collide with words in the mix — a hit on "עשרים" turned the price 129 into 189 in a lab short while every line had passed alone.
- No black longer than 0.1 s unless it's a designed beat, **and no single black or near-black frame**: `node scripts/deliver.mjs film.mp4 --check` runs blackdetect plus a per-frame luma scan that flags any frame whose brightness collapses against its neighbours (one NaN pixel under bloom blacked out a whole frame at 5.0 s; blackdetect's 0.1 s window never saw it) and reports the first frame's luma (a black loop start or poster). A one-frame dip on a designed hard cut is fine; judge each flag by eye.
- Every row of the sound table is in the mix; the music doesn't fade out before the last frame.
- If nobody listened to the mix, say so in the delivery note instead of claiming the balance is right.
- Deliver `<name>.mp4`, `<name>.srt` (if narrated), `poster.jpg`, `TREATMENT.md`, and the source with a one-command build.

## 10. Copyright red lines
- References teach grammar only. Never copy existing characters, designs, logos, melodies, shots or type designs.
- Characters are original. Archetypes from public-domain myth and history (a Spartan, a hooded oracle, a lion-pelt demigod) are fine when the design is your own, not a studio's version.
- Real brands and people only when the user owns them or has the right to use them.
- Assets only under CC0, CC BY or OFL (credit them), or generated for this project.


## 9:16 layout: the Instagram Reels safe zone (applies to every vertical output)
Learned on "The Five Types" (Sparta, 2026-09-30): the app's UI covers the edges of a 1080x1920 video, so anything placed there is lost.
- **Safe area**: keep all text, subtitles, cards and key action inside **x 60..960, y 250..1500**. The top ~250 px (account/audio bar), the bottom ~420 px (caption, username, audio line, controls) and the right ~120 px (like/comment/share column) are covered. Nothing important in the corners.
- **Centre, don't pin**: titles, trading cards, stat bars, post cards and overlays sit on the safe column's centre (x≈510) and read as one composition with the subject. The template's portrait presets (`top` y 270, `upper` y 440, `center`, `lower`) already do this; give overlays `left`/`right` inside 60..960 (e.g. `left:80px;right:150px`).
- **Keep cards off faces**: vertical keyframes put heads around y 500–750. With a top card, shrink it (zoom ≈0.6) and lower the art with the camera offset (`cam` y +6…+8 %, scale ≥ 1.16; +y moves the art down).
- **Subtitles for phones**: `subs.mjs` defaults for 9:16 — 76 px bold Heebo (72–80 px at 1080 wide), at most 2 lines × ~22 Hebrew characters (longer lines become consecutive cues), a near-solid box whose bottom sits at y≈1500 (not the bottom edge), right-to-left correct. `--safe none` turns the zone off.
- **Check it**: `node scripts/render.mjs film/index.html --every 3 --safe ig` draws the covered zones and the safe box on every still. Look at the sheet before rendering, and again on frames of the final MP4 (subtitles are burned in after the render).

## Hebrew type & right-to-left composition
Hebrew display type is **Suez One** (premium, classic, crafted), **Karantina** (punchy manga/comic/pop, big sizes only) or **Secular One** (tech, data, UI); supporting text is **Rubik, Heebo or Alef**; never Assistant. Numbers, prices, times and dates are fixed LTR runs (`SM.runsRTL`, `SM.price`). Compose for right-to-left reading: blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends. Details and pairings by mood: `references/hebrew-type.md`.
