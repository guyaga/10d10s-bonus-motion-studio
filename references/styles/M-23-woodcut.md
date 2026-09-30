# M-23 · Woodcut Print · חיתוך עץ

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** milestone or growth update, product / course / service launch, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: heritage, craft, tradition, serious stories.

## Look
- Palette: black ink on warm paper; optional one red second block.
- Texture & drawing: carved gouge marks, directional line hatching following the form, rough block edges, uneven ink.
- Type: Latin **Alfa Slab One** · Hebrew **Suez One (title) + Rubik 500 (offer lines, digits and ₪)**. (Look: a heavy slab or blackletter-inspired display.)

## Hebrew type & RTL
- Hebrew: **Suez One (title) + Rubik 500 (offer lines, digits and ₪)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: deliberate; carving reveals the image.
- Frame rate: 12 fps stepping for figures.
- Camera: slow.
- Signature transitions: a new block is pressed onto the paper.

## Structure (20–30 s)
1. 0–3 s: a gouge carves the first line
2. the story in carved panels
3. a second colour block at the peak
4. the final print

## 8–10 s catalog cut
- 0–2 s the block is carved · 2–7 s the print pulls the scene · 7–10 s the heritage line + offer (held ≥1.5 s).

## Sound
- Voice: grave narrator.
- Music: low strings, percussion.
- SFX: gouge carving, press thump.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; hatch fills as clipped line fields following angles per region, with wood-grain streaks and ~5k pinholes at 1080p (16k reads as snow over the type).
- **One drawing, three uses (luma-key plate):** draw the key block with paper-coloured carving, then key it to alpha (`ink alpha = f(luminance)`). That one canvas gives the print (multiplied onto paper), the carved block view (`source-in` recolour over wood) and a clean base for off-register colour plates.
- **The print pull (the signature beat):** carve a **mirrored** block (a ragged front edge, the gouge stepping at 12 fps) → drop a sheet onto it → peel the sheet right→left with a curl highlight and a shadow gradient, revealing the un-mirrored print. A second block's press: its shadow approaches over 0.35 s, then the thump, a short shake, a 0.18 s ink-squeeze flash and a small scale settle.
- **What moves:** in a still print only the gouge, flames, smoke and the pull animate (12 fps). Don't try to animate the whole print.
- **Prices in the slab:** measure the price run first (`SM.runsRTL(..., {measure:true})` with `SM.price`) and place the divider and the offer from its width; shrink the type before the slab grows. ₪ in Rubik/Heebo, never Suez One.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- smooth vector look.
- hatching that ignores form direction.
- a knocked-out price guessed rather than measured (it overlapped the offer text).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-23 (Woodcut Print) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: black ink on warm paper, optional one red second block. carved gouge marks, directional line hatching following the form, rough block edges, uneven ink. פונטים: Latin Alfa Slab One, עברית Suez One (title) + Rubik 500 (offer lines, digits and ₪).
תנועה: deliberate; carving reveals the image. מצלמה: slow. מעברים: a new block is pressed onto the paper.
מבנה: 1) 0–3 s: a gouge carves the first line 2) the story in carved panels 3) a second colour block at the peak 4) the final print
הנושא: [הנושא שלכם] — שימוש: [milestone or growth update / product / course / service launch / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title) + Rubik 500 (offer lines, digits and ₪)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — grave narrator; מוזיקה — low strings, percussion; אפקטים — gouge carving, press thump; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-23.mp4` (if present) — match its look before adding your own ideas.
