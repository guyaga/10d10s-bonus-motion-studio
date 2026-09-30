# M-28 · Data Reel · ריל נתונים

**Category:** Info & data · **Mode:** code only · **Difficulty:** ●○○ · **Template:** `data-reel` · **Cost:** $0 · **Time:** 15–20 min

**Use it for (members):** weekly recurring reel, milestone or growth update, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: weekly top-5s, rankings, price lists, stats — recurring content.

## Look
- Palette: dark ground #121212; one accent (e.g. #E8542E); white.
- Texture & drawing: 3D card flips with depth and shadow, count-ups that ease into the value, light grain.
- Type: Latin **Anton** · Hebrew **Secular One (titles, numbers) + Heebo 500**. (Look: a condensed display for numbers.)

## Hebrew type & RTL
- Hebrew: **Secular One (titles, numbers) + Heebo 500** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: hinge flips, count-ups with exponential ease-out, a spring pop on landing.
- Frame rate: 30 fps.
- Camera: fixed with small shakes on impacts.
- Signature transitions: cards stack; the list resolves into a total.

## Structure (20–30 s)
1. 0–2 s: the headline
2. one card per item with its number counting
3. the #1 / the total
4. CTA

## 8–10 s catalog cut
- 0–1.5 s the title · 1.5–8 s 5 cards flip in, numbers count up · 8–10 s the winner + CTA (held ≥1.5 s).

## Sound
- Voice: optional.
- Music: punchy beat.
- SFX: whoosh per card, tick per count step, pop on land.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template data-reel: data.json → cards; re-render for new data in one command.
- Start: `node scripts/new-film.mjs data-reel ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- ties that make two #1s.
- an empty lower half.
- one entrance move for every card.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-28 (Data Reel) מהקטלוג, עם התבנית data-reel.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: dark ground #121212, one accent (e.g. #E8542E), white. 3D card flips with depth and shadow, count-ups that ease into the value, light grain. פונטים: Latin Anton, עברית Secular One (titles, numbers) + Heebo 500.
תנועה: hinge flips, count-ups with exponential ease-out, a spring pop on landing. מצלמה: fixed with small shakes on impacts. מעברים: cards stack; the list resolves into a total.
מבנה: 1) 0–2 s: the headline 2) one card per item with its number counting 3) the #1 / the total 4) CTA
הנושא: [הנושא שלכם] — שימוש: [weekly recurring reel / milestone or growth update / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (titles, numbers) + Heebo 500); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — optional; מוזיקה — punchy beat; אפקטים — whoosh per card, tick per count step, pop on land; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-28.mp4` (if present) — match its look before adding your own ideas.
