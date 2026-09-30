# M-09 · Pen & Wash Sketch · סקיצה בעט וצבע

**Category:** Animation · **Mode:** code only · + AI images · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0–0.5 · **Time:** 20–30 min

**Use it for (members):** event or workshop promo, local business promo, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: places, events, real-estate, city stories, 'where colour follows the action'.

## Look
- Palette: #F5F1E8 sketchbook paper; #2A2622 fountain-pen ink; light washes that appear only where the story is.
- Texture & drawing: loose confident pen lines with overshoots, hatching for shade, colour washes that don't fill to the line.
- Type: Latin **Caveat** · Hebrew **Suez One (titles) + Heebo 400 (labels; the lightest weight that holds over the plate)**. (Look: a sketchy handwritten label font.)

## Hebrew type & RTL
- Hebrew: **Suez One (titles) + Heebo 400 (labels; the lightest weight that holds over the plate)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: calm; colour spreads with an ease-out.
- Frame rate: pen lines draw on at 30 fps, figures step at 12.
- Camera: slow drift across the sketch.
- Signature transitions: colour follows a moving object into the next area of the page.

## Structure (20–30 s)
1. 0–3 s: an uncoloured sketch
2. an object moves and colour follows it
3. the whole scene fills with colour at the peak
4. the sketchbook closes

## 8–10 s catalog cut
- 0–2 s pen sketch of the place · 2–7 s colour follows the action · 7–10 s the event/venue details in pen + wash (held ≥1.5 s).

## Sound
- Voice: friendly narrator or none.
- Music: light jazz or acoustic.
- SFX: pen scratch, wind, place ambience.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; line art as paths; washes as masked soft fills revealed along a trail.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- colouring everything at once.
- mechanical, perfect lines.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-09 (Pen & Wash Sketch) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #F5F1E8 sketchbook paper, #2A2622 fountain-pen ink, light washes that appear only where the story is. loose confident pen lines with overshoots, hatching for shade, colour washes that don't fill to the line. פונטים: Latin Caveat, עברית Suez One (titles) + Heebo 400 (labels; the lightest weight that holds over the plate).
תנועה: calm; colour spreads with an ease-out. מצלמה: slow drift across the sketch. מעברים: colour follows a moving object into the next area of the page.
מבנה: 1) 0–3 s: an uncoloured sketch 2) an object moves and colour follows it 3) the whole scene fills with colour at the peak 4) the sketchbook closes
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / local business promo / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (titles) + Heebo 400 (labels; the lightest weight that holds over the plate)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — friendly narrator or none; מוזיקה — light jazz or acoustic; אפקטים — pen scratch, wind, place ambience; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-09.mp4` (if present) — match its look before adding your own ideas.
