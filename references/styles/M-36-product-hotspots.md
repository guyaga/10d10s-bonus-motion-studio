# M-36 · Product Hotspots · מוצר עם נקודות מידע

**Category:** Hybrid: AI video + overlays · **Mode:** + AI video · + AI images · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $1–4 · **Time:** 25–40 min

**Use it for (members):** local business promo, product or feature reveal, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: e-commerce films, 'shop the look', feature tours of a physical product.

## Look
- Palette: the footage + white/ink labels + one sale colour.
- Texture & drawing: pulsing hotspot dots that stay on each item, product cards with name/price, a countdown on the film's clock.
- Type: Latin **Playfair Display + Inter** · Hebrew **Suez One (product names) + Heebo 400 (prices; countdown digits in fixed-width cells)**. (Look: a fashion serif + a clean sans.)

## Hebrew type & RTL
- Hebrew: **Suez One (product names) + Heebo 400 (prices; countdown digits in fixed-width cells)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: cards spring open; dots pulse.
- Frame rate: clip fps.
- Camera: the clip; zooms onto each item.
- Signature transitions: zoom to item → card → back.

## Structure (20–30 s)
1. 0–2 s: the hero film
2. item 1–3 hotspots with cards
3. the offer + countdown
4. CTA

## 8–10 s catalog cut
- 0–2 s the product film · 2–8 s hotspots pulse and open on 2–3 items · 8–10 s price + 'shop now' (held ≥1.5 s).

## Sound
- Voice: optional.
- Music: fashion beat.
- SFX: soft pops per card.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- blank page with <video> + per-item tracks (x,y per time); for full shop pages use the shoppable-film-site skill.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- hotspots not tracking the item.
- cards covering the product.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-36 (Product Hotspots) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: the footage + white/ink labels + one sale colour. pulsing hotspot dots that stay on each item, product cards with name/price, a countdown on the film's clock. פונטים: Latin Playfair Display + Inter, עברית Suez One (product names) + Heebo 400 (prices; countdown digits in fixed-width cells).
תנועה: cards spring open; dots pulse. מצלמה: the clip; zooms onto each item. מעברים: zoom to item → card → back.
מבנה: 1) 0–2 s: the hero film 2) item 1–3 hotspots with cards 3) the offer + countdown 4) CTA
הנושא: [הנושא שלכם] — שימוש: [local business promo / product or feature reveal / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (product names) + Heebo 400 (prices; countdown digits in fixed-width cells)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — optional; מוזיקה — fashion beat; אפקטים — soft pops per card; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-36.mp4` (if present) — match its look before adding your own ideas.
