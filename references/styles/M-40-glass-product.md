# M-40 · Glass Product Render · מוצר זכוכית בסטודיו

**Category:** Materials & 3D in code · **Mode:** code only · **Difficulty:** ●●● · **Template:** `three` · **Cost:** $0 · **Time:** 40–60 min

**Use it for (members):** product / course / service launch, product or feature reveal, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: premium product teasers (a fictional or your own product), tech hardware.

## Night and Day pair with M-48
- M-40 is the **Night** preset of the Studio Product family (black studio, glass, strip-light reflections, one accent glow, bloom); M-48 Studio Product Film is the **Day** preset (light studio, satin ceramic and chrome, no glow, no bloom). The looks are opposites, so they stay two cards, but they share one motion section and one starting file: the reference build `M-48/index.html` (not shipped in this public repo; the recipe here is complete) (see M-48's Motion, Structure and Build recipe). Swap in this card's look and the glass stack below; keep M-48's springs, beat grid, explode and re-seat, contact shadows, radiance-only glint and template lockup.

## Look
- Palette: infinite black studio; white strip-light reflections; one accent glow.
- Texture & drawing: clear/frosted glass outlined by long strip lights behind and beside it, metal edges catching light, slow light sweeps.
- Type: Latin **Inter 200/600** · Hebrew **Suez One (product name) + Heebo 200 (details)**. (Look: a thin premium sans.)

## Hebrew type & RTL
- Hebrew: **Suez One (product name) + Heebo 200 (details)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: the shared Studio Product motion from M-48: springs as damping ratios on a 120 BPM beat grid (lid 0.6, parts 0.65–0.7 with a 0.5 follow-through, seats 0.8 with a magnetic dip), anticipation held through the frame before the beat, secondary parts 4 frames behind, camera on ease-in-out-quart / ease-out-expo only; the night look keeps it slower (100–110 BPM) with one sharp highlight sweep.
- Frame rate: 30/60 fps.
- Camera: never parked: a slow orbit, one push-in, a crane-out that leads the exploded view, a truck to the lockup (M-48's camera grammar), plus macro close-ups on the glass.
- Signature transitions: a light sweep crosses the frame into the next shot.

## Structure (20–30 s)
1. 0–3 s: darkness, a light strip reveals an edge
2. orbit and details
3. exploded view of the parts
4. the hero angle + name

## 8–10 s catalog cut
- 0–2 s caustics sweep the dark · 2–7 s the glass product turns under strip lights · 7–10 s name + price + 'pre-order' (held ≥1.5 s).

## Sound
- Voice: none.
- Music: minimal, deep.
- SFX: soft whooshes, a glass chime.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- Start from `assets/styles/builds/M-48/index.html` (shared motion, composite pipeline and lockup), switch the composite backdrop to the black studio, and replace the ceramic product with the glass stack. Template three: a tiny scene of emissive strips as the environment (not a photo HDRI), physical glass material, bloom. The approved glass stack (it took two review rounds to find):
  1. **ONE thick transmissive glass body** with a heavy base. Nested transmissive meshes can't see each other in three.js: a transparent shell + transmissive liquid read as an empty double-walled bottle.
  2. **An opaque, volume-shaded liquid** inside it: a depth gradient, refracted light bands from the off-frame strips, a fresnel edge and a bright meniscus rim.
  3. **Strip lights off-frame**, seen only as reflections (per-frame PMREM from the emissive strips). Visible strips behind the product read as white bars slicing the frame.
  4. **An opaque, dim backdrop glow** behind the product (peak ≈ 0.02–0.08 linear, narrow enough that the text column stays pure black), or the liquid refracts pure black and reads as ink. This is the "one accent glow".
  5. **An unlit see-through floor** with a mirrored copy of the product; a lit glossy floor flared white from the rim lights.
  6. **Sanitize before bloom:** a ShaderPass that replaces NaN/Inf pixels (neighbour average) and clamps to ~64. One NaN pixel under UnrealBloom blacked out a whole frame. In GLSL write gaussians as `exp(-x*x)`, never `pow(x, 2.0)` (undefined for negative x); `patch`, `sample`, `input`, `output`, `filter`, `active` are reserved words.
- Run `node scripts/deliver.mjs film.mp4 --check` on the render: it flags single black frames that blackdetect misses.
- Start: `node scripts/new-film.mjs three ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- real product silhouettes, logos or UI.
- a busy HDRI (messy reflections).
- visible strip lights behind the product, nested transmissive meshes, a lit glossy floor.
- a single black frame from a NaN under bloom (sanitize pass; check every frame, not only the contact sheet).
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-40 (Glass Product Render) מהקטלוג, עם התבנית three.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: infinite black studio, white strip-light reflections, one accent glow. clear/frosted glass outlined by long strip lights behind and beside it, metal edges catching light, slow light sweeps. פונטים: Latin Inter 200/600, עברית Suez One (product name) + Heebo 200 (details).
תנועה: slow, luxurious; one sharp highlight sweep. מצלמה: slow orbit, macro close-ups, exploded view. מעברים: a light sweep crosses the frame into the next shot.
מבנה: 1) 0–3 s: darkness, a light strip reveals an edge 2) orbit and details 3) exploded view of the parts 4) the hero angle + name
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / product or feature reveal / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (product name) + Heebo 200 (details)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none; מוזיקה — minimal, deep; אפקטים — soft whooshes, a glass chime; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-40.mp4` (if present) — match its look before adding your own ideas.
