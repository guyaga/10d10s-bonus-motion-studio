# M-14 · Shadow Puppet Theatre · תיאטרון צלליות

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** lesson or explainer hook, milestone or growth update, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: legends, origin stories, dramatic storytelling.

## Look
- Palette: warm lamp light through translucent dyed hide: vermilion, ochre, jade, indigo; a cloth screen.
- Texture & drawing: puppets glow by transmitted light, carved holes let the lamp through, the screen flickers with the lamp, jointed limbs swing on rivets.
- Type: Latin **Cinzel** · Hebrew **Suez One + Alef 400**. (Look: a classic serif or brush title.)

## Hebrew type & RTL
- Hebrew: **Suez One + Alef 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: puppets tremble slightly in the hand; limbs swing with lag.
- Frame rate: smooth, with a lamp flicker at ~7 Hz.
- Camera: fixed stage; occasional push toward the screen.
- Signature transitions: the lamp dims and relights on a new scene.

## Structure (20–30 s)
1. 0–3 s: the lamp lights the screen
2. profile acting: two figures, a conflict
3. the climax with extra lamps (overexposed glow)
4. the lamp dims

## 8–10 s catalog cut
- 0–2 s the lamp lights the screen · 2–7 s the legend in silhouettes · 7–10 s the moral + CTA on the screen (held ≥1.5 s).

## Sound
- Voice: storyteller narrator.
- Music: gongs, drums, a bowed string.
- SFX: gong hits, rods clacking, cloth.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; multiply puppet pieces onto a white transmission canvas, then light by lamp lobes and tone-map.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- front-lit opaque figures (that's paper-cut, not shadow puppet).
- no flicker = no life.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-14 (Shadow Puppet Theatre) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: warm lamp light through translucent dyed hide: vermilion, ochre, jade, indigo, a cloth screen. puppets glow by transmitted light, carved holes let the lamp through, the screen flickers with the lamp, jointed limbs swing on rivets. פונטים: Latin Cinzel, עברית Suez One + Alef 400.
תנועה: puppets tremble slightly in the hand; limbs swing with lag. מצלמה: fixed stage; occasional push toward the screen. מעברים: the lamp dims and relights on a new scene.
מבנה: 1) 0–3 s: the lamp lights the screen 2) profile acting: two figures, a conflict 3) the climax with extra lamps (overexposed glow) 4) the lamp dims
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / milestone or growth update / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One + Alef 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — storyteller narrator; מוזיקה — gongs, drums, a bowed string; אפקטים — gong hits, rods clacking, cloth; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-14.mp4` (if present) — match its look before adding your own ideas.
