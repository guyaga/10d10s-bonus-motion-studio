# M-32 · Living Screencast · מסך חי

**Category:** Info & data · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 25–40 min

**Use it for (members):** lesson or explainer hook, product or feature reveal, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: tool tutorials, product walkthroughs, 'how I did it' demos.

## Look
- Palette: the product's own UI colours; a pixel mascot as the only contrast.
- Texture & drawing: the UI redrawn in HTML/CSS (sharp at any zoom) + a big-pixel mascot that acts out what the software does.
- Type: Latin **Inter** · Hebrew **Secular One (UI titles) + Heebo 400**. (Look: the UI's font.)

## Hebrew type & RTL
- Hebrew: **Secular One (UI titles) + Heebo 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: cursor moves with human easing; the mascot jumps with anticipation and squash.
- Frame rate: UI smooth; mascot on steps.
- Camera: zooms into the part that matters, follows the cursor.
- Signature transitions: one-take camera across windows.

## Structure (20–30 s)
1. 0–3 s: an empty screen, the mascot appears
2. step 1–3 acted out in the UI
3. the result appears
4. zoom out to the whole screen

## 8–10 s catalog cut
- 0–1.5 s the screen + the goal · 1.5–8 s cursor-led steps with zoom-ins · 8–10 s the result + 'try it' CTA (held ≥1.5 s).

## Sound
- Voice: friendly guide.
- Music: light.
- SFX: clicks, typing, mascot boings.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; DOM UI + a sprite; drive both from one timeline.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- a real screen recording blown up (blurry text).
- a disembodied hand.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-32 (Living Screencast) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: the product's own UI colours, a pixel mascot as the only contrast. the UI redrawn in HTML/CSS (sharp at any zoom) + a big-pixel mascot that acts out what the software does. פונטים: Latin Inter, עברית Secular One (UI titles) + Heebo 400.
תנועה: cursor moves with human easing; the mascot jumps with anticipation and squash. מצלמה: zooms into the part that matters, follows the cursor. מעברים: one-take camera across windows.
מבנה: 1) 0–3 s: an empty screen, the mascot appears 2) step 1–3 acted out in the UI 3) the result appears 4) zoom out to the whole screen
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / product or feature reveal / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (UI titles) + Heebo 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — friendly guide; מוזיקה — light; אפקטים — clicks, typing, mascot boings; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-32.mp4` (if present) — match its look before adding your own ideas.
