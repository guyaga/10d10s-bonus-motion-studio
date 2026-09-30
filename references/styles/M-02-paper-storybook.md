# M-02 · Paper Storybook · ספר תמונות מנייר

**Category:** Animation · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `paper-storybook` · **Cost:** $0 (+ TTS cents) · **Time:** 15–20 min

**Use it for (members):** lesson or explainer hook, community call / join us, local business promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: children's explainers, gentle lessons, 'why is X?' stories.

## Look
- Palette: #F3E9D6 kraft/cream paper; #E0703E warm orange; #2E8B87 teal; #F2C14E mustard; #1F2A44 night navy for space scenes.
- Texture & drawing: procedural paper grain and fibres, torn edges with a thin white cut outline, soft paper drop-shadows, a puppet stage with curtains and a wooden floor.
- Type: Latin **Varela Round** · Hebrew **Suez One (titles) + Rubik 500**. (Look: a crafted display: Suez One for Hebrew titles, a rounded friendly face for Latin.)

## Hebrew type & RTL
- Hebrew: **Suez One (titles) + Rubik 500** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: gentle in-out; characters bounce on landings.
- Frame rate: characters and shape boil step at 12 fps, the camera glides every frame.
- Camera: slow push toward the subject, then through it into the next scene.
- Signature transitions: the backdrop rolls up like a scroll; a shape folds and becomes the next scene; no hard cuts.

## Structure (20–30 s)
1. 0–3 s: the narrator on stage asks the question
2. the idea shown as paper objects moving
3. the surprise/answer with one delightful transformation
4. back on stage, a closing line

## 8–10 s catalog cut
- 0–2 s narrator asks · 2–6 s one paper transformation answers it · 6–10 s back on stage: the lesson line + 'next lesson / enrol' tag (held ≥1.5 s).

## Sound
- Voice: warm storybook narrator (Gemini TTS, e.g. Sulafat), small pauses for wonder.
- Music: celesta, glockenspiel, pizzicato, music-box motif.
- SFX: paper rustle on every move, crayon scribble, a soft ding for ideas.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template paper-storybook: CONFIG block + mouth.json for lip sync.
- scripts/audio/mouth.mjs makes the loudness envelope from the VO.
- one seamless camera move per scene change.
- Start: `node scripts/new-film.mjs paper-storybook ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- sound: narration / music only / silent + SFX
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- the narrator only slides — give him a walk or a gesture.
- loudness lip sync reads as a puppet up close.
- an ending without a final beat.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-02 (Paper Storybook) מהקטלוג, עם התבנית paper-storybook.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps (דמויות בצעדים של 12fps, המצלמה חלקה).
לוק: #F3E9D6 kraft/cream paper, #E0703E warm orange, #2E8B87 teal, #F2C14E mustard, #1F2A44 night navy for space scenes. procedural paper grain and fibres, torn edges with a thin white cut outline, soft paper drop-shadows, a puppet stage with curtains and a wooden floor. פונטים: Latin Varela Round, עברית Suez One (titles) + Rubik 500.
תנועה: gentle in-out; characters bounce on landings. מצלמה: slow push toward the subject, then through it into the next scene. מעברים: the backdrop rolls up like a scroll; a shape folds and becomes the next scene; no hard cuts.
מבנה: 1) 0–3 s: the narrator on stage asks the question 2) the idea shown as paper objects moving 3) the surprise/answer with one delightful transformation 4) back on stage, a closing line
הנושא: [הנושא שלכם] — שימוש: [lesson or explainer hook / community call / join us / local business promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Suez One (titles) + Rubik 500); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — warm storybook narrator (Gemini TTS, e.g. Sulafat), small pauses for wonder; מוזיקה — celesta, glockenspiel, pizzicato, music-box motif; אפקטים — paper rustle on every move, crayon scribble, a soft ding for ideas; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-02.mp4` (if present) — match its look before adding your own ideas.
