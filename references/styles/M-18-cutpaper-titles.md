# M-18 · 60s Cut-Paper Title Sequence · פתיח שנות ה-60 מנייר גזור

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–30 min

**Use it for (members):** webinar or podcast opener, event or workshop promo, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: openers, trailers, podcast intros, event title sequences.

## Look
- Palette: 4 flat inks: black #1B1714, cream #EFE4C9, signal red #D23A22, mustard #E2A52A.
- Texture & drawing: scissor-cut edges, paper layers with small shadows, abstract silhouettes, type as part of the picture.
- Type: Latin **Anton** · Hebrew **Karantina 700 (show title, credit tiles; cut as whole-word strips) + Rubik 500 (episode line); digits in Anton or Rubik**. (Look: a condensed gothic, letters slightly re-cut and rotated.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (show title, credit tiles; cut as whole-word strips) + Rubik 500 (episode line); digits in Anton or Rubik** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: jazzy, on the beat; bars slide and stop.
- Frame rate: figures and letters on twos (12), camera and slides on ones.
- Camera: slides across a composition of bars and shapes.
- Signature transitions: a bar sweeps across and becomes the next composition.

## Structure (20–30 s)
1. 0–3 s: bars slide in on a bass line
2. a silhouette chase through abstract shapes
3. credits/benefits land as cut type
4. the title locks up

## 8–10 s catalog cut
- 0–2 s bars slide in: show name + episode no. + one prop · 2–4 s a 2-s gag that acts out the topic · 4–6 s host tiles slap down on the beat · 6–9.5 s lockup: episode title word by word + date band (held ≥1.5 s).

## Numbers
- Latin letters: seeded rotation ±3–4°, baseline jitter ±8–12 px, one straight corner snip; boil ±0.4° on twos.
- scissor edges: one slight bend per edge + ±1–2 px wobble every ~26 px.
- paper shadow: flat 30 % ink offset (0.55·d, d), d = 5–12 px by depth.
- figures from 6–10 cut pieces, ≥⅓ of frame height, run cycle on twos at ~2.6 Hz.
- full-cover sweeps ≤0.2 s.

## Sound
- Voice: none.
- Music: big-band jazz / bongos / walking bass.
- SFX: paper slides, snaps on the beat.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank; cut-paper shapes as bent polygons, flat inks, flat offset shadows.
- Hebrew is cut as whole-word strips laid out RTL word by word — never snip or clip Hebrew glyphs; snip only Latin letters or the paper tile.
- the signature transition: a bar's leading edge crosses fast, then widens to fill and IS the next background.
- fill the director prompt with [show name] · [episode no.] · [episode title] · [hosts] · [date].
- music: scripts/audio/music.mjs --preset swing (walking bass, swung kit, comping, brass section, one stop-time break at the gag).
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- type: display font and size
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- gradients.
- copying any real film's title lettering or shots.
- a stepped camera (move the camera every frame).
- transparency or blend modes — light is a paper shape.
- props held by figures covering the type strips in the lockup.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-18 (60s Cut-Paper Title Sequence) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: 4 flat inks: black #1B1714, cream #EFE4C9, signal red #D23A22, mustard #E2A52A. scissor-cut edges, paper layers with small shadows, abstract silhouettes, type as part of the picture. פונטים: Latin Anton, עברית Karantina 700 (show title, credit tiles; cut as whole-word strips) + Rubik 500 (episode line); digits in Anton or Rubik.
תנועה: jazzy, on the beat; bars slide and stop. מצלמה: slides across a composition of bars and shapes. מעברים: a bar sweeps across and becomes the next composition.
מבנה: 1) 0–3 s: bars slide in on a bass line 2) a silhouette chase through abstract shapes 3) credits/benefits land as cut type 4) the title locks up
הנושא: [הנושא שלכם] — שימוש: [webinar or podcast opener / event or workshop promo / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (show title, credit tiles; cut as whole-word strips) + Rubik 500 (episode line); digits in Anton or Rubik); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none; מוזיקה — big-band jazz / bongos / walking bass; אפקטים — paper slides, snaps on the beat; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-18.mp4` (+ `M-18.jpg`) — match its look and its practical end layer before adding your own ideas.
