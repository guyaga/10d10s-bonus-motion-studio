# M-30 · Isometric Infographic · אינפוגרפיקה איזומטרית

**Category:** Info & data · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 25–40 min

**Use it for (members):** lesson or explainer hook, product or feature reveal, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: processes, supply chains, 'from A to Z' journeys, how a service works.

## Look
- Palette: three tones per colour (top light / left mid / right dark); cream board, 4–5 hues.
- Texture & drawing: true isometric, no outlines, stations on one board connected by a dashed route, leader lines and label pins.
- Type: Latin **Rubik 600** · Hebrew **Secular One (steps, name) + Rubik 500 (pin labels)**. (Look: a clean sans + numbered pins.)

## Hebrew type & RTL
- Hebrew: **Secular One (steps, name) + Rubik 500 (pin labels)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: smooth follow along the route.
- Frame rate: 30 fps.
- Camera: rides the route: pushes, pulls, follows — never cuts.
- Signature transitions: the camera travels to the next station.

## Structure (20–30 s)
1. 0–3 s: the whole board
2. station 1 → 2 → 3 with a moving token
3. the key station zoom
4. pull back to the whole board

## 8–10 s catalog cut
- 0–2 s the empty iso board, stations rise · 2–8 s the camera follows the route; numbered pins open one per step · 8–10 s pins fold into badges, the outcome + hours + CTA button (held ≥1.5 s).

## Numbers
- true isometric 30° axes, no outlines; every colour in three tones (top light, left mid, right dark).
- screen-space pin cards clamp to the frame (badge y ≥ 72 px) or a camera push crops them.
- fold labels into badges before the CTA so the end frame isn't crowded.

## Sound
- Voice: clear narrator.
- Music: light corporate-playful.
- SFX: pops for pins, small machine sounds.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank, code only; SM.iso.box / face / shadow for the world, SM.iso.face() for signage flat on walls.
- one dashed route marches between stations; a van travels it without cuts.
- sound: music.mjs --preset acoustic + pops and small whooshes on the pins.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- perspective creeping in.
- outlines on isometric shapes.
- too many stations.
- a pin card covering a building's sign.
- a leader line stretching while the camera is elsewhere.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-30 (Isometric Infographic) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: three tones per colour (top light / left mid / right dark), cream board, 4–5 hues. true isometric, no outlines, stations on one board connected by a dashed route, leader lines and label pins. פונטים: Latin Rubik 600, עברית Secular One (steps, name) + Rubik 500 (pin labels).
תנועה: smooth follow along the route. מצלמה: rides the route: pushes, pulls, follows — never cuts. מעברים: the camera travels to the next station.
מבנה: 1) 0–3 s: the whole board 2) station 1 → 2 → 3 with a moving token 3) the key station zoom 4) pull back to the whole board
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / product or feature reveal / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (steps, name) + Rubik 500 (pin labels)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — clear narrator; מוזיקה — light corporate-playful; אפקטים — pops for pins, small machine sounds; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-30.mp4` (+ `M-30.jpg`) — match its look and its practical end layer before adding your own ideas.
