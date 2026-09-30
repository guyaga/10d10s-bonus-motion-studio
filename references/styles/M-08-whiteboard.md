# M-08 · Whiteboard Explainer · לוח מחיק

**Category:** Animation · **Mode:** code only · **Difficulty:** ●○○ · **Template:** `blank` · **Cost:** $0 · **Time:** 15–25 min

**Use it for (members):** lesson or explainer hook, product or feature reveal, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: how-it-works explainers, courses, sales explanations.

## Look
- Palette: #FAFAF7 board; #1B1B1B marker; one or two marker accents (#D23A2A red, #1F6FD1 blue).
- Texture & drawing: marker strokes that write on along their path, slight streaks, a faint ghost of erased drawings.
- Type: Latin **Caveat** · Hebrew **Secular One with a same-colour outline stroke (marker look) + Rubik 400**. (Look: a marker handwriting face for Latin (Caveat / Permanent Marker); Hebrew in Secular One with a same-colour outline stroke so it reads as marker, notes in Rubik 400.)

## Hebrew type & RTL
- Hebrew: **Secular One with a same-colour outline stroke (marker look) + Rubik 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: write-on at a steady hand speed; quick erases.
- Frame rate: 30 fps write-on.
- Camera: slides along the board to the next area; zooms into a detail.
- Signature transitions: erase wipe, or the camera slides to a clean area.

## Structure (20–30 s)
1. 0–3 s: the question written big
2. a diagram drawn step by step, synced to the voice
3. the key number circled
4. the takeaway underlined twice

## 8–10 s catalog cut
- 0.3–1.8 s the question written big + underlined · 1.8–7 s three icons drawn right-to-left, joined by arrows, each labelled · 7–8.4 s the answer circled in red + 'השיעור המלא בלינק' underlined twice · 8.4–10 s hold (≥1.5 s).

## Numbers
- the diagram fills 50–70 % of the frame width.
- keep 80 px from every edge; assert it at build time (log an error on overflow).
- icons ≥ 140 px tall at 1080p; marker lines 7–9 px with round caps.
- 3 marker colours max: black, blue, red (red only for the answer).

## Sound
- Voice: clear teacher voice, sentence per diagram.
- Music: light, low, optional.
- SFX: marker squeak, cap click, erase swipe.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; icons and arrows as polylines drawn with SM.writeOn (wobble 1–1.5 px); labels with SM.revealRTL({stroke}) in Secular One (stroke ≈3.4 % of the size); notes in Rubik 400.
- arrows and reading order run right-to-left for Hebrew.
- a code-drawn marker sprite follows the tip; cap click at the start, squeak at the end of long strokes (sfx: marker, cap_click).
- music: music.mjs --preset acoustic kept low.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- type: display font and size
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- writing faster than the voice.
- full paragraphs on the board.
- no hierarchy — circle and underline the one thing.
- a camera slide that carries the drawing away and leaves half the board empty (keep the diagram at 50–70 % of the frame width, scale icons up).
- labels written up to the frame edge — keep 80 px clear.
- about 0.5 s of an almost empty board after the question: start the first icon sooner.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-08 (Whiteboard Explainer) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #FAFAF7 board, #1B1B1B marker, one or two marker accents (#D23A2A red, #1F6FD1 blue). marker strokes that write on along their path, slight streaks, a faint ghost of erased drawings. פונטים: Latin Caveat, עברית Secular One with a same-colour outline stroke (marker look) + Rubik 400.
תנועה: write-on at a steady hand speed; quick erases. מצלמה: slides along the board to the next area; zooms into a detail. מעברים: erase wipe, or the camera slides to a clean area.
מבנה: 1) 0–3 s: the question written big 2) a diagram drawn step by step, synced to the voice 3) the key number circled 4) the takeaway underlined twice
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / product or feature reveal / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One with a same-colour outline stroke (marker look) + Rubik 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — clear teacher voice, sentence per diagram; מוזיקה — light, low, optional; אפקטים — marker squeak, cap click, erase swipe; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-08.mp4` (+ `M-08.jpg`) — match its look and its practical end layer before adding your own ideas.
