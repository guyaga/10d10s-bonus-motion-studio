# M-39 · Low-Poly Island · עולם לואו-פולי

**Category:** Materials & 3D in code · **Mode:** code only · **Difficulty:** ●●● · **Template:** `three` · **Cost:** $0 · **Time:** 30–60 min

**Use it for (members):** milestone or growth update, community call / join us, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: growth stories, 'building something piece by piece', calm brand worlds.

## Look
- Palette: soft pastels: sand, grass, sea teal, pastel roofs; gradient sky, no horizon.
- Texture & drawing: flat-shaded low-poly hex tiles, box houses, cone trees; orthographic isometric camera; a faceted sea.
- Type: Latin **Varela Round** · Hebrew **Secular One (counter, title) + Rubik 400**. (Look: a rounded sans.)

## Hebrew type & RTL
- Hebrew: **Secular One (counter, title) + Rubik 400** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: every piece lands with a springy bounce.
- Frame rate: 30 fps.
- Camera: orthographic orbit; elevation lower at night.
- Signature transitions: day → dusk → night on one set.

## Structure (20–30 s)
1. 0–3 s: an empty sea
2. tiles and houses grow piece by piece
3. night falls, windows light up
4. a wide of the finished island

## 8–10 s catalog cut
- 0–1 s ripples mark a spot on empty sea · 1–5.5 s pieces rise one by one, a counter climbs with milestone pulses · 5.5–7 s dusk → night, windows light up · 7–9 s title + join CTA (held ≥1.5 s); a '* illustrative numbers' footnote throughout.

## Numbers
- flat-shaded facets, springy landings.
- counter pulses at the milestones (e.g. 10 / 50 / 100).
- sea vertex alpha fades radially + a screen-space gradient sky quad drawn first (orthographic camera looking down has no horizon).

## Sound
- Voice: none or a soft line.
- Music: one note per placed piece, building a melody.
- SFX: wood knocks, water, birds.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template three: seeded hex tiles, trees and houses from one schedule module shared by the page and the score.
- each piece = one customer/member; a counter + milestones; day → dusk → night on the same set.
- sound: one note per placed piece from the same schedule (score imports the page's ESM module).
- update meshes before composer.render() (otherwise one frame late).
- Start: `node scripts/new-film.mjs three ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- perspective camera (breaks the diorama).
- textures (keep it flat-shaded).
- a picturesque topic with no story — frame it as growth.
- a thin side-on boat reads as a line.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-39 (Low-Poly Island) מהקטלוג, עם התבנית three.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: soft pastels: sand, grass, sea teal, pastel roofs, gradient sky, no horizon. flat-shaded low-poly hex tiles, box houses, cone trees; orthographic isometric camera; a faceted sea. פונטים: Latin Varela Round, עברית Secular One (counter, title) + Rubik 400.
תנועה: every piece lands with a springy bounce. מצלמה: orthographic orbit; elevation lower at night. מעברים: day → dusk → night on one set.
מבנה: 1) 0–3 s: an empty sea 2) tiles and houses grow piece by piece 3) night falls, windows light up 4) a wide of the finished island
הנושא: [הנושא שלכם] — שימוש: [milestone or growth update / community call / join us / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (counter, title) + Rubik 400); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none or a soft line; מוזיקה — one note per placed piece, building a melody; אפקטים — wood knocks, water, birds; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-39.mp4` (+ `M-39.jpg`) — match its look and its practical end layer before adding your own ideas.
