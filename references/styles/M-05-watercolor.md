# M-05 · Watercolour Walk · צבעי מים

**Category:** Animation · **Mode:** code only · + AI images · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0–0.5 · **Time:** 25–40 min

**Use it for (members):** event or workshop promo, local business promo, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: travel, places, emotional journeys, one-take walks.

## Look
- Palette: #F7F2E7 cold-press paper; transparent washes: cobalt, sap green, burnt sienna, rose; darks by layering, never black.
- Texture & drawing: wet edges that pool darker, granulation in the paper tooth, soft blooms, white paper kept for highlights.
- Type: Latin **Caveat** · Hebrew **Suez One (title on a lifted paper patch) + Rubik 400 for details**. (Look: a light handwritten caption font.)

## Hebrew type & RTL
- Hebrew: **Suez One (title on a lifted paper patch) + Rubik 400 for details** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: flowing, continuous; nothing snaps.
- Frame rate: washes grow smoothly; figures step at 12 fps.
- Camera: one continuous walk or pan; the painting finishes itself ahead of the camera.
- Signature transitions: wet-into-wet bleed into the next place; the camera travels, never cuts.

## Structure (20–30 s)
1. 0–3 s: a first wash spreads across the page
2. the journey painted as the camera moves
3. one bloom of strong colour at the emotional peak
4. the finished painting

## 8–10 s catalog cut
- 0–1.5 s drop + first wash · 1.5–5 s the place paints itself as the camera walks · 5–7 s title lettered on a lifted paper patch · 7–9.5 s info tag on a saffron wash: day · time · 'register' (held ≥1.5 s).

## Numbers
- reveal field at image resolution, not screen.
- underwash blur ~6 px, kept pale.
- wet front ~0.07 s hard edge + thin dark tide line, darkening decays over ~0.4 s.
- per-pixel compositing ~0.2 s/frame at 1.5 MP.

## Sound
- Voice: gentle narrator or none.
- Music: acoustic guitar or piano with room tone.
- SFX: brush on wet paper, water drops, ambient place sounds.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- the AI watercolour IS the final pigment: generate it (codex-image or keyframes.mjs, 3:2) and reveal it in code.
- reveal-time field: per pixel t0 = distance from an origin + fbm(±0.5 s); layers in order underwash → sparse pencil (Sobel edges) → paint; the wet front multiplies the image by itself and dries back.
- the next place bleeds in through a soft water front ahead of the pigment; never a cut.
- text sits on a lifted paper patch (2–3 overlapping pale blobs with ochre tide lines), never a box or a drop shadow; the info tag is lettered onto a saffron wash whose edge pools darker while wet.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- opaque fills kill the look.
- too many colours per wash.
- outlines around everything.
- a blurred copy as the first wash reads as photographic soft focus.
- quantised hard-edged washes look like camouflage.
- a thin handwritten font straight on a busy painting is unreadable.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-05 (Watercolour Walk) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #F7F2E7 cold-press paper, transparent washes: cobalt, sap green, burnt sienna, rose; darks by layering, never black. wet edges that pool darker, granulation in the paper tooth, soft blooms, white paper kept for highlights. פונטים: Latin Caveat, עברית Suez One (title on a lifted paper patch) + Rubik 400 for details.
תנועה: flowing, continuous; nothing snaps. מצלמה: one continuous walk or pan; the painting finishes itself ahead of the camera. מעברים: wet-into-wet bleed into the next place; the camera travels, never cuts.
מבנה: 1) 0–3 s: a first wash spreads across the page 2) the journey painted as the camera moves 3) one bloom of strong colour at the emotional peak 4) the finished painting
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / local business promo / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title on a lifted paper patch) + Rubik 400 for details); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — gentle narrator or none; מוזיקה — acoustic guitar or piano with room tone; אפקטים — brush on wet paper, water drops, ambient place sounds; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-05.mp4` (+ `M-05.jpg`) — match its look and its practical end layer before adding your own ideas.
