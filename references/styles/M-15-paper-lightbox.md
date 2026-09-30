# M-15 · Paper Lightbox · קופסת נייר מוארת

**Category:** Materials & 3D in code · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** event or workshop promo, community call / join us, milestone or growth update — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: night scenes, memories, gifts, premium greetings.

## Look
- Palette: a value ladder: back layers light and blue, front layer almost black; warm light windows and moon.
- Texture & drawing: parallel cut-paper layers in a shallow box, light glowing through paper pulp, soft shadows between layers.
- Type: Latin **Cormorant Garamond** · Hebrew **Suez One (title) + Heebo 300 tracked (details)**. (Look: an elegant serif.)

## Hebrew type & RTL
- Hebrew: **Suez One (title) + Heebo 300 tracked (details)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: very slow parallax drifts.
- Frame rate: smooth.
- Camera: tiny dolly inside the box for depth.
- Signature transitions: the light switches to another layer set.

## Structure (20–30 s)
1. 0–3 s: the box lights up
2. a small story across layers
3. the peak: a window/lantern blooms
4. the light fades

## 8–10 s catalog cut
- 0–2 s layers light up back to front · 2–7 s the scene breathes · 7–10 s the greeting/date on the front layer (held ≥1.5 s).

## Sound
- Voice: soft, few lines.
- Music: music box / felt piano.
- SFX: room tone, a click of the light.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank (2.5D canvas layers) or three.js planes with soft shadows.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- too many layers with the same value.
- no light falloff.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-15 (Paper Lightbox) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: a value ladder: back layers light and blue, front layer almost black, warm light windows and moon. parallel cut-paper layers in a shallow box, light glowing through paper pulp, soft shadows between layers. פונטים: Latin Cormorant Garamond, עברית Suez One (title) + Heebo 300 tracked (details).
תנועה: very slow parallax drifts. מצלמה: tiny dolly inside the box for depth. מעברים: the light switches to another layer set.
מבנה: 1) 0–3 s: the box lights up 2) a small story across layers 3) the peak: a window/lantern blooms 4) the light fades
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / community call / join us / milestone or growth update]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title) + Heebo 300 tracked (details)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — soft, few lines; מוזיקה — music box / felt piano; אפקטים — room tone, a click of the light; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-15.mp4` (if present) — match its look before adding your own ideas.
