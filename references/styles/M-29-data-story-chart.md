# M-29 · Data Storytelling Chart · סיפור בנתונים

**Category:** Info & data · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–35 min

**Use it for (members):** milestone or growth update, lesson or explainer hook, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: trends, reports, 'what the numbers say' explainers.

## Look
- Palette: #F6F3EC paper; #2B2723 ink; a diverging or sequential ramp that fits the data.
- Texture & drawing: every mark is a real value; axes grow, points land with a ripple, handwritten notes pinned to values.
- Type: Latin **DM Serif Display + Space Mono** · Hebrew **Secular One (headline) + Heebo 400 (notes) + Heebo 500 (tick labels)**. (Look: a serif headline + a mono for ticks + a handwritten note font.)

## Hebrew type & RTL
- Hebrew: **Secular One (headline) + Heebo 400 (notes) + Heebo 500 (tick labels)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: chart operations: land, grow, rescale, morph.
- Frame rate: 30 fps.
- Camera: moves within the plot to the value being discussed.
- Signature transitions: one encoding morphs into another (dots → stripes → bars).

## Structure (20–30 s)
1. 0–3 s: the question as the chart title
2. points land in order
3. the rescale / the surprise
4. the note that answers the question

## 8–10 s catalog cut
- 0–1.5 s the question as the headline · 1.5–7 s the line draws, the key point annotated · 7–10 s the takeaway + source (held ≥1.5 s).

## Numbers
- reserve a notes zone below-left of the highlighted value.
- state the time-axis direction for RTL (right = latest if the page is Hebrew-first).

## Sound
- Voice: calm explainer.
- Music: light, piano.
- SFX: soft ticks per point.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; real data in a JSON; one world-to-screen function for every note and highlight.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- decorative charts with fake numbers (label illustrative data as such on screen).
- the wrong chart type for the data.
- labels colliding: reserve a notes zone away from the headline and pin notes below-left of their value, never over the title.
- an RTL time axis must be stated (early on the right) or keep time left-to-right.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-29 (Data Storytelling Chart) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #F6F3EC paper, #2B2723 ink, a diverging or sequential ramp that fits the data. every mark is a real value; axes grow, points land with a ripple, handwritten notes pinned to values. פונטים: Latin DM Serif Display + Space Mono, עברית Secular One (headline) + Heebo 400 (notes) + Heebo 500 (tick labels).
תנועה: chart operations: land, grow, rescale, morph. מצלמה: moves within the plot to the value being discussed. מעברים: one encoding morphs into another (dots → stripes → bars).
מבנה: 1) 0–3 s: the question as the chart title 2) points land in order 3) the rescale / the surprise 4) the note that answers the question
הנושא: [הנושא שלכם] — שימוש: [milestone or growth update / lesson or explainer hook / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (headline) + Heebo 400 (notes) + Heebo 500 (tick labels)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — calm explainer; מוזיקה — light, piano; אפקטים — soft ticks per point; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-29.mp4` (if present) — match its look before adding your own ideas.
