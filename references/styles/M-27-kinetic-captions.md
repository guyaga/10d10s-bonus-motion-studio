# M-27 · Kinetic Caption Short · שורט עם כתוביות קינטיות

**Category:** Motion graphics & type · **Mode:** code only · + footage · **Difficulty:** ●○○ · **Template:** `talking-head` · **Cost:** $0 · **Time:** 10–20 min

**Use it for (members):** weekly recurring reel, lesson or explainer hook, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: talking-to-camera reels, podcast clips, tips in 9:16.

## Look
- Palette: white text with a black stroke; one highlight colour for the key word.
- Texture & drawing: big words appear on the voice, the key word pops in colour, emoji-free.
- Type: Latin **Anton** · Hebrew **Karantina 700 (hook and key words, ≥120 px) + Rubik 800 (running captions, 72–80 px)**. (Look: a heavy display (Karantina 700 for Hebrew hooks, Anton for Latin) — Hebrew RTL-safe.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (hook and key words, ≥120 px) + Rubik 800 (running captions, 72–80 px)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: pop + tiny overshoot per word.
- Frame rate: 30 fps.
- Camera: subtle punch-ins on the speaker every 2–4 s.
- Signature transitions: jump cuts on pauses.

## Structure (20–30 s)
1. 0–2 s: the hook sentence in huge type
2. the tip, word by word
3. the key number highlighted
4. the CTA line

## 8–10 s catalog cut
- 0–1 s the hook word slams · 1–8 s captions ride the speech, one keyword highlighted per line · 8–10 s 'follow / link' card (held ≥1.5 s).

## Sound
- Voice: the speaker's own recording.
- Music: low bed, ducked.
- SFX: pop per key word.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template talking-head + scripts/footage (transcribe → cut → word timings).
- or blank for text-only reels.
- Start: `node scripts/new-film.mjs talking-head ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- type: display font and size
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- captions under the platform UI (bottom 12%).
- every word highlighted.
- titles starting with dots (RTL flip).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-27 (Kinetic Caption Short) מהקטלוג, עם התבנית talking-head.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: white text with a black stroke, one highlight colour for the key word. big words appear on the voice, the key word pops in colour, emoji-free. פונטים: Latin Anton, עברית Karantina 700 (hook and key words, ≥120 px) + Rubik 800 (running captions, 72–80 px).
תנועה: pop + tiny overshoot per word. מצלמה: subtle punch-ins on the speaker every 2–4 s. מעברים: jump cuts on pauses.
מבנה: 1) 0–2 s: the hook sentence in huge type 2) the tip, word by word 3) the key number highlighted 4) the CTA line
הנושא: [הנושא שלכם] — שימוש: [weekly recurring reel / lesson or explainer hook / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (hook and key words, ≥120 px) + Rubik 800 (running captions, 72–80 px)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — the speaker's own recording; מוזיקה — low bed, ducked; אפקטים — pop per key word; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-27.mp4` (if present) — match its look before adding your own ideas.
