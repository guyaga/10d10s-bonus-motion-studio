# M-38 · VHS Found Footage · קלטת VHS מצולמת

**Category:** Cinematic eras · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** product / course / service launch, event or workshop promo, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: mystery teasers, 'unboxing the past', ARG-style promos.

## Look
- Palette: washed 90s video colours; fluorescent office tones.
- Texture & drawing: 4:3 camcorder frame, low resolution upscaled, tracking noise, head-switch band at the bottom, a date stamp; empty, repeating spaces.
- Type: Latin **VT323** · Hebrew **Secular One + Heebo 300 (OSD lines)**. (Look: a camcorder OSD font.)

## Hebrew type & RTL
- Hebrew: **Secular One + Heebo 300 (OSD lines)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: handheld drift and small shakes.
- Frame rate: 30 fps interlaced feel.
- Camera: first-person handheld walk.
- Signature transitions: a tracking glitch, a record-stop cut.

## Structure (20–30 s)
1. 0–3 s: REC ● and a date stamp
2. walking through an empty space
3. one strange detail
4. the tape cuts out

## 8–10 s catalog cut
- 0–2 s tracking noise + timestamp · 2–7 s the found clip with one reveal · 7–10 s the date/URL burned in as OSD (held ≥1.5 s).

## Sound
- Voice: whispered narration or none.
- Music: none — hum and room tone.
- SFX: fluorescent buzz, footsteps, tape noise.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank (or three for 3D spaces). VHS tape-look recipe (proven in the catalog sample); the obvious route, a full-res render with CSS filters, looks like a filter, not a tape:
  1. **Render small:** the scene at 640×480 (three: `preserveDrawingBuffer: true`), draw it into a 2D canvas and read it with `getImageData`.
  2. **Two fields:** render twice (t and t − 1/60) and interlace the even/odd rows.
  3. **Tape pass in JS on the small image:** YIQ chroma bleed + chroma lag (smear I/Q sideways), luma ringing, per-line horizontal jitter, a slowly rolling tracking band, 6–10 head-switch rows at the bottom, sparse dropouts, an occasional roll. Seed everything with the stepped time.
  4. **Upscale** to the film size (pillarbox the 4:3 frame in a 16:9 master; the black bars are correct and deliver.mjs doesn't flag them), then draw the OSD at full resolution so it stays crisp.
- OSD: Latin **VT323** only for the diegetic camcorder chrome (REC, PLAY, the date stamp); every Hebrew line in Secular One / Heebo on its own right-aligned row.
- Foreshadow "the one strange detail" where the camera can see it: a light inside a cubicle beside the camera stays invisible until the turn; raise the spill above the partition height.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- community lore names or existing 'levels'.
- gore or real fear — keep it eerie, not violent.
- a full-res render with CSS blur/noise filters (reads as a filter, not tape).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-38 (VHS Found Footage) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: washed 90s video colours, fluorescent office tones. 4:3 camcorder frame, low resolution upscaled, tracking noise, head-switch band at the bottom, a date stamp; empty, repeating spaces. פונטים: Latin VT323, עברית Secular One + Heebo 300 (OSD lines).
תנועה: handheld drift and small shakes. מצלמה: first-person handheld walk. מעברים: a tracking glitch, a record-stop cut.
מבנה: 1) 0–3 s: REC ● and a date stamp 2) walking through an empty space 3) one strange detail 4) the tape cuts out
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / event or workshop promo / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One + Heebo 300 (OSD lines)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — whispered narration or none; מוזיקה — none — hum and room tone; אפקטים — fluorescent buzz, footsteps, tape noise; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-38.mp4` (if present) — match its look before adding your own ideas.
