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

## 7. The failures we saw most (and in our own lab)
- Subject too small, too far, or pushed against the edge.
- Colour on the same colour (red on red), too dark to read.
- **Text too small for a phone.** Anything under ~34 px at 1080p is decoration, not information (tests 2 and 6).
- Captions or labels over hands, faces or the product (test 2, the film's hand-over chips).
- Empty space for too long (test 1's bottom half; test 5's blank cream beat).
- A stepped camera, blank frames in transitions, a follow effect that doesn't track after the camera moves (use one world→screen function).

## 8. Checkpoint before the long render (non-negotiable)
Render a contact sheet (one frame every 1–1.5 s), 0.2 s strips of key actions, and a ~20–30 s sample of the riskiest section with full audio. Look at every sheet yourself. Send them to the user with your honest critique and **wait for notes**. Changing direction here costs minutes; after the full render it costs hours.

## 9. Before delivery
- Watch once at full speed with sound; optionally have Gemini watch the MP4 (treat its claims as leads, not facts: it sampled too few frames and invented problems in tests 3 and 6 and the shorts).
- Loudness ≈ −14 LUFS; every VO line transcribes back correctly **and the final mix transcribes back correctly** (`scripts/voice/check.mjs --mix`): SFX only collide with words in the mix — a hit on "עשרים" turned the price 129 into 189 in a lab short while every line had passed alone.
- No black longer than 0.1 s unless it's a designed beat: `ffmpeg -i film.mp4 -vf blackdetect=d=0.03:pix_th=0.05 -an -f null -` (single frames at a transition cut are fine).
- Every row of the sound table is in the mix; the music doesn't fade out before the last frame.
- If nobody listened to the mix, say so in the delivery note instead of claiming the balance is right.
- Deliver `<name>.mp4`, `<name>.srt` (if narrated), `poster.jpg`, `TREATMENT.md`, and the source with a one-command build.

## 10. Copyright red lines
- References teach grammar only. Never copy existing characters, designs, logos, melodies, shots or type designs.
- Characters are original. Archetypes from public-domain myth and history (a Spartan, a hooded oracle, a lion-pelt demigod) are fine when the design is your own, not a studio's version.
- Real brands and people only when the user owns them or has the right to use them.
- Assets only under CC0, CC BY or OFL (credit them), or generated for this project.
