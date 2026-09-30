# M-21 · Risograph Print · הדפס ריסוגרף

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–30 min

**Use it for (members):** event or workshop promo, local business promo, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: zines, city life, indie brands, event posters that move.

## Look
- Palette: 2–3 translucent spot inks (e.g. blue #0078BF, fluorescent pink #FF48B0, yellow #FFE800) on #F6F1E6 paper.
- Texture & drawing: inks multiply where they overlap, halftone dots anchored to the screen, misregistered plates, streaky ink density, grain.
- Type: Latin **Rubik Mono One (Latin only) / Space Grotesk** · Hebrew **Karantina 700 (poster headline) + Rubik 500**. (Look: a chunky grotesk or rounded display.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (poster headline) + Rubik 500** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: playful; a plate 'arrives' with a roller sweep.
- Frame rate: 12 fps stepping for figures, the print texture changes every frame.
- Camera: pans; dots stay fixed to the paper.
- Signature transitions: a plate rolls in with a new layer.

## Structure (20–30 s)
1. 0–3 s: a first plate prints
2. a scene built plate by plate
3. all plates overlap at the peak
4. the print dries — final poster

## 8–10 s catalog cut
- 0–1 s blank paper · 1–4.5 s plates print one ink at a time with a roller sweep · 4.5–5.5 s the jam: misregistration kick · 5.5–8 s bunting + date sticker slam · 8–9.5 s the dried poster (held ≥1.5 s).

## Numbers
- 2–3 spot inks, multiply where they overlap.
- halftone dots anchored to the PAPER, not the screen.
- master bitrate cap ~14 Mbps; loop via scripts/deliver.mjs (two-pass, light denoise).

## Sound
- Voice: casual or none.
- Music: lo-fi / indie.
- SFX: machine clack, paper feed.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; draw each ink plate to its own canvas, composite with multiply over paper.
- halftone in paper space so the dots stay put while the camera moves; misregistration = small per-plate offsets that settle.
- one WebGL/2D post pass for grain and ink bleed; keep grain from exploding the file size (bitrate cap).
- end on the finished poster with date/time/place.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- opaque inks (they must multiply).
- dots attached to objects instead of the paper.
- per-frame grain with no bitrate cap makes a 44 MB 8 s master.
- a colour pair with weak contrast on the key info (e.g. green on orange).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-21 (Risograph Print) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: 2–3 translucent spot inks (e.g. blue #0078BF, fluorescent pink #FF48B0, yellow #FFE800) on #F6F1E6 paper. inks multiply where they overlap, halftone dots anchored to the screen, misregistered plates, streaky ink density, grain. פונטים: Latin Rubik Mono One (Latin only) / Space Grotesk, עברית Karantina 700 (poster headline) + Rubik 500.
תנועה: playful; a plate 'arrives' with a roller sweep. מצלמה: pans; dots stay fixed to the paper. מעברים: a plate rolls in with a new layer.
מבנה: 1) 0–3 s: a first plate prints 2) a scene built plate by plate 3) all plates overlap at the peak 4) the print dries — final poster
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / local business promo / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (poster headline) + Rubik 500); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — casual or none; מוזיקה — lo-fi / indie; אפקטים — machine clack, paper feed; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-21.mp4` (+ `M-21.jpg`) — match its look and its practical end layer before adding your own ideas.
