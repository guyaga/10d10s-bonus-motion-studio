# M-04 · Ink Wash · דיו סיני

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 25–40 min

**Use it for (members):** lesson or explainer hook, community call / join us, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: calm, wise, premium pieces; mindset and focus stories.

## Look
- Palette: #F2ECDE warm rice paper; ink in five tones (burnt, thick, heavy, light, clear) as opacity; one vermilion seal #B8322A.
- Texture & drawing: 60–80 % empty paper; loaded brushstrokes that bloom at their edges; paper fibres and mottling; no Western outlines.
- Type: Latin **Cormorant Garamond** · Hebrew **Suez One (one or two words) + Alef 400 (subtitles)**. (Look: a brush-calligraphy face for one or two words, a quiet serif for subtitles.)

## Hebrew type & RTL
- Hebrew: **Suez One (one or two words) + Alef 400 (subtitles)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: long, slow in-outs; one sudden decisive stroke.
- Frame rate: brush figures on 12 fps, ink blooms and camera smooth.
- Camera: slow lateral travel across a scroll; a final pull-back reveals the whole scroll with the seal.
- Signature transitions: ink blooms into the next scene; a single stroke becomes the horizon.

## Structure (20–30 s)
1. 0–3 s: one drop of ink on empty paper
2. a figure moving through falling noise
3. a silence, then one decisive stroke
4. pull back to the finished scroll + seal

## 8–10 s catalog cut
- 0–2 s one drop · 2–6 s figure + one decisive stroke · 6–10 s pull back to the scroll: the idea in one line + seal + CTA (held ≥1.5 s).

## Sound
- Voice: calm, low narrator, few words.
- Music: plucked zither (Karplus–Strong synthesis works), long silences.
- SFX: brush drag, ink drip, paper, wind.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank; brush strokes as filled polygons with pressure along the path.
- multiply ink over procedural paper; bloom = blurred copy at the edges.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- filling the frame — emptiness is the style.
- neat rectangles for 'noise' read as UI, not a storm.
- a figure that is only a coat shape — give it 4–5 poses.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-04 (Ink Wash) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #F2ECDE warm rice paper, ink in five tones (burnt, thick, heavy, light, clear) as opacity, one vermilion seal #B8322A. 60–80 % empty paper; loaded brushstrokes that bloom at their edges; paper fibres and mottling; no Western outlines. פונטים: Latin Cormorant Garamond, עברית Suez One (one or two words) + Alef 400 (subtitles).
תנועה: long, slow in-outs; one sudden decisive stroke. מצלמה: slow lateral travel across a scroll; a final pull-back reveals the whole scroll with the seal. מעברים: ink blooms into the next scene; a single stroke becomes the horizon.
מבנה: 1) 0–3 s: one drop of ink on empty paper 2) a figure moving through falling noise 3) a silence, then one decisive stroke 4) pull back to the finished scroll + seal
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / community call / join us / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (one or two words) + Alef 400 (subtitles)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — calm, low narrator, few words; מוזיקה — plucked zither (Karplus–Strong synthesis works), long silences; אפקטים — brush drag, ink drip, paper, wind; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-04.mp4` (if present) — match its look before adding your own ideas.
