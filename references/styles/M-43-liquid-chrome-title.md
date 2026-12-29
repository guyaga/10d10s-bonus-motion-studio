# M-43 · Liquid Chrome Title · כותרת כרום נוזלי

**Category:** Motion graphics & type (3D title sting) · **Mode:** code only (raymarched three.js) · **Difficulty:** ●●● · **Template:** `three` (raymarch) · **Cost:** $0 · **Time:** 30–60 min (one HQ render about 5–8 min on an RTX 3090)

**Use it for (members):** a "new drop" sting: a new skill, prompt pack, course module or release name, as a 6 s seamless loop for X, Instagram and the club feed. Also good for: a product or feature name reveal, a podcast or series ident, a short logo-word loop.

> **Brand note (Guy Aga):** chrome breaks Guy's flat brand rule (flat colour, no 3D, no gradients, no shadows, no glow). For Guy's own brand it is a **deliberate exception used only for club drops** (new skills and drops in Sparta by Guyaga). Everything around the chrome stays on brand: the F5F3EE off-white cyc, ink #111111 type, Space Mono label, one 7 px signal-red #E63B2E dot, and the red kicker in the chrome is the same E63B2E. Never use M-43 for Guy's decks, posts or client work, and never add a second accent colour.

## Look
- Palette: warm off-white cyc and floor (F5F3EE), liquid chrome (F0 0.92), ink #111111 for the label, one signal colour in the reflections and the dot (#E63B2E, or the brand's accent).
- Texture & drawing: one raymarched SDF scene: an ellipsoid "drop" that becomes a puddle, a column and a drop again, plus the name as a GPU-baked glyph SDF extruded with a rounded bevel. Chrome reads as chrome only against a designed environment: a dark sky, one thin bright horizon strip at the faces' reflected elevation, a lighter ground, softboxes, black flags, and a red kicker.
- Type: the name in **helvetiker_bold** (three.js examples), lowercase, digits and hyphens; the label in **Space Mono 400**, caps, 0.12 em tracking, 28 px at 1080. Hebrew: the chrome word needs a typeface JSON with Hebrew glyphs (convert Suez One or Secular One with facetype.js); the label goes in Rubik or Heebo, `dir="rtl"`, anchored to the word's right ink edge.

## Hebrew type & RTL
- The chrome name is a 3D outline bake, not live text: convert a Hebrew display face (Suez One / Secular One / Karantina 700) to a three.js typeface JSON and check every glyph on the stills (no reversed or missing letters). Lay the glyphs out right to left, and run the fill wave from the impact point outward as before.
- The label: Rubik or Heebo (never Assistant), 28 px or more, flush-right with the word's right ink edge, the red dot after the text (on the right). It types on right to left.
- Numbers or Latin skill names inside Hebrew labels as fixed LTR runs.

## Motion
- Eases & acting: gravity-like hang and fall (y = apex - A (t / T)^2.6, zero speed at the apex), a squash on impact, ease-out spreads, a liquid level that rises through the glyphs with a rippled meniscus, an ease-in drain, a recoil that accelerates into the leap so speed matches at lift-off, a damped wobble (3.2 Hz, 0.18 s) after lift-off.
- Frame rate: 60 fps.
- Camera: locked. A pedestal follows the drop down to the word and back up; nothing moves while the name and label can be read. 30-degree lens.
- Signature transitions: drop → puddle → word (fill wave from the impact point); word → puddle → column → drop (drain ends first, recoil, leap). The loop seam is the drop's apex.

## Structure (6 s seamless loop)
1. 0–0.85 s: one chrome drop hangs at its apex above the floor, then falls (frame 0 is a finished composition: drop plus its soft shadow).
2. 0.85 s: impact, squash, the puddle spreads to the word's width.
3. 1.05–2.0 s: the name fills from the impact point outward; the puddle sinks into the floor.
4. 2.05–4.45 s: hold. Red dot, label typed on; one glint pass at 2.9–3.6 s.
5. 4.45–5.4 s: label removed, letters drain (ends first), puddle recoils into a column.
6. 5.4–6.0 s: the column leaps and rounds back into the drop at the apex.

## 8–10 s catalog cut
- Play the 6 s loop 1.5 times: 0–6 s one full loop, 6–9 s the fall, impact and fill again, ending on the held name with its label (≥1.5 s).

## Numbers
- 1:1, 1080 delivered (rendered 2160, 12 subframes over a 0.45-frame shutter, lanczos down).
- Name width: at most 78% of the frame (11% side margins), size capped at 1.5 for short names; glyphs spaced 0.13 em by measured outlines, depth 0.24 em, bevel 0.055 em, outline inset 0.4 bevel.
- Camera distance 8.5, elevation 6° in the hold (8° at the hang); horizon strip at −6° (the faces' mid reflected elevation).
- Drop radius 0.40, apex 1.75 above the floor; impact at frame 51; lift-off at frame 324.
- Label: 28 px Space Mono, 78 px below the word's baseline, flush-left with its ink edge (centred under words narrower than the label), 7 px red dot 12 px before it; typed 30 ms per character from 2.15 s, removed 12 ms per character from 4.45 s.
- Floor reflection 8%, fading over 0.25 units of height; reflected rays see only a 0.9-unit stage.

## Sound
- Voice: none.
- Music: none (the seam must be silent; no bed).
- SFX: fall air into a drop impact (thump 95→55 Hz, splat, a rising 700→1400 Hz plink), a liquid swell (noise low-pass sweeping 300 Hz→3 kHz plus a rising sine pair) cresting as the last letter fills, a quiet glint ting, a reversed drain swell, a rising lift-off bloop; silence from frame 345 to 23.
- Master once to −14 LUFS (re-measure after the limiter), true peak under −1 dBTP, mux straight to AAC with no loudnorm.

## Build recipe (proven in the lab film; code in the reference build `M-43/` (not shipped in this public repo; the recipe here is complete))
- Start from `assets/styles/builds/M-43/index.html`: the name is `?name=` and the label `?label=`; nothing else needs editing for a new drop.
- Bake one SDF for the whole word: union of all outlines, exact segment distance plus crossing-number sign, skip any glyph whose bounding box is farther than the best distance so far; bake in 8 scissored strips (one long draw trips the Windows GPU watchdog).
- Size the word, never the camera, so every name gets the same framing and the same drop.
- One ellipsoid (iq's bound `k0 (k0 − 1) / k1`) carries the drop, the puddle and the column; smooth-min it into the word only while liquid (k 0.14 em), hard join in the hold.
- The fill is a per-x liquid level computed in the shader from t: `smax(word, (y − level(x, t)) · 0.8, 0.06 em)`; the drain is the same level falling, ends first.
- The label is a 2D canvas composited after the motion-blur accumulation, its characters picked from the frame time (never blurred).
- QA: stills at 20 beats plus five frames around impact, fill end, drain, lift-off and the seam (`rounds/check.sh`, or `render.mjs --beats`); test a long name, a medium name and a one-letter name.

## Adjustable knobs
- name and label (URL parameters)
- accent: the kicker, rim and dot colour (one colour only)
- pace: the hold length (2.4 s default) by moving the drain
- aspect: 1:1 default; 9:16 by moving the camera up and the label under the word (re-check the drop at frame 0)
- cyc tone: off-white default; a mid-grey cyc for dark feeds
- Anything outside these knobs changes the style: say so and suggest the closer catalog style instead.

## Pitfalls (from the lab)
- Letters that stand on the floor mirror the floor: every flat face turns white. Reflected rays must see only a short stage (z < 0.9), then the panel.
- "Make it read like chrome" is an environment, not a material: the dark sky, the horizon strip at the faces' reflected elevation, the lighter ground.
- A long name at a safe margin makes small letters (13 characters ≈ 50 px x-height at 1080). Don't push past 80% of the width to compensate; inset the bevel so it doesn't fatten the glyphs and cut the outline gap instead.
- The SDF domain margin must grow with the glyph size, or floor AO and shadows draw the domain's rectangle around big glyphs (the "x" test).
- A glint strip narrower than the faces' band of reflected elevation is invisible on small type: on 50 px letters it has to be about 2° wide.
- Matching the floor's lit value to the cyc removes the horizon line; any mismatch shows as a band at mid-frame.
- Sparse SFX mixes come out quiet after limiting: master by re-measuring after the limiter.
- No mascot badge next to the name (02 v2's pixel badge read as a comb at this size).
- Names with descenders (g, j, p, q, y) sit on their descenders, so the rest of the word floats a little; check the stills.
- Build the GIF from the grain-free video and rewrite its delays to 4,4,4,4,4,5 cs so 24 fps stays exactly 6.00 s.

## Directed prompt (lab, English: GOAL / OUTPUT / … / QA, swap the BRAND block)

```
[BRAND]
accent: #E63B2E            (the kicker, rim and dot; one colour only)
cyc: #F5F3EE               (floor and backdrop)
ink: #111111               (label)
label font: Space Mono 400, caps, 0.12em, 28 px at 1080
name font: helvetiker_bold (or a typeface JSON of your display face)
[/BRAND]

תשתמש בסקיל motion-studio בסגנון M-43 (Liquid Chrome Title) מהקטלוג, עם תבנית three (raymarch).
GOAL: a viewer sees one chrome drop fall, splash and stand up as the name [YOUR NAME], reads it with its label "[YOUR LABEL]", and the loop starts again before they scroll.
OUTPUT: one HTML file, three.js 0.160.0 via jsdelivr importmap, 1080x1080, ?hq=1 renders 2160, ?s=12 motion-blur subframes, ?name= and ?label= as URL parameters.
TIME: 6 s seamless loop, 60 fps; the seam is the drop's apex (zero speed).
LOOK: liquid chrome (F0 0.92, 3 bounces) on the BRAND cyc; an environment with a dark sky, a 0.5° bright horizon strip at -6°, a lighter ground, softboxes, black flags and an accent kicker on the right; satin floor, soft overhead shadow, reflection fading over 0.25 units; reflected rays see only a short stage.
MOTION: hang and fall (y = apex - A (t/0.85)^2.6), impact at 0.85 s, puddle spreads to the word, the name fills from the impact point outward with a rippled meniscus (1.05-2.0 s), hold with the accent dot and the label typed on (2.05-4.45 s), one 2° glint pass (2.9-3.6 s), drain ends first, recoil into a column, leap back to the apex.
CAMERA: locked, 30° lens, a pedestal that follows the drop; nothing moves while text is readable.
SIZE: the name spans at most 78% of the width, capped for short names; size the name, never the camera.
SOUND: fall air, drop impact, liquid swell, quiet ting, drain, lift-off bloop; silent seam; -14 LUFS.
BAN: purple/blue gradients, glow orbs, lens flares, decorative particles, a mascot badge, text moving while read, em dashes, exclamation marks.
QA: stills at every beat, five frames around impact, fill end, drain, lift-off and the seam; a long, a medium and a one-letter name.
```

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-43 (Liquid Chrome Title / כותרת כרום נוזלי) מהקטלוג, עם התבנית three ועם assets/styles/builds/M-43/index.html כנקודת התחלה.

=== BRAND (להחליף) ===
שם: [שם הסקיל / הדרופ / המוצר: אותיות לטיניות קטנות, ספרות ומקף, עד 20 תווים] (?name=)
תווית: [NEW IN THE CLUB] (?label=, עד 32 תווים)
צבע מבטא: [#E63B2E] (הקיקר, הרים והנקודה; צבע אחד בלבד)
רקע: [#F5F3EE] · דיו: [#111111] · תווית ב-Space Mono 400, אותיות גדולות, 28px
=== END BRAND ===

פורמט: 1:1, 1080x1080 (רינדור 2160 עם 12 תת-פריימים), 6 שניות לופ חלק, 60fps; התפר הוא שיא הקפיצה של הטיפה (מהירות אפס).
לוק: כרום נוזלי (F0 0.92, שלוש החזרות) על הרקע של המותג; סביבה מעוצבת: שמיים כהים, פס אופק בהיר ודק ב-‎-6°, קרקע בהירה יותר, סופטבוקסים, דגלים שחורים וקיקר בצבע המבטא מימין. רצפה סאטן, צל עליון רך, השתקפות שדועכת על 0.25 יחידות; קרניים משתקפות רואות רק במה קצרה.
תנועה: טיפה אחת תלויה ונופלת (y = apex − A(t/0.85)^2.6), פגיעה ב-0.85 שניות, שלולית שמתפשטת לרוחב המילה, השם מתמלא מנקודת הפגיעה החוצה עם מניסקוס מרוצד (1.05–2.0), החזקה עם נקודת המבטא והתווית שמוקלדת (2.05–4.45), מעבר ברק אחד ברוחב 2° (2.9–3.6), ניקוז מהקצוות, רתיעה לעמוד וקפיצה חזרה לשיא.
מצלמה: נעולה, עדשה 30°, פדסטל שעוקב אחרי הטיפה; שום דבר לא זז בזמן שאפשר לקרוא.
גודל: השם תופס עד 78% מהרוחב; משנים את גודל השם, אף פעם לא את המצלמה.
עברית: שם בעברית דורש typeface JSON מ-Suez One / Secular One (facetype.js), מילוי מימין לשמאל; התווית ב-Rubik או Heebo, מיושרת לקצה הימני של המילה, בלי Assistant.
סאונד: אוויר בנפילה, פגיעת טיפה, סוול נוזלי, טינג שקט, ניקוז, בלופ המראה; תפר שקט; כל מכה פריים אחד אחרי התמונה; מאסטר אחד ל-‎-14 LUFS ואז AAC בלי loudnorm.
אסור: גרדיאנטים סגולים/כחולים, כדורי זוהר, לנס פלייר, חלקיקים, תג קמע ליד השם, טקסט שזז בזמן קריאה, מקפים ארוכים, סימני קריאה.
QA: סטילס בכל ביט, חמישה פריימים סביב הפגיעה, סוף המילוי, הניקוז, ההמראה והתפר; שם ארוך, בינוני ושם של אות אחת.
מסירה: final.mp4, final-web.mp4, final.gif ל-X (24fps, טריק 40/50ms, עד 350 פריימים, 1080 גובה לכל היותר).
```

## Sample
- Reference sample: `assets/styles/samples/M-43.mp4` (+ `M-43.jpg`). Build: `assets/styles/builds/M-43/` (`index.html` with `?name=` / `?label=`, `audio/score.html` + `render-audio.mjs`, `rounds/check.sh` beat sheet, `rounds/finish.sh` whole delivery, `rounds/gifdelay.py`). Lab record: `D:/motion 2.0/lab/prod/E-skill-drop-sting/` (`final.gif`, `out/names-sheet.jpg` for three names), lineage `lab/02-liquid-chrome`.
