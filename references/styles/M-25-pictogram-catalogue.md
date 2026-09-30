# M-25 · Pictogram Catalogue · קטלוג פיקטוגרמות

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–30 min

**Use it for (members):** weekly recurring reel, product or feature reveal, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: fast lists: features, services, menu items, 'all 20 things we do'.

## Look
- Palette: one saturated colour per chapter + cream foreground.
- Texture & drawing: a big square grid with discs, half-discs and small patterns; faceless geometric figures doing one action each.
- Type: Latin **Archivo Black + Space Mono** · Hebrew **Secular One + Heebo 400 (index numbers in Heebo 400)**. (Look: a bold geometric sans + a mono index like 07 / 24.)

## Hebrew type & RTL
- Hebrew: **Secular One + Heebo 400 (index numbers in Heebo 400)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: on the beat; cards cut by grid rows.
- Frame rate: 30 fps.
- Camera: fixed; the grid moves.
- Signature transitions: grid rows/columns slide to reveal the next card.

## Structure (20–30 s)
1. 0–2 s: the full wall of items
2. one card per beat (1–2 s each), chapters by colour
3. an acceleration section
4. the wall again

## 8–10 s catalog cut
- 0–1.5 s index 01/08 · 1.5–8 s one pictogram per ~0.8 s on the beat · 8–10 s the full grid + CTA (held ≥1.5 s).

## Sound
- Voice: none.
- Music: upbeat, clear beat.
- SFX: a click per card, a whoosh per chapter.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank for 16:9 (the data-reel template is a 9:16 list); figures from rounded bars and a disc head: a joint rig of capsule limbs, far limbs darker, auto-grounded from the lowest joint.
- tiles laid out in RTL order (tile 1 top right); row-slide transitions between chapters.
- originality checklist: free limb angles (not an orthogonal/45° grid), a floating disc head, your own chapter palette, community activities rather than sports, props from primitives.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- copying any real event's pictograms.
- cards faster than readable.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-25 (Pictogram Catalogue) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: one saturated colour per chapter + cream foreground. a big square grid with discs, half-discs and small patterns; faceless geometric figures doing one action each. פונטים: Latin Archivo Black + Space Mono, עברית Secular One + Heebo 400 (index numbers in Heebo 400).
תנועה: on the beat; cards cut by grid rows. מצלמה: fixed; the grid moves. מעברים: grid rows/columns slide to reveal the next card.
מבנה: 1) 0–2 s: the full wall of items 2) one card per beat (1–2 s each), chapters by colour 3) an acceleration section 4) the wall again
הנושא: [הנושא שלכם] — שימוש: [weekly recurring reel / product or feature reveal / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One + Heebo 400 (index numbers in Heebo 400)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none; מוזיקה — upbeat, clear beat; אפקטים — a click per card, a whoosh per chapter; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-25.mp4` (if present) — match its look before adding your own ideas.
