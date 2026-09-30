# M-13 · Red Paper-cut · גזירת נייר אדומה

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 25–35 min

**Use it for (members):** event or workshop promo, community call / join us, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: holidays, festive greetings, folk tales, celebrations.

## Look
- Palette: #D2201F festive red; #F2E8D0 rice paper; #1C2446 night indigo papers; gold foil only at the finale.
- Texture & drawing: everything is cut paper: detail only from what's cut away, sawtooth and crescent cuts, slight paper thickness shadows.
- Type: Latin **Yeseva One** · Hebrew **Suez One (title) + Rubik 500 (date, time, place)**. (Look: a festive brush/serif display.)

## Hebrew type & RTL
- Hebrew: **Suez One (title) + Rubik 500 (date, time, place)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: pieces slide and unfold like paper.
- Frame rate: figures on 12 fps, camera smooth.
- Camera: slow slides across layered paper.
- Signature transitions: a folded paper opens into the next scene (fold-symmetric).

## Structure (20–30 s)
1. 0–3 s: a folded piece unfolds into a pattern
2. the story in cut silhouettes
3. a big symmetric cut lights up at the peak
4. the greeting

## 8–10 s catalog cut
- 0–0.9 s a folded wedge is snipped three times · 0.95–2 s it unfolds into a rosette · 2–5 s the sheet opens onto a cut-paper night, the rosette becomes the moon · 5–8 s lights come on (windows, lanterns) · 8–10 s a red card with the cut-out event details + a gold 'register' tag (held ≥1.5 s).

## Numbers
- fold maths: nested reflections R(θ)·S(1,−s)·R(−θ) for θ = 0°, 90°, 45°, s from −1 (folded) to 1 (open); open the outer fold first.
- compose the wedges on an offscreen canvas BEFORE adding the paper shadow (a clip also clips shadowBlur).
- paper textures via SM.paperPattern (±512 wrap): plain tiling shows a grid.
- gold appears only on the CTA tag.

## Sound
- Voice: warm narrator or none.
- Music: festive percussion and plucked strings.
- SFX: scissors snip, paper, drum.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank, code only; red paper, cream paper, night navy; flat offset paper shadows.
- people as original cut-paper silhouettes walking on twos; lights are paper shapes that glow (no blend-mode light).
- sound: music.mjs --preset festive + scissor snips (sfx: snip) + paper.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- painted shading (it must be cuts only).
- confusing it with backlit shadow puppets.
- the unfold running backwards (easy to get the reflection order wrong).
- a quiet middle: plan a small event between the reveal and the lights.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-13 (Red Paper-cut) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #D2201F festive red, #F2E8D0 rice paper, #1C2446 night indigo papers, gold foil only at the finale. everything is cut paper: detail only from what's cut away, sawtooth and crescent cuts, slight paper thickness shadows. פונטים: Latin Yeseva One, עברית Suez One (title) + Rubik 500 (date, time, place).
תנועה: pieces slide and unfold like paper. מצלמה: slow slides across layered paper. מעברים: a folded paper opens into the next scene (fold-symmetric).
מבנה: 1) 0–3 s: a folded piece unfolds into a pattern 2) the story in cut silhouettes 3) a big symmetric cut lights up at the peak 4) the greeting
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / community call / join us / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title) + Rubik 500 (date, time, place)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — warm narrator or none; מוזיקה — festive percussion and plucked strings; אפקטים — scissors snip, paper, drum; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-13.mp4` (+ `M-13.jpg`) — match its look and its practical end layer before adding your own ideas.
