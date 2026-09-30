# M-17 · Swiss Kinetic Type · טיפוגרפיה שוויצרית

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●○○ · **Template:** `blank` · **Cost:** $0 · **Time:** 10–20 min

**Use it for (members):** event or workshop promo, product / course / service launch, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: announcements, event promos, quotes, B2B launches.

## Look
- Palette: white or off-white; black; one signal colour (red #E63B2E or brand).
- Texture & drawing: a strict modular grid, flush-left rag, big numerals, rules and circles as the only graphics.
- Type: Latin **Inter 800/400** · Hebrew **Secular One + Heebo 300 (Hebrew leads, aligned to the right grid edge)**. (Look: a neo-grotesk (Inter / Archivo for Latin, Secular One for Hebrew), 2 weights.)

## Hebrew type & RTL
- Hebrew: **Secular One + Heebo 300 (Hebrew leads, aligned to the right grid edge)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: precise cubic/expo; things snap to grid lines.
- Frame rate: 30 fps.
- Camera: none — the grid is the camera.
- Signature transitions: type blocks slide on grid rows; a colour field wipes across.

## Structure (20–30 s)
1. 0–2 s: one huge word
2. 3–5 facts, one per grid state
3. the rule-break moment (one element off-grid)
4. the date/CTA block

## 8–10 s catalog cut
- 0–1.5 s the headline word · 1.5–5.5 s three facts × ~1.3 s, one per grid state · 5.5–6.9 s the rule-break element · 6.9–8.5 s CTA bar: action + link (held ≥1.5 s).

## Numbers
- 12 columns, 80 px margin, 24 px gutter at 1920 (≈4.2 % / 1.25 %).
- content band y 160–1008, header rule at y 124.
- Latin flush-left on column 1, Hebrew flush-right on column 12, matched ink heights.

## Sound
- Voice: none or a crisp announcer.
- Music: minimal electronic, clicks.
- SFX: clicks, ticks, soft thuds on snaps.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; every element snaps to the 12-column grid.
- place large type by its INK edge: measureText().actualBoundingBoxLeft/Right (side bearings are 50–80 px at 1100 px); size with the ink box.
- state changes are grid-bound: row-band wipes, column rises; content exits by sliding out of its row mask.
- row-mask reveals finish within 0.3 s and ≥0.8 s before the state ends.
- the off-grid element gets its own empty field: it may cross grid lines, never type.
- a covering wipe enters from the side away from the key line.
- the last beat is a CTA bar (e.g. REGISTER → LINK IN BIO / הרשמה בלינק), not just a date.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- type: display font and size
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- centred everything.
- more than 2 type weights.
- decoration that isn't grid-based.
- a frame caught mid-reveal reads as clipped type.
- the red rule-break circle over Hebrew reads as hidden text.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-17 (Swiss Kinetic Type) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: white or off-white, black, one signal colour (red #E63B2E or brand). a strict modular grid, flush-left rag, big numerals, rules and circles as the only graphics. פונטים: Latin Inter 800/400, עברית Secular One + Heebo 300 (Hebrew leads, aligned to the right grid edge).
תנועה: precise cubic/expo; things snap to grid lines. מצלמה: none — the grid is the camera. מעברים: type blocks slide on grid rows; a colour field wipes across.
מבנה: 1) 0–2 s: one huge word 2) 3–5 facts, one per grid state 3) the rule-break moment (one element off-grid) 4) the date/CTA block
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / product / course / service launch / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One + Heebo 300 (Hebrew leads, aligned to the right grid edge)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none or a crisp announcer; מוזיקה — minimal electronic, clicks; אפקטים — clicks, ticks, soft thuds on snaps; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-17.mp4` (+ `M-17.jpg`) — match its look and its practical end layer before adding your own ideas.
