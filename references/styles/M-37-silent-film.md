# M-37 · 1920s Silent Film · סרט אילם

**Category:** Cinematic eras · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** local business promo, community call / join us, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: comedy, 'before and after', nostalgic brand stories.

## Look
- Palette: silver/sepia greys; black intertitle cards.
- Texture & drawing: ink-and-wash drawing printed on flickering film: gate weave, scratches, dust, burn at the edges; 4:3 gate between curtains.
- Type: Latin **Limelight** · Hebrew **Suez One (intertitles) + Alef 400**. (Look: an ornamental intertitle serif with deco borders.)

## Hebrew type & RTL
- Hebrew: **Suez One (intertitles) + Alef 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: deadpan faces, the body acts; double-takes in two frames.
- Frame rate: action sampled at 16–18 fps, film damage changes every frame.
- Camera: locked-off wides, occasional iris.
- Signature transitions: iris, intertitle card.

## Structure (20–30 s)
1. 0–3 s: curtains part, an intertitle
2. an ordinary goal
3. a chain-reaction gag
4. the sweet ending + 'THE END' card

## 8–10 s catalog cut
- 0–2 s iris-in · 2–7 s the gag in pantomime + one intertitle · 7–10 s intertitle with the offer (held ≥1.5 s).

## Sound
- Voice: none — intertitles only.
- Music: a silent-cinema upright piano.
- SFX: projector whirr (subtle).
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; grey-value drawing + a film post pass (flicker, weave, scratches) computed per frame from a seed.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- dialogue in the voice (use intertitles).
- clean, stable frames.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-37 (1920s Silent Film) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: silver/sepia greys, black intertitle cards. ink-and-wash drawing printed on flickering film: gate weave, scratches, dust, burn at the edges; 4:3 gate between curtains. פונטים: Latin Limelight, עברית Suez One (intertitles) + Alef 400.
תנועה: deadpan faces, the body acts; double-takes in two frames. מצלמה: locked-off wides, occasional iris. מעברים: iris, intertitle card.
מבנה: 1) 0–3 s: curtains part, an intertitle 2) an ordinary goal 3) a chain-reaction gag 4) the sweet ending + 'THE END' card
הנושא: [הנושא שלכם] — שימוש: [local business promo / community call / join us / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (intertitles) + Alef 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none — intertitles only; מוזיקה — a silent-cinema upright piano; אפקטים — projector whirr (subtle); מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-37.mp4` (if present) — match its look before adding your own ideas.
