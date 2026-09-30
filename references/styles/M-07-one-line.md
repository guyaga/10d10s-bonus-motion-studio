# M-07 · One-Line Drawing · קו אחד

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** product / course / service launch, milestone or growth update, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: life stories, founder stories, elegant brand films.

## Look
- Palette: #F4EFE4 warm white paper; #1D1A17 warm black ink; at most one accent colour, used once.
- Texture & drawing: one continuous line — the pen never lifts; a soft shadow of the pen above the paper; no fills, no shading.
- Type: Latin **Cormorant Garamond** · Hebrew **Suez One (brand) + Alef 400 (promise line)**. (Look: none or one small serif caption.)

## Hebrew type & RTL
- Hebrew: **Suez One (brand) + Alef 400 (promise line)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: the pen accelerates on straight runs and slows into curves.
- Frame rate: smooth 30 fps; the line grows every frame.
- Camera: follows the nib with a little lag and anticipation; the final pull-back reveals one complete picture.
- Signature transitions: the line itself transforms into the next scene.

## Structure (20–30 s)
1. 0–3 s: the nib touches the paper
2. chapters drawn as details of a final picture
3. one transformation gag
4. pull back: every detail was part of one portrait/object

## 8–10 s catalog cut
- 0–0.5 s the nib lands · 0.5–5.5 s ONE line draws the object (curvature-timed) · 5.5–7 s the line becomes a symbol and swoops into the underline · 7–8.2 s the brand is revealed right-to-left exactly where the nib passes + promise + CTA · 8.2–10 s hold (≥1.5 s).

## Numbers
- the drawing is one Euler path: at most 2 odd-degree junctions (end walls on a base, loops for handles, ≤30° retrace on ellipses).
- line width 4–6 px at 1080p, one ink colour; the CTA is the only accent.
- nib speed: fast on straights, ~3–4× slower into curves; chapters hit fixed times.

## Sound
- Voice: optional quiet narrator.
- Music: solo piano or strings.
- SFX: nib scratch, paper.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; design the final picture first as one polyline, then SM.path() + SM.curveTime() + SM.writeOn() with a small wobble.
- the line never writes Hebrew letters (no single-line Hebrew fonts; outline glyphs double the line): the line becomes the UNDERLINE and SM.revealRTL() reveals the brand where the nib passes.
- a code-drawn fountain-pen sprite follows the tip (pen angle from path.tangent), its shadow separates when it lifts.
- sound: nib scratch whose loudness follows the real pen speed (read the same line.js in Node via vm.runInThisContext) + music.mjs --preset piano.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- lifting the pen (a cut breaks the spell).
- a second line weight.
- chapters that don't add up to the final picture.
- an unclamped index in the path lookup returns NaN in the last frames: silent audio, a missing tip (SM.path clamps it).
- brand text sitting on the swoop line.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-07 (One-Line Drawing) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #F4EFE4 warm white paper, #1D1A17 warm black ink, at most one accent colour, used once. one continuous line — the pen never lifts; a soft shadow of the pen above the paper; no fills, no shading. פונטים: Latin Cormorant Garamond, עברית Suez One (brand) + Alef 400 (promise line).
תנועה: the pen accelerates on straight runs and slows into curves. מצלמה: follows the nib with a little lag and anticipation; the final pull-back reveals one complete picture. מעברים: the line itself transforms into the next scene.
מבנה: 1) 0–3 s: the nib touches the paper 2) chapters drawn as details of a final picture 3) one transformation gag 4) pull back: every detail was part of one portrait/object
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / milestone or growth update / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (brand) + Alef 400 (promise line)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — optional quiet narrator; מוזיקה — solo piano or strings; אפקטים — nib scratch, paper; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-07.mp4` (+ `M-07.jpg`) — match its look and its practical end layer before adding your own ideas.
