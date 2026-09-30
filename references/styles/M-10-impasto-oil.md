# M-10 · Impasto Oil · ציור שמן עבה

**Category:** Animation · **Mode:** code only · + AI images · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0–0.5 · **Time:** 30–45 min

**Use it for (members):** product / course / service launch, milestone or growth update, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: art, luxury, emotional transformations (grey → colour).

## Look
- Palette: value-planned: 3+ values per scene; a greyed world that turns saturated at the peak.
- Texture & drawing: knife strokes with a ridge and lift, two colours dragged into each other, broken run-out streaks; the canvas never shows through.
- Type: Latin **Playfair Display** · Hebrew **Suez One (title) + Heebo 500 (offer lines, digits and ₪)**. (Look: a classic serif.)

## Hebrew type & RTL
- Hebrew: **Suez One (title) + Heebo 500 (offer lines, digits and ₪)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: slow; strokes re-lay each frame at 12 fps for life.
- Frame rate: strokes boil at 12 fps, camera smooth.
- Camera: slow push into the painting.
- Signature transitions: strokes swirl and re-paint the next scene.

## Structure (20–30 s)
1. 0–3 s: a grey scene
2. one element of colour appears
3. colour spreads through the whole scene
4. the finished painting

## 8–10 s catalog cut
- 0–2 s a grey rainy world (the painting desaturated + cooled) · 2–6.5 s colour spreads stroke by stroke from the hero object · 6.5–8.05 s a palette-knife plate swirls on with the offer · 8.05–10 s hold (≥1.5 s).

## Numbers
- ~4,000 live knife strokes oriented along the image gradient, boiling on twos.
- ridge highlight alpha ≤ 0.5 (higher reads as scratched glass).
- the offer plate from ~200 overlapping soft strokes over a solid under-layer.

## Sound
- Voice: none or poetic lines.
- Music: waltz / strings.
- SFX: palette-knife scrape, rain, crowd.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- generate ONE impasto painting (codex-image or keyframes, 16:9); derive the grey world from the same image so both stay aligned.
- colour mask = knife-shaped rectangles laid by reveal time over a coarse fbm field (the edge is stroke-shaped, not a blob).
- live strokes: squared heel, run-out streaks, a faint ridge; slow camera push.
- sound: music.mjs --preset strings (3/4 waltz) + rain + palette-knife scrape (sfx: scrape).
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- strokes crossing shape edges (silhouettes melt).
- a design that doesn't read at thumbnail size.
- a few big strokes for the plate read as paper scraps.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-10 (Impasto Oil) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: value-planned: 3+ values per scene, a greyed world that turns saturated at the peak. knife strokes with a ridge and lift, two colours dragged into each other, broken run-out streaks; the canvas never shows through. פונטים: Latin Playfair Display, עברית Suez One (title) + Heebo 500 (offer lines, digits and ₪).
תנועה: slow; strokes re-lay each frame at 12 fps for life. מצלמה: slow push into the painting. מעברים: strokes swirl and re-paint the next scene.
מבנה: 1) 0–3 s: a grey scene 2) one element of colour appears 3) colour spreads through the whole scene 4) the finished painting
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / milestone or growth update / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title) + Heebo 500 (offer lines, digits and ₪)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none or poetic lines; מוזיקה — waltz / strings; אפקטים — palette-knife scrape, rain, crowd; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-10.mp4` (+ `M-10.jpg`) — match its look and its practical end layer before adding your own ideas.
