# M-16 · Two-Voice Manga Comedy · קומדיית מנגה בשני קולות

**Category:** Animation · **Mode:** + AI images · + AI video · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $1–2 / 30 s · **Time:** 20–30 min

**Use it for (members):** community call / join us, product / course / service launch, product or feature reveal — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: funny social shorts, skeptic-vs-believer sketches, objections handled with humour.

## Look
- Palette: same three colours as M-01.
- Texture & drawing: manga ink; reaction close-ups; comic sweat drops and speed lines.
- Type: Latin **Anton** · Hebrew **Karantina 700 (shouts, punchline slams) + Secular One (balloon text) + Heebo 700 labels**. (Look: Karantina 700 for shouts and punchlines, Secular One inside speech balloons, Heebo 700 for labels.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (shouts, punchline slams) + Secular One (balloon text) + Heebo 700 labels** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: comedic timing: hold, beat, snap.
- Frame rate: 30 fps; stills with punch zooms, clips for the 2–3 big reactions.
- Camera: snap zooms on reactions, a two-shot for the standoff.
- Signature transitions: hard cut on the joke, slice on the scene change.

## Structure (20–30 s)
1. 0–2 s: the provocation line
2. the reply + a standoff
3. the proof shown (a screen, a result)
4. the convert moment + end card

## 8–10 s catalog cut
- 0–2 s the skeptic's line · 2–6 s the clash + proof · 6–8 s the turn ('how do I join?') · 8–10 s end card (held ≥1.5 s).

## Sound
- Voice: two contrasting Gemini TTS voices (e.g. deep deadpan vs sharp and offended).
- Music: comedic-epic: taiko + a whistle sting.
- SFX: sting, record scratch, boing, glass shatter for the 'proof'.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank (a canvas page on `SM.film`): stills + a code camera + speech balloons, clips optional for 2–3 big reactions. For a muted 8–10 s loop, **dialogue lives in balloons** so the joke reads with no sound; two TTS voices are optional.
- **Speech balloons** (references/directing.md §6b): bubble + tail as ONE path, filled then inked once; short curved tails (~0.55× the balloon height, wide base) aimed at the mouth and stopping ≈150 px short of it, never crossing; burst balloons for shouts. Normal speech in Secular One, shouts in Karantina 700, two short lines per balloon, balloons stacked in reading order from the top right. Find the mouth on a gridded keyframe, not by eye.
- check that each line plays over the right face.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- a line of one character over the other's face.
- balloon tails stroked as a separate shape (a seam notch shows), long thin tails into the neck or cheek, tails that cross.
- titles starting with dots render left-to-right.
- real people, brands or news events.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-16 (Two-Voice Manga Comedy) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: same three colours as M-01. manga ink; reaction close-ups; comic sweat drops and speed lines. פונטים: Latin Anton, עברית Karantina 700 (shouts, punchline slams) + Secular One (balloon text) + Heebo 700 labels.
תנועה: comedic timing: hold, beat, snap. מצלמה: snap zooms on reactions, a two-shot for the standoff. מעברים: hard cut on the joke, slice on the scene change.
מבנה: 1) 0–2 s: the provocation line 2) the reply + a standoff 3) the proof shown (a screen, a result) 4) the convert moment + end card
הנושא: [הנושא שלכם] — שימוש: [community call / join us / product / course / service launch / product or feature reveal]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (shouts, punchline slams) + Secular One (balloon text) + Heebo 700 labels); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — two contrasting Gemini TTS voices (e.g. deep deadpan vs sharp and offended); מוזיקה — comedic-epic: taiko + a whistle sting; אפקטים — sting, record scratch, boing, glass shatter for the 'proof'; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-16.mp4` (if present) — match its look before adding your own ideas.
