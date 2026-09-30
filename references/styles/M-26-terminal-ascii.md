# M-26 · Terminal / ASCII · טרמינל ASCII

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–35 min

**Use it for (members):** product / course / service launch, product or feature reveal, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: dev tools, AI/agent stories, hacker-mood reveals, 'the machine speaks'.

## Look
- Palette: amber phosphor #FFB000 (or green) on dark glass; one warm surprise colour.
- Texture & drawing: real glyphs on a character grid chosen by ink density, scanlines, curved glass, phosphor glow and trails.
- Type: Latin **VT323 (Latin only)** · Hebrew **Secular One (headline row) + Heebo 500 (typed rows, right-aligned RTL; Latin stays mono)**. (Look: one mono (e.g. VT323 / JetBrains Mono).)

## Hebrew type & RTL
- Hebrew: **Secular One (headline row) + Heebo 500 (typed rows, right-aligned RTL; Latin stays mono)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: typed at a human cadence, a blinking cursor for suspense.
- Frame rate: 30 fps; images refresh line by line.
- Camera: zoom into the grid (cells become sub-grids).
- Signature transitions: the screen clears line by line.

## Structure (20–30 s)
1. 0–3 s: a cursor blinks
2. typed dialogue with the machine
3. an ASCII picture draws itself
4. one warm reply

## 8–10 s catalog cut
- 0–1 s prompt + cursor · 1–3 s the command types, checks print, a progress bar fills · 3–4.5 s a double-size Hebrew reply · 4.5–5.8 s 3-2-1 in ASCII · 5.8–8.5 s the logo + tagline + a CTA button (every line done ≥1.5 s before the end).

## Numbers
- one glyph per cell on a fixed grid.
- Hebrew replies at 2× cell size, held ≥1.2 s.
- the countdown ~0.45 s per digit.

## Sound
- Voice: none (typed) or a soft synthetic voice.
- Music: drone, hum.
- SFX: key clicks, CRT hum, beep.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; a character grid drawn per cell, typed at a human pace with one pause at a [y/N] prompt.
- Hebrew: Heebo 500, one glyph per cell, typed right to left and right-aligned (don't rely on canvas bidi).
- big numbers and the logo from characters picked by ink coverage, not an image filter.
- decorative ASCII must mean something (a progress bar reads, scattered glyphs read as garbage).
- reverse-video cells: draw all rects first, then the knockout text (cell-by-cell rects cover the previous letter).
- CRT post pass: curved glass, scanlines, glow.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- an image with an 'ASCII filter' (glyphs must be real text on a grid).
- real agency/brand names.
- an 8 s cut that is still typing on the last frames.
- small dim Hebrew in the grid.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-26 (Terminal / ASCII) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: amber phosphor #FFB000 (or green) on dark glass, one warm surprise colour. real glyphs on a character grid chosen by ink density, scanlines, curved glass, phosphor glow and trails. פונטים: Latin VT323 (Latin only), עברית Secular One (headline row) + Heebo 500 (typed rows, right-aligned RTL; Latin stays mono).
תנועה: typed at a human cadence, a blinking cursor for suspense. מצלמה: zoom into the grid (cells become sub-grids). מעברים: the screen clears line by line.
מבנה: 1) 0–3 s: a cursor blinks 2) typed dialogue with the machine 3) an ASCII picture draws itself 4) one warm reply
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / product or feature reveal / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (headline row) + Heebo 500 (typed rows, right-aligned RTL; Latin stays mono)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none (typed) or a soft synthetic voice; מוזיקה — drone, hum; אפקטים — key clicks, CRT hum, beep; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-26.mp4` (+ `M-26.jpg`) — match its look and its practical end layer before adding your own ideas.
