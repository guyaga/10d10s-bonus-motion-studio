# M-31 · Dark Tech Keynote · השקת מוצר טק

**Category:** Info & data · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `three` · **Cost:** $0 · **Time:** 20–35 min

**Use it for (members):** product or feature reveal, product / course / service launch, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: software launches, feature reveals, SaaS promos.

## Look
- Palette: stage #0A0B0F → #151822; surfaces #12151C / #1A1E28; ONE brand accent for the hero element only.
- Texture & drawing: precise UI on a dark stage, soft cool glow, a faint hairline grid; problem shown as UI chaos, solution as order.
- Type: Latin **Inter 600 + JetBrains Mono** · Hebrew **Secular One + Heebo 300 (readouts in Heebo 300)**. (Look: a clean UI sans (Inter; Secular One + Heebo for Hebrew) + a mono for Latin numbers.)

## Hebrew type & RTL
- Hebrew: **Secular One + Heebo 300 (readouts in Heebo 300)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: springs on the beat; everything snaps to a grid.
- Frame rate: 30/60 fps.
- Camera: slow push, tilt into a panel.
- Signature transitions: UI pieces fly back into place (chaos → order).

## Structure (20–30 s)
1. 0–3 s: the problem as UI noise
2. one action (a click) restores order
3. the feature detail
4. a breath of empty stage + logo

## 8–10 s catalog cut
- 0–1.5 s the device turns into light (first frame already lit) · 1.5–3.5 s the screen wakes on the problem (noise) · 3.5–5 s one tap → order · 5–6.5 s push into the screen + a readout stat · 6.5–8.5 s hero + feature name + tagline (held ≥1.5 s).

## Numbers
- no near-black opening longer than 0.2 s.
- UI text ≥ 28 px at the push-in.
- one accent colour, used only on the feature.

## Sound
- Voice: confident presenter or none.
- Music: minimal, rising.
- SFX: one designed UI sound family (ticks, whooshes, a confirm chime).
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template three: a generic device modelled in code (no brand), the app UI drawn on a CanvasTexture every frame.
- always-on rim softboxes (two) so the device never reads as a silhouette; light sweeps cross the glass.
- arc: noise → one click → order → push into the screen → readout → hero; update everything before composer.render().
- for purely physical products use M-40.
- Start: `node scripts/new-film.mjs three ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- more than one accent colour.
- reproducing a real product's UI.
- a dark body between sweeps reads as a silhouette.
- shader colours are linear — subtle glows need ~0.005–0.01, not 0.05.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-31 (Dark Tech Keynote) מהקטלוג, עם התבנית three.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: stage #0A0B0F → #151822, surfaces #12151C / #1A1E28, ONE brand accent for the hero element only. precise UI on a dark stage, soft cool glow, a faint hairline grid; problem shown as UI chaos, solution as order. פונטים: Latin Inter 600 + JetBrains Mono, עברית Secular One + Heebo 300 (readouts in Heebo 300).
תנועה: springs on the beat; everything snaps to a grid. מצלמה: slow push, tilt into a panel. מעברים: UI pieces fly back into place (chaos → order).
מבנה: 1) 0–3 s: the problem as UI noise 2) one action (a click) restores order 3) the feature detail 4) a breath of empty stage + logo
הנושא: [הנושא שלכם] — שימוש: [product or feature reveal / product / course / service launch / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One + Heebo 300 (readouts in Heebo 300)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — confident presenter or none; מוזיקה — minimal, rising; אפקטים — one designed UI sound family (ticks, whooshes, a confirm chime); מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-31.mp4` (+ `M-31.jpg`) — match its look and its practical end layer before adding your own ideas.
