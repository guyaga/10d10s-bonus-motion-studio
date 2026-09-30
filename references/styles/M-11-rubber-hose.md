# M-11 · 1930s Rubber-Hose Cartoon · קריקטורה משנות ה-30

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** local business promo, product / course / service launch, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: slapstick comedy, playful brand mascots (original only).

## Look
- Palette: greyscale: 6 steps + character white; characters own the extremes; backgrounds mid-grey.
- Texture & drawing: tube limbs without elbows, white 4-finger gloves, pie-cut eyes, big shoes, film grain and slight gate weave, 4:3 gate.
- Type: Latin **Alfa Slab One** · Hebrew **Suez One (title cards) + Rubik 500**. (Look: a vintage title card serif.)

## Hebrew type & RTL
- Hebrew: **Suez One (title cards) + Rubik 500** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: extreme squash and stretch, rubbery overshoot, everything bounces to the beat.
- Frame rate: animate on twos (12 fps); idle bounce on every beat.
- Camera: mostly locked, iris-in/out at the ends.
- Signature transitions: iris wipe, a title card.

## Structure (20–30 s)
1. 0–3 s: an iris opens on an original character
2. a chase or a gag chain
3. the payoff gag
4. iris closes on a wink

## 8–10 s catalog cut
- 0–2 s title card · 2–7 s one slapstick gag (original characters) · 7–10 s iris-out onto the offer card (held ≥1.5 s).

## Sound
- Voice: none — or one line; sound does the talking.
- Music: a lively band feel: brass, banjo, tuba, xylophone.
- SFX: slide whistle, boing, woodblock, cymbal crash.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; characters from tubes and circles with constant screen-space outlines.
- a beat grid drives every bounce.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- ORIGINAL characters only — no mouse/cat/duck mascots resembling famous ones.
- colour (it must stay greyscale).
- flat contrast.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-11 (1930s Rubber-Hose Cartoon) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: greyscale: 6 steps + character white, characters own the extremes; backgrounds mid-grey. tube limbs without elbows, white 4-finger gloves, pie-cut eyes, big shoes, film grain and slight gate weave, 4:3 gate. פונטים: Latin Alfa Slab One, עברית Suez One (title cards) + Rubik 500.
תנועה: extreme squash and stretch, rubbery overshoot, everything bounces to the beat. מצלמה: mostly locked, iris-in/out at the ends. מעברים: iris wipe, a title card.
מבנה: 1) 0–3 s: an iris opens on an original character 2) a chase or a gag chain 3) the payoff gag 4) iris closes on a wink
הנושא: [הנושא שלכם] — שימוש: [local business promo / product / course / service launch / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title cards) + Rubik 500); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none — or one line; sound does the talking; מוזיקה — a lively band feel: brass, banjo, tuba, xylophone; אפקטים — slide whistle, boing, woodblock, cymbal crash; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-11.mp4` (if present) — match its look before adding your own ideas.
