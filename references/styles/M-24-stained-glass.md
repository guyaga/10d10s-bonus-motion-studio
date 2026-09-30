# M-24 · Stained Glass · ויטראז'

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $0 · **Time:** 30–45 min

**Use it for (members):** milestone or growth update, community call / join us, event or workshop promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: legends, milestones, 'the story of our journey' pieces.

## Look
- Palette: deep glass colours: cobalt, ruby, emerald, amber; dark lead lines.
- Texture & drawing: cut glass pieces in lead cames, painted details in brown grisaille, light shining through from behind.
- Type: Latin **Cinzel Decorative** · Hebrew **Suez One (inscriptions) + Alef 400**. (Look: an uncial/medieval-inspired display.)

## Hebrew type & RTL
- Hebrew: **Suez One (inscriptions) + Alef 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: light travels slowly across the window.
- Frame rate: smooth.
- Camera: moves panel to panel; ends on the whole window.
- Signature transitions: sunlight moves to the next panel and it 'wakes up'.

## Structure (20–30 s)
1. 0–3 s: a dark window
2. light reaches panel 1 — the story starts
3. panels 2–3
4. the whole window glows

## 8–10 s catalog cut
- 0–2 s light hits the first pane · 2–7 s panes light up the story in order · 7–10 s the milestone line in the window (held ≥1.5 s).

## Sound
- Voice: storyteller.
- Music: choir pad / organ.
- SFX: reverb room tone, soft chimes.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank. Stained-glass recipe (proven in the catalog sample):
  1. **Prerender the glass once** in setup at the camera's maximum zoom. Each piece gets a base colour, a thickness gradient, opal milkiness, streaks, a few bubbles and an inner came shadow; add brown grisaille strokes for faces and folds, plus a soft-light mottle.
  2. **Leads on their own layer, built in z-order:** for each piece erase its area on the lead canvas (`destination-out`), then stroke its came (bold, 6–10 px at 1080p). Without the erase, background Voronoi cames cross the motifs.
  3. **Per frame:** glass × a low-res light map (multiply; the light position moves panel to panel), then the cames, then a low-res bloom (blur + contrast, `screen`). The light map is what makes panels "wake up".
  4. **Inscriptions sit above the cames** on a band of few, large pieces, in Suez One with a dark outline. Text under many cames broke "10:00" into "1C:0C".
- Numbers in the inscription (years, dates) as their own LTR run in Heebo/Secular One (`SM.runsRTL`), not in the display face.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- glass glowing without a light source.
- thin lead lines (they should be bold).
- cames crossing the inscription or a motif (build the lead layer in z-order, and give text its own band).
- glass that glows evenly with no light map: brightness must come from the moving light, never a flat emissive fill.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-24 (Stained Glass) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: deep glass colours: cobalt, ruby, emerald, amber, dark lead lines. cut glass pieces in lead cames, painted details in brown grisaille, light shining through from behind. פונטים: Latin Cinzel Decorative, עברית Suez One (inscriptions) + Alef 400.
תנועה: light travels slowly across the window. מצלמה: moves panel to panel; ends on the whole window. מעברים: sunlight moves to the next panel and it 'wakes up'.
מבנה: 1) 0–3 s: a dark window 2) light reaches panel 1 — the story starts 3) panels 2–3 4) the whole window glows
הנושא: [הנושא שלכם] — שימוש: [milestone or growth update / community call / join us / event or workshop promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (inscriptions) + Alef 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — storyteller; מוזיקה — choir pad / organ; אפקטים — reverb room tone, soft chimes; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-24.mp4` (if present) — match its look before adding your own ideas.
