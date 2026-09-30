# M-34 · AI Video + Callouts · וידאו AI עם הסברים וכותרות

**Category:** Hybrid: AI video + overlays · **Mode:** + AI video · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $1–4 · **Time:** 20–40 min

**Use it for (members):** local business promo, product or feature reveal, product / course / service launch — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: product ads, fashion, real-estate, sport — AI footage with animated callouts, HUD, prices.

## Look
- Palette: the clip's grade + 1–2 title colours.
- Texture & drawing: AI-generated footage with tracked labels, leader lines, stat counters and stomp titles riding the subject.
- Type: Latin **per T-xx title style** · Hebrew **Secular One (title, product name) + Heebo 600 (callouts, price)**. (Look: per title style (see TITLES.md: T-xx).)

## Hebrew type & RTL
- Hebrew: **Secular One (title, product name) + Heebo 600 (callouts, price)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: titles hit the beat and the subject's motion.
- Frame rate: the clip's fps (24/30).
- Camera: the clip's camera; titles follow tracked points.
- Signature transitions: cuts on the beat.

## Structure (20–30 s)
1. 0–2 s: a stomp title on the hero shot
2. 2–3 callouts on details
3. a price/stat moment
4. CTA

## 8–10 s catalog cut
- 0–1.8 s the AI clip opens + a stomp title that exits first · 1.8–6.5 s three tracked callouts in separate zones · 6.5–8 s the product name + a price counter · 8–9.5 s pre-order CTA + date (held ≥1.5 s).

## Numbers
- one 5 s clip fills 8–10 s: push at 1× → ease to a stop → drift back at ~0.9× (SM.remap) with frame blending (SM.drawVideoBlended).
- tracking points stored in CLIP time, read from a grid sheet (generative.md §3b), accurate to ~10 px.
- end the drift where the whole product is visible.

## Sound
- Voice: optional.
- Music: beat-driven.
- SFX: hits synced to titles.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- base still: an original, unbranded product (no logos or text) with the left third empty for type (codex-image or keyframes).
- clip: image-to-video with a motion-only prompt WITHOUT the manga style lock (photoreal); cover-crop to the film size, all-intra.
- callouts: leader line + dot + label card; the title exits before the next callout; accent picked against the clip's dominant colour.
- sound: music.mjs --preset synthwave + hits on the title and callouts.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- type: display font and size
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- labels drifting off the subject (track it).
- too many callouts at once.
- titles that never leave: give titles and callouts separate zones and let the title exit before the first callout.
- an accent colour that matches the clip (red word on a red scene) — pick the accent against the clip's dominant colour.
- drifting back plays mist or water in reverse.
- a push-in clip crops the product at the end.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-34 (AI Video + Callouts) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: the clip's grade + 1–2 title colours. AI-generated footage with tracked labels, leader lines, stat counters and stomp titles riding the subject. פונטים: Latin per T-xx title style, עברית Secular One (title, product name) + Heebo 600 (callouts, price).
תנועה: titles hit the beat and the subject's motion. מצלמה: the clip's camera; titles follow tracked points. מעברים: cuts on the beat.
מבנה: 1) 0–2 s: a stomp title on the hero shot 2) 2–3 callouts on details 3) a price/stat moment 4) CTA
הנושא: [הנושא שלכם] — שימוש: [local business promo / product or feature reveal / product / course / service launch]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (title, product name) + Heebo 600 (callouts, price)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — optional; מוזיקה — beat-driven; אפקטים — hits synced to titles; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-34.mp4` (+ `M-34.jpg`) — match its look and its practical end layer before adding your own ideas.
