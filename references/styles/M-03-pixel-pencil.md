# M-03 · Pixel & Pencil ('written, not generated') · פיקסל ועיפרון

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `handmade-pixel` · **Cost:** $0 · **Time:** 15–25 min

**Use it for (members):** product / course / service launch, product or feature reveal, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: playful tech stories, 'made with code' manifestos, retro fun.

## Look
- Palette: pixel world: a limited 16–24 colour palette, dithered sky bands; pencil world: #F4F1EA paper, #2B2B2B graphite, one marker accent.
- Texture & drawing: 320×180 native pixels scaled with nearest-neighbour; pencil lines re-jittered 12×/s with a seeded RNG, marker fill slightly off the outline.
- Type: Latin **Press Start 2P** · Hebrew **Secular One (pixel-world titles, drawn small then nearest-neighbour scaled) + Rubik 500 (pencil notes)**. (Look: a pixel font for the game world (e.g. Press Start 2P), a handwritten font for the paper world.)

## Hebrew type & RTL
- Hebrew: **Secular One (pixel-world titles, drawn small then nearest-neighbour scaled) + Rubik 500 (pencil notes)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: snappy jumps with anticipation and landing squash.
- Frame rate: pixel world animates on 12 fps steps; hit-stop freezes 2–4 frames on impact.
- Camera: fixed in pixel world, a gentle push in the paper world.
- Signature transitions: a code-drawn pencil scribbles a seam and redraws the character from pixels into pencil.

## Structure (20–30 s)
1. 0–3 s: a tiny original character in a pixel world, a jump and a bonk
2. hit-stop + coin
3. the pencil wipe into the handmade world
4. a hand-written title

## 8–10 s catalog cut
- 0–3 s pixel jump + bonk + hit-stop · 3–5 s pencil wipe · 5–10 s the product/offer written by hand + CTA (held ≥1.5 s).

## Sound
- Voice: none or a short playful line.
- Music: square-wave chiptune loop that drops out in the paper world for a soft pad.
- SFX: blips, bonk, coin, pencil scratch — all synthesized.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template handmade-pixel: TL config at the top.
- scripts/audio/sfx.mjs covers blip, coin, bonk, pencil.
- Start: `node scripts/new-film.mjs handmade-pixel ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- a static camera in the paper world.
- the character too small in frame.
- sparse paper world — add props and parallax.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-03 (Pixel & Pencil ('written, not generated')) מהקטלוג, עם התבנית handmade-pixel.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: pixel world: a limited 16–24 colour palette, dithered sky bands, pencil world: #F4F1EA paper, #2B2B2B graphite, one marker accent. 320×180 native pixels scaled with nearest-neighbour; pencil lines re-jittered 12×/s with a seeded RNG, marker fill slightly off the outline. פונטים: Latin Press Start 2P, עברית Secular One (pixel-world titles, drawn small then nearest-neighbour scaled) + Rubik 500 (pencil notes).
תנועה: snappy jumps with anticipation and landing squash. מצלמה: fixed in pixel world, a gentle push in the paper world. מעברים: a code-drawn pencil scribbles a seam and redraws the character from pixels into pencil.
מבנה: 1) 0–3 s: a tiny original character in a pixel world, a jump and a bonk 2) hit-stop + coin 3) the pencil wipe into the handmade world 4) a hand-written title
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / product or feature reveal / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (pixel-world titles, drawn small then nearest-neighbour scaled) + Rubik 500 (pencil notes)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none or a short playful line; מוזיקה — square-wave chiptune loop that drops out in the paper world for a soft pad; אפקטים — blips, bonk, coin, pencil scratch — all synthesized; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-03.mp4` (if present) — match its look before adding your own ideas.
