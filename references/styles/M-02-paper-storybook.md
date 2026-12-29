# M-02 · Paper Storybook · ספר תמונות מנייר

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `paper-storybook` · **Cost:** $0 (+ TTS cents) · **Time:** 15–20 min

**Use it for (members):** lesson or explainer hook, community call / join us, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: children's explainers, gentle lessons, 'why is X?' stories.

**Variant: Torn-Paper Story (from lab M-50).** The same storybook, told as crayon drawings on paper pages that tear open to reveal each scene, with the words on a lined-paper note. Pick it when the piece is a short "how it went" story (a member's first win, a before/after, a lesson hook) and you want it to feel handmade rather than staged. 15 s, 4 scenes, no narrator needed: the notes carry the words, so it works muted.

## Look
- Palette: #F3E9D6 kraft/cream paper; #E0703E warm orange; #2E8B87 teal; #F2C14E mustard; #1F2A44 night navy for space scenes.
- Texture & drawing: procedural paper grain and fibres, torn edges with a thin white cut outline, soft paper drop-shadows, a puppet stage with curtains and a wooden floor.
- Type: Latin **Varela Round** · Hebrew **Suez One (titles) + Rubik 500**. (Look: a crafted display: Suez One for Hebrew titles, a rounded friendly face for Latin.)
- Torn-paper variant palette: the M-02 colours as full-page grounds (mustard F2C14E, teal 2E8B87, navy 1F2A44, deep kraft E6CFA6, never the pale F3E9D6 as a ground under a tear: it matches the cream fringe and the tear disappears), plus Claude D97757 for the mascot, ink 17120F, marker blue 2F5DA8, note paper FBF7EC with rules 9DB7D9 every 70 px and a red margin E58C8C on the RIGHT (Hebrew notebook).
- Crayon surface: every colour field is a flat fill plus one seeded 512 px crayon tile: 2,600 strokes at -14 degrees, 40 to 120 px long, 8 to 20 px wide, alpha 0.025 to 0.06 (half lighter, half darker), and 1,400 paper-tooth specks at alpha 0.15 to 0.4. Skin, paper sheets and notes take the tile at 0.4.
- Cut edges: an irregular saw tooth (random height 0.35 to 1.25 x 2.6 px, 62 % outward, pitch 7 px jittered 35 %) with a 3 to 7 px cream FFFDF6 fringe. Never a regular zigzag (reads as pinking shears).
- Torn edge (the transition): a seeded line with 3-octave noise (amp 40 px, wavelength 260 px) and a 2.5 to 6 px tooth; a cream fringe 4 to 13 px on each lip with a 1 px warm-grey inner line; about 75 white fibres per 1000 px, 3 to 10 px long, leaning out of the edge.
- Words live on a lined-paper note torn off a pad (torn top edge, tape strip), top right, written right to left by a blue crayon whose tip rides the reveal front. Rubik 600 52 px, blue, 3 px same-colour outline (marker look); one or two lines, balanced at a word break, max 640 px.

## Hebrew type & RTL
- Hebrew: **Suez One (titles) + Rubik 500** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: gentle in-out; characters bounce on landings.
- Frame rate: characters and shape boil step at 12 fps, the camera glides every frame.
- Camera: slow push toward the subject, then through it into the next scene.
- Signature transitions: the backdrop rolls up like a scroll; a shape folds and becomes the next scene; in the torn-paper variant the page tears open (ridge, tear front, lifted flap, the other half slides away); no hard cuts.
- Torn-paper variant transition, per scene change (all from the tear time T): 0.22 s anticipation (a ridge along the line: highlight 0.35 offset 6 px, shade 0.25 offset 8 px), the tear front runs the line in 0.32 s (ease-in-quad, a 6 px crack tapering to the front, the next page visible in it), then the flap lifts and flies (0.55 s, ease-in-cubic, rotate 0.2 to 0.45 rad, scale to 1.07, shadow offset 8+34*lift / 10+40*lift px, blur 6+30*lift, alpha 0.18+0.2*lift, curl shade 12 % toward the tear) and the other half slides out the far side 0.12 s later (0.44 s, ease-in-quad, 0.9 x 2400 px). The revealed page settles from 1.035 to 1.0 on ease-out-quint over 0.9 s. Vary the tear direction every time (diagonal, near-vertical, horizontal) and the flap direction with it.
- Motion blur only inside the tear windows and fast character moves (8 subframes over a 0.45-frame shutter, averaged on the canvas); note write-ons and boil read the frame time, never the subframe.

## Structure (20–30 s)
1. 0–3 s: the narrator on stage asks the question
2. the idea shown as paper objects moving
3. the surprise/answer with one delightful transformation
4. back on stage, a closing line

## 8–10 s catalog cut
- 0–2 s narrator asks · 2–6 s one paper transformation answers it · 6–10 s back on stage: the lesson line + 'next lesson / enrol' tag (held ≥1.5 s).

## Torn-paper variant structure (15 s, 4 pages)
1. 0–3.4 s: the problem page. A character with a question (a gesture, a crayon "?"), the note writes the question (0.4–1.6 s). Frame 0 is a finished page with the empty note.
2. Tear 1 (diagonal) → 3.4–6.9 s: the method page. One prop being made (a sheet, a checklist written right to left, ticks popping), note writes the step.
3. Tear 2 (near-vertical) → 6.9–10.4 s: the magic page. The helper acts (the Claude mascot hops in: 8-frame crouch 1.15x0.8, stretch 0.88x1.2, 14 frames of air, squash 1.2x0.82, spring back at damping 0.5), results pop out right to left.
4. Tear 3 (horizontal) → 10.4–15 s: the payoff page. Character cheers (anticipation dip, arms up on a spring at damping 0.55), note writes the turn, then the practical layer from 12.0 s: a torn mustard label with the title (Suez One 104 px) and a cut-paper CTA pill (Rubik 700 56 px, number as an LTR run), held 2.8 s.
- Each note writes only after the previous page has cleared (T + 0.9 s), so one thing moves at a time.

## Torn-paper 8–10 s catalog cut
- 0–2.5 s problem page + note · tear at 2.5 s · 2.5–5.5 s the helper's page (one action, results pop) · tear at 5.5 s · 5.5–10 s payoff + title label + CTA pill (held ≥ 1.5 s from 8.0 s).

## Sound
- Voice: warm storybook narrator (Gemini TTS, e.g. Sulafat), small pauses for wonder.
- Music: celesta, glockenspiel, pizzicato, music-box motif.
- SFX: paper rustle on every move, crayon scribble, a soft ding for ideas.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).
- Torn-paper variant (no narrator): a music-box motif (celesta sines, fundamental + 2nd at 0.25 + 4th at 0.08, 1 s decay) with pizzicato on beats 1 and 3, 100 BPM, resting from 0.27 s before every tear to 0.45 s after it (the silence before the rip). Each tear: a rising band-passed creak over the anticipation, crackle grains (300 to 600 per second, 0.3 to 1.2 ms, 1 to 6 kHz) over the tear front, a crisp transient on the first lift frame, a low-passed paper whoosh as the flap flies. Crayon scribble under every write-on (band 2 to 5 kHz, amplitude-modulated at 13 Hz). Every hit peaks 1 frame after its picture; master once to -14 LUFS with the WAV limited to -2.2 dBTP, then mux straight to AAC (no second loudnorm). The lab's `sound/score.mjs` does all of it from `schedule.js`.

## Build recipe
- template paper-storybook: CONFIG block + mouth.json for lip sync.
- scripts/audio/mouth.mjs makes the loudness envelope from the VO.
- one seamless camera move per scene change.
- Start: `node scripts/new-film.mjs paper-storybook ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).
- Torn-paper variant: draw each page into its own full-frame offscreen canvas (`drawScene(i, t)`), then composite the tear with `torn-helpers.js` (`TP.makeTear`, `TP.drawTear(ctx, tear, oldPage, newPage, t - T)`). Keep one `schedule.js` (classic script, `globalThis.SCHED`) for every time: the page and the sound script both read it.
- Pages use `cut(points, fill, key)` (shadow, cream fringe, crayon fill + tile), `crayon(points, colour, width, key)` (three jittered passes, boil at 12 fps) and `drawNote(text, rightX, topY, progress)`; all three are in the reference build `M-02-torn/index.html` (not shipped in this public repo; the recipe here is complete) and are the template's `paper()` grown a crayon tile and an irregular tooth.
- ?hq=1 renders 3840x2160 with ctx.scale(2,2): bake the crayon tile at 2x and set the pattern transform to scale(1/S); multiply every shadowBlur and shadowOffset by S (they are device pixels, not user units).
- Template parameters: ?l1 ?l2 ?l3 ?l4 (the four note lines), ?title, ?cta (digits become LTR runs, " · " a separator), ?skill (the file label on the sheet).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.
- transition: scroll roll-up / page tear (torn-paper variant)

## Pitfalls
- the narrator only slides — give him a walk or a gesture.
- loudness lip sync reads as a puppet up close.
- an ending without a final beat.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.
- Torn-paper: never spread a spec object and then overwrite one of its keys with derived data (the lab's tear `other` direction became a polygon and every transform went NaN, so a half-page vanished). Keep directions and derived polygons under different names (`odir` vs `other`).
- Torn-paper: put the tear's frame rectangle on the frame itself. A polygon that runs past the frame shows bare cream margin as soon as the piece rotates.
- Torn-paper: the second half must clear the frame within 0.45 s of starting, or it drags across the next page's first action (the mascot showed twice for a frame in the lab).
- Torn-paper: a pale page under a tear reads blank, because the cream fringe and the ground are the same value. Use a deeper ground (E6CFA6, not F3E9D6).
- Torn-paper: crayon tiles over 4 % tooth or 0.08 stroke alpha read as TV static at 1080p; check a full-size still, not the contact sheet.
- Torn-paper: a regular alternating tooth reads as pinking shears at 4K; randomise height, sign bias and pitch.
- Motion blur on a 2D canvas: average samples with globalAlpha = 1/(i+1) into the visible canvas; only inside the fast windows (a blur on every frame triples the render for nothing).

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-02 (Paper Storybook) מהקטלוג, עם התבנית paper-storybook.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #F3E9D6 kraft/cream paper, #E0703E warm orange, #2E8B87 teal, #F2C14E mustard, #1F2A44 night navy for space scenes. procedural paper grain and fibres, torn edges with a thin white cut outline, soft paper drop-shadows, a puppet stage with curtains and a wooden floor. פונטים: Latin Varela Round, עברית Suez One (titles) + Rubik 500.
תנועה: gentle in-out; characters bounce on landings. מצלמה: slow push toward the subject, then through it into the next scene. מעברים: the backdrop rolls up like a scroll; a shape folds and becomes the next scene; no hard cuts.
מבנה: 1) 0–3 s: the narrator on stage asks the question 2) the idea shown as paper objects moving 3) the surprise/answer with one delightful transformation 4) back on stage, a closing line
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / community call / join us / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (titles) + Rubik 500); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — warm storybook narrator (Gemini TTS, e.g. Sulafat), small pauses for wonder; מוזיקה — celesta, glockenspiel, pizzicato, music-box motif; אפקטים — paper rustle on every move, crayon scribble, a soft ding for ideas; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

```
גרסת נייר קרוע (Torn-Paper Story):
תשתמש בסקיל motion-studio בסגנון M-02 (Paper Storybook) בגרסת הנייר הקרוע, עם התבנית paper-storybook ו-torn-helpers.js.
פורמט: 16:9, 15 שניות, 30fps (דמויות, קווי צבע וקצוות נייר בצעדים של 12fps, הקריעות והמצלמה חלקות). ?hq=1 ל-4K.
לוק: דפים בצבעים מלאים עם מרקם צבעי פנדה (#F2C14E, #2E8B87, #1F2A44, #E6CFA6), דיו #17120F, טוש כחול #2F5DA8, קלוד #D97757. כל צורה גזורה עם שוליים קרועים לבנים (#FFFDF6) לא סדירים. המילים על פתק שורות שנתלש מפנקס, למעלה מימין, נכתבות מימין לשמאל בעפרון כחול (Rubik 600, 52px). כותרת הסיום על פס נייר חרדל ב-Suez One, כפתור בכתום ב-Rubik 700.
מעבר: הדף נקרע: 0.22 שניות התנפחות לאורך הקו, חזית הקריעה רצה ב-0.32 שניות, הדש מתרומם עם צל ועף, החצי השני מחליק החוצה. כיוון קריעה אחר בכל מעבר. בלי חיתוכים חדים.
מבנה: 1) הבעיה + שאלה בפתק 2) קריעה: השיטה נבנית 3) קריעה: העוזר פועל והתוצאות קופצות מימין לשמאל 4) קריעה: השמחה, כותרת וכפתור שנשארים לפחות 1.5 שניות.
הסיפור: [הסיפור שלכם בארבעה משפטים קצרים, משפט לכל דף].
סאונד: קופסת נגינה, שקט קצר לפני כל קריעה, קריעת נייר, שרבוט עפרון מתחת לכל כתיבה; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, עברית RTL, דף פריימים לפני רינדור מלא.
```

## Sample
- Reference sample: `assets/styles/samples/M-02.mp4` (if present) — match its look before adding your own ideas.
- Torn-paper variant (merged from lab M-50, which is not a catalog code): `assets/styles/samples/M-02b.mp4` (+ `M-02b.jpg`); build `assets/styles/builds/M-02-torn/` (`index.html`, `schedule.js`, `torn-helpers.js` + `torn-test.html`, `sound/score.mjs`, `tools/`). Lab record: `D:/motion 2.0/lab/styles/M-50-torn-paper/` (score 7/10: the tear is a 9, the illustration a 6). The sample shows the crayon Claude mascot: before a club release, swap in a neutral character and re-render it.
