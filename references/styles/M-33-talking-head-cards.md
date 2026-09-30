# M-33 · Talking-Head + Glass Cards · טוקינג הד עם כרטיסים

**Category:** Hybrid: AI video + overlays · **Mode:** + footage · **Difficulty:** ●●○ · **Template:** `talking-head` · **Cost:** $0 · **Time:** 15–30 min

**Use it for (members):** lesson or explainer hook, webinar or podcast opener, weekly recurring reel — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: lessons, webinars cut-downs, YouTube, founder videos.

## Look
- Palette: the footage + translucent glass cards; one accent under key words.
- Texture & drawing: frosted glass panels (blur + thin white border), word-by-word captions, keyword highlight bars.
- Type: Latin **Inter** · Hebrew **Secular One (card titles) + Heebo 700 (captions)**. (Look: a clean sans, Hebrew RTL-safe.)

## Hebrew type & RTL
- Hebrew: **Secular One (card titles) + Heebo 700 (captions)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: cards land exactly on the spoken word.
- Frame rate: 30 fps.
- Camera: gentle punch-ins.
- Signature transitions: cuts on removed pauses.

## Structure (20–30 s)
1. 0–3 s: the hook sentence + first card
2. each claim gets a card on its word
3. the key point in big type
4. CTA

## 8–10 s catalog cut
- 0–2 s the hook line on camera · 2–8 s glass cards land on the keywords · 8–10 s the next-step card (held ≥1.5 s).

## Sound
- Voice: the speaker's recording, pauses cut.
- Music: low bed, ducked.
- SFX: soft whoosh per card.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template talking-head + scripts/footage/transcribe.py → cut.mjs → verify.mjs (face-box check).
- Start: `node scripts/new-film.mjs talking-head ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- density: how much happens per beat
- type: display font and size
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- cards over the face or hands.
- labels too small for phones.
- a single face box when the speaker moves.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-33 (Talking-Head + Glass Cards) מהקטלוג, עם התבנית talking-head.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: the footage + translucent glass cards, one accent under key words. frosted glass panels (blur + thin white border), word-by-word captions, keyword highlight bars. פונטים: Latin Inter, עברית Secular One (card titles) + Heebo 700 (captions).
תנועה: cards land exactly on the spoken word. מצלמה: gentle punch-ins. מעברים: cuts on removed pauses.
מבנה: 1) 0–3 s: the hook sentence + first card 2) each claim gets a card on its word 3) the key point in big type 4) CTA
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / webinar or podcast opener / weekly recurring reel]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Secular One (card titles) + Heebo 700 (captions)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — the speaker's recording, pauses cut; מוזיקה — low bed, ducked; אפקטים — soft whoosh per card; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-33.mp4` (if present) — match its look before adding your own ideas.
