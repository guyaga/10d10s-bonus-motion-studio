# M-19 · Art Deco Gold · ארט דקו

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** event or workshop promo, product / course / service launch, milestone or growth update — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: galas, luxury launches, hotels, invitations, countdowns to an event.

## Look
- Palette: warm black #0D0B09; banded gold #6F5220 → #C9A24B → #F3D98B; rare accents: burgundy, emerald, ivory.
- Texture & drawing: gold keylines on black, sunbursts, stepped arches, fans, fish-scale; one vertical axis of symmetry.
- Type: Latin **Limelight / Poiret One (English only)** · Hebrew **Suez One (title with the gold fill) + Heebo 300 wide-tracked (date, venue)**. (Look: a deco display for Latin (Limelight / Poiret One — English only); Hebrew in Suez One filled with the same gold gradient + Heebo 300 wide-tracked for details.)

## Hebrew type & RTL
- Hebrew: **Suez One (title with the gold fill) + Heebo 300 wide-tracked (date, venue)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: elegant, measured; a gold sheen sweeps across lines.
- Frame rate: smooth.
- Camera: vertical travel up a symmetric composition; true one-point perspective.
- Signature transitions: a sunburst opens to the next scene; an arch frames the next one.

## Structure (20–30 s)
1. 0–3 s: a sunburst opens
2. the event/product framed by arches
3. a countdown or a reveal
4. the gold title card

## 8–10 s catalog cut
- 0–0.6 s a double gold keyline frame draws · 0.6–3.5 s a one-point flight through stepped arches · 3.5–5 s the last arch becomes the portal, a sunburst opens behind the title · 5–7 s the title plaque rises and shrinks · 7–10 s a deco cartouche: day · date · time · venue · RSVP (held ≥1.5 s).

## Numbers
- arches at depths z_k, screen scale = F/(z − c), camera dolly c(t) (SM.depthScale).
- draw the final scene at the last arch's depth: translate(VP) scale(sc/S) translate(−VP), so the tunnel lands exactly on the portal.
- fade passed arches by their screen scale so their curves never cross the corners.
- the sunburst reads clean for ≥0.6 s before anything covers its centre.

## Sound
- Voice: an elegant announcer or none.
- Music: swing / big band / strings.
- SFX: chimes, glass clink, a gong-like bell.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank, code only; gold via SM.gold(), a shine via SM.sheen() drawn as a second pass over the glyphs.
- deco Latin faces carry only English; Hebrew titles use Suez One (gold fill), details Heebo 300 wide-tracked; dates and times as LTR runs in Heebo (Suez One digits are old-style).
- sound: music.mjs --preset swing + chimes, a gong on the portal, a glass clink on RSVP.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- type: display font and size
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- too much colour.
- breaking symmetry without a reason.
- gold hairlines on warm black trip deliver.mjs's black-frame check: designed, judge by eye.
- a source-atop sheen fails on an opaque canvas.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-19 (Art Deco Gold) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: warm black #0D0B09, banded gold #6F5220 → #C9A24B → #F3D98B, rare accents: burgundy, emerald, ivory. gold keylines on black, sunbursts, stepped arches, fans, fish-scale; one vertical axis of symmetry. פונטים: Latin Limelight / Poiret One (English only), עברית Suez One (title with the gold fill) + Heebo 300 wide-tracked (date, venue).
תנועה: elegant, measured; a gold sheen sweeps across lines. מצלמה: vertical travel up a symmetric composition; true one-point perspective. מעברים: a sunburst opens to the next scene; an arch frames the next one.
מבנה: 1) 0–3 s: a sunburst opens 2) the event/product framed by arches 3) a countdown or a reveal 4) the gold title card
הנושא: [הנושא שלכם] — שימוש: [event or workshop promo / product / course / service launch / milestone or growth update]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (title with the gold fill) + Heebo 300 wide-tracked (date, venue)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — an elegant announcer or none; מוזיקה — swing / big band / strings; אפקטים — chimes, glass clink, a gong-like bell; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-19.mp4` (+ `M-19.jpg`) — match its look and its practical end layer before adding your own ideas.
