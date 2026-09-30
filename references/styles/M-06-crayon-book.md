# M-06 · Crayon Picture Book · ספר ילדים בצבעי שעווה

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `paper-storybook` · **Cost:** $0 · **Time:** 20–30 min

**Use it for (members):** lesson or explainer hook, local business promo, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: bedtime-story tone, kids, warm brand stories.

## Look
- Palette: #F4EFE3 drawing paper; a box of 10–12 crayons; outlines in dark indigo, never black.
- Texture & drawing: wax that catches only the paper tooth; zig-zag hatching that overshoots the outline; every line boils because each frame is a fresh drawing.
- Type: Latin **Gochi Hand** · Hebrew **Suez One (title) + Rubik 500 (rounded, child-friendly)**. (Look: a child-like handwritten font.)

## Hebrew type & RTL
- Hebrew: **Suez One (title) + Rubik 500 (rounded, child-friendly)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: soft and bouncy.
- Frame rate: 12 fps boil for everything drawn.
- Camera: gentle pans across the page.
- Signature transitions: the page is re-drawn: new strokes appear over the old scene.

## Structure (20–30 s)
1. 0–3 s: a line starts drawing a character
2. a small problem
3. a warm solution
4. a hand-lettered ending

## 8–10 s catalog cut
- 0–2 s a line draws the hero · 2–6 s small problem → warm fix · 6–10 s the offer/lesson hand-lettered + CTA (held ≥1.5 s).

## Sound
- Voice: soft narrator.
- Music: toy piano, xylophone, ukulele.
- SFX: crayon scribble, page turn, small giggles/boings.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- base on paper-storybook for stage/boil helpers or blank.
- draw wax by testing a per-pixel paper-tooth height against pressure.
- Start: `node scripts/new-film.mjs paper-storybook ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- clean vector fills with a 'crayon texture' on top.
- black outlines.
- too much detail for a child's hand.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-06 (Crayon Picture Book) מהקטלוג, עם התבנית paper-storybook.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #F4EFE3 drawing paper, a box of 10–12 crayons; outlines in dark indigo, never black. wax that catches only the paper tooth; zig-zag hatching that overshoots the outline; every line boils because each frame is a fresh drawing. פונטים: Latin Gochi Hand, עברית Suez One (title) + Rubik 500 (rounded, child-friendly).
תנועה: soft and bouncy. מצלמה: gentle pans across the page. מעברים: the page is re-drawn: new strokes appear over the old scene.
מבנה: 1) 0–3 s: a line starts drawing a character 2) a small problem 3) a warm solution 4) a hand-lettered ending
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / local business promo / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title) + Rubik 500 (rounded, child-friendly)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — soft narrator; מוזיקה — toy piano, xylophone, ukulele; אפקטים — crayon scribble, page turn, small giggles/boings; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-06.mp4` (if present) — match its look before adding your own ideas.
