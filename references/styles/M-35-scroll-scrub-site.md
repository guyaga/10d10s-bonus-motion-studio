# M-35 · Scroll-Scrub Site · אתר גלילה עם וידאו

**Category:** Hybrid: AI video + overlays · **Mode:** + AI images · + AI video · + web page · **Difficulty:** ●●● · **Template:** `blank` · **Cost:** $1–3 · **Time:** 30–60 min

**Use it for (members):** product / course / service launch, product or feature reveal, event or workshop promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: landing pages, launches, portfolios — the same assets become a site AND a video.

## Look
- Palette: per chosen look (M-01 manga works great).
- Texture & drawing: a pinned hero where scroll = time over an AI transition clip, huge type reveals, slice wipes between sections, list rows that fill on hover.
- Type: Latin **Anton + Space Mono** · Hebrew **Karantina 700 (huge type, ≥120 px) + Heebo 400 (prices in Heebo)**. (Look: condensed display + mono labels.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (huge type, ≥120 px) + Heebo 400 (prices in Heebo)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: 1:1 scrub; snappy UI eases.
- Frame rate: clip frames on scroll.
- Camera: the clip's move.
- Signature transitions: slice bands between sections.

## Structure (20–30 s)
1. hero: first frame + title
2. scroll plays the transition clip
3. a slice wipe into a content section
4. a CTA section

## 8–10 s catalog cut
- 0–2 s the hero frame · 2–8 s a scripted scroll scrubs the transition · 8–10 s the CTA section (held ≥1.5 s).

## Sound
- Voice: none on the site; a video version can add VO.
- Music: none on site.
- SFX: none on site.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template blank as a real scrollable page (not a canvas film): one `update(scrollY)` shared by the scroll listener and `render(t)`, plus a scripted-scroll `Y(t)`. Detect film mode with `navigator.webdriver` (true under render.mjs); render.mjs screenshots the viewport, so `scrollTo(0, Y(t))` inside `render(t)` is what records the scroll.
- keyframes A/B (Codex GPT Image 2 with the A image as reference holds the composition almost pixel-exact) → first-last-frame clip → re-encode -g 1 → pinned section.
- don't scrub linearly: Kling put the whole A→B change into about 0.4–1.3 s of the clip. Grid the clip (`ffmpeg -i clip.mp4 -vf fps=8,tile=6x4 grid.jpg`) to find where the change happens, then map scroll → clip time piecewise through those knots. For smooth slow scrubs cross-fade two `<video>` elements at neighbouring frames.
- slice wipes need a leading contrast layer (cream on cream is invisible); watch the blank frames between the wipe and the arriving section on the sheet.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- normal encodes stutter when scrubbed.
- a clip that snaps between distant poses.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-35 (Scroll-Scrub Site) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: per chosen look (M-01 manga works great). a pinned hero where scroll = time over an AI transition clip, huge type reveals, slice wipes between sections, list rows that fill on hover. פונטים: Latin Anton + Space Mono, עברית Karantina 700 (huge type, ≥120 px) + Heebo 400 (prices in Heebo).
תנועה: 1:1 scrub; snappy UI eases. מצלמה: the clip's move. מעברים: slice bands between sections.
מבנה: 1) hero: first frame + title 2) scroll plays the transition clip 3) a slice wipe into a content section 4) a CTA section
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / product or feature reveal / event or workshop promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (huge type, ≥120 px) + Heebo 400 (prices in Heebo)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — none on the site; a video version can add VO; מוזיקה — none on site; אפקטים — none on site; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-35.mp4` (if present) — match its look before adding your own ideas.
