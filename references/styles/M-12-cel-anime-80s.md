# M-12 · 80s Cel Anime · אנימה צ'ל שנות ה-80

**Category:** Animation · **Mode:** code only · + AI images · + AI video · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0.5–2 · **Time:** 30–60 min

**Use it for (members):** local business promo, product / course / service launch, event or workshop promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: nostalgic neon city stories, music videos, night drives.

## Look
- Palette: painted night: indigo, magenta, teal neon, warm window light; cels: flat fill + hard shadow + hard highlight, coloured outlines.
- Texture & drawing: soft airbrushed background paintings under flat hard-shaded cels; film grain; wet reflections.
- Type: Latin **Rubik 900 italic** · Hebrew **Karantina 700 (skewed chrome lockup) + Heebo 700 (offer bar)**. (Look: a chunky 80s display face for titles.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (skewed chrome lockup) + Heebo 700 (offer bar)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: held poses with sudden action; smears on fast moves.
- Frame rate: cels on twos/threes, background pans smooth.
- Camera: long background slides (multiplane), rain streaks.
- Signature transitions: a flash frame or a slow dissolve on a light source.

## Structure (20–30 s)
1. 0–3 s: a neon city at night
2. an original character in motion (a ride, a run)
3. a held close-up beat
4. the dawn / the goal reached

## 8–10 s catalog cut
- 0–2 s establishing city · 2–5 s tracking shot of the character · 5–6.5 s close-up + glint · 6.5–7.5 s the payoff scene · 7.5–9.5 s eyecatch end card: brand lockup + offer bar (held ≥1.5 s).

## Numbers
- flash frame + smash cut + a dissolve through the sun = the three transitions.
- hold the cel; bob, scarf flutter and smear on twos.
- sunset/dusk is a palette knob, not only night.

## Sound
- Voice: none, or sparse lines.
- Music: city-pop / synth.
- SFX: rain, traffic, a bike, a door.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- painted backgrounds + character cels generated on flat pure chroma green (#00FF00), keyed in the page with SM.chromaKey (codex-image has no transparent option); reuse the first cel as the reference for every later one.
- multiplane: slow layers are the painted art, fast layers (barrier, lamps, road, speed lines) are code.
- end card = 80s eyecatch: banded sun on the horizon, the character cel filled solid as a silhouette crossing it, chrome-gradient title + a snapped offer bar.
- paint the banded sun into its own canvas before compositing (destination-out cuts otherwise show the previous scene).
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- modern moe proportions instead of 80s design.
- gradients inside cel shapes.
- any franchise mecha or character look.
- drawing and shading the character in code — it will not reach the bar.
- a fully procedural background next to painted art looks crude.
- Rubik Mono One / Bungee have no Hebrew.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-12 (80s Cel Anime) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: painted night: indigo, magenta, teal neon, warm window light, cels: flat fill + hard shadow + hard highlight, coloured outlines. soft airbrushed background paintings under flat hard-shaded cels; film grain; wet reflections. פונטים: Latin Rubik 900 italic, עברית Karantina 700 (skewed chrome lockup) + Heebo 700 (offer bar).
תנועה: held poses with sudden action; smears on fast moves. מצלמה: long background slides (multiplane), rain streaks. מעברים: a flash frame or a slow dissolve on a light source.
מבנה: 1) 0–3 s: a neon city at night 2) an original character in motion (a ride, a run) 3) a held close-up beat 4) the dawn / the goal reached
הנושא: [הנושא שלכם] — שימוש: [local business promo / product / course / service launch / event or workshop promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (skewed chrome lockup) + Heebo 700 (offer bar)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none, or sparse lines; מוזיקה — city-pop / synth; אפקטים — rain, traffic, a bike, a door; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-12.mp4` (+ `M-12.jpg`) — match its look and its practical end layer before adding your own ideas.
