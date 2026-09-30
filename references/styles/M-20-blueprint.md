# M-20 · Blueprint · שרטוט כחול

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–35 min

**Use it for (members):** product or feature reveal, lesson or explainer hook, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: how-it's-built explainers, product/engineering reveals, inventions.

## Look
- Palette: Prussian blue sheet #18336B → #2A58A6 (uneven); pale line #E7F0F9.
- Texture & drawing: centre lines, hidden-line dashes, hatching, dimension lines, numbered balloons, a title block; line weights by importance.
- Type: Latin **IBM Plex Mono** · Hebrew **Secular One + Heebo 300 (readout numbers in Heebo 700)**. (Look: a technical mono/condensed for notes.)

## Hebrew type & RTL
- Hebrew: **Secular One + Heebo 300 (readout numbers in Heebo 700)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: draw-on along paths; exploded views ease apart.
- Frame rate: smooth.
- Camera: moves over one sheet; zoom into details.
- Signature transitions: the camera slides to another drawing on the same sheet.

## Structure (20–30 s)
1. 0–3 s: a line draws the outline
2. the parts explode apart with labels
3. a note carries a joke/insight
4. one drawing symbol becomes 'real' at the end

## 8–10 s catalog cut
- 0–2 s grid + construction lines · 2–7 s the product draws itself with dimensions · 7–10 s the spec callout + launch date (held ≥1.5 s).

## Sound
- Voice: dry engineer narrator.
- Music: light mechanical rhythm.
- SFX: pencil, compass, stamp, paper.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; line widths scale sub-linearly with zoom so close-ups don't get fat lines.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- colour fills.
- lines that scale with zoom (they turn into sausages).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-20 (Blueprint) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: Prussian blue sheet #18336B → #2A58A6 (uneven), pale line #E7F0F9. centre lines, hidden-line dashes, hatching, dimension lines, numbered balloons, a title block; line weights by importance. פונטים: Latin IBM Plex Mono, עברית Secular One + Heebo 300 (readout numbers in Heebo 700).
תנועה: draw-on along paths; exploded views ease apart. מצלמה: moves over one sheet; zoom into details. מעברים: the camera slides to another drawing on the same sheet.
מבנה: 1) 0–3 s: a line draws the outline 2) the parts explode apart with labels 3) a note carries a joke/insight 4) one drawing symbol becomes 'real' at the end
הנושא: [הנושא שלכם] — שימוש: [product or feature reveal / lesson or explainer hook / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One + Heebo 300 (readout numbers in Heebo 700)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — dry engineer narrator; מוזיקה — light mechanical rhythm; אפקטים — pencil, compass, stamp, paper; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-20.mp4` (if present) — match its look before adding your own ideas.
