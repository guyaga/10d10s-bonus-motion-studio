# M-01 · Manga Ink · מנגה בדיו

**Category:** Animation · **Mode:** + AI images · + AI video · **Difficulty:** ●●○ · **Template:** `manga-ink` · **Cost:** $1–2 / 25 s (images + 2–3 clips) · **Time:** 15–25 min

**Use it for (members):** product / course / service launch, community call / join us, event or workshop promo — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: promos, manifestos, launches, dramatic benefit reels.

## Look
- Palette: #B31317 crimson ground; #0C0B0B ink; #F1ECE3 cream paper.
- Texture & drawing: black-and-white ink linework, heavy solid blacks, screentone dots, white speed-line bursts; never a fourth colour, never gradients.
- Type: Latin **Anton** · Hebrew **Karantina 700 slams (≥100 px) + Heebo 800 labels; digits and ₪ in Heebo**. (Look: Karantina 700 Hebrew slams at big sizes, Anton for Latin, Heebo 800 labels; ₪ and digits in Heebo.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 slams (≥100 px) + Heebo 800 labels; digits and ₪ in Heebo** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: hard expo-out entrances then stillness; 0.3 s decaying shake on hits; a one-frame negative flash on the 2–3 biggest hits only.
- Frame rate: 30 fps; clips move, stills get a code camera push.
- Camera: push-in on eyes and decisions, pull-back for reveals, crane for divine beats, pan along long objects.
- Signature transitions: horizontal slice, diagonal blade, ink splatter, halftone dissolve, zoom-through, burst to white — never the same one twice in a row.

## Structure (20–30 s)
1. 0–3 s: the conflict (noise, storm) + a slammed question
2. the decisive action: a blade cut that is also the transition
3. 2–3 benefit beats, one idea and one character per screen
4. a held silence, then the end card slam

## 8–10 s catalog cut
- 0–2 s conflict + slammed question · 2–5 s the blade cut into one benefit · 5–7.5 s proof beat · 7.5–10 s end card: brand line + offer/URL (held ≥1.5 s).

## Sound
- Voice: Gemini TTS Charon, epic but warm, short punchy lines.
- Music: taiko and war drums, low brass, risers.
- SFX: blade shing, big hits, gong, whooshes on every wipe, paper storm that cuts to silence.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe
- template manga-ink: timeline.json drives scenes, titles, transitions and SFX events.
- keyframes: one per scene with an empty third for type; palette-lock every image.
- Kling image-to-video only for 2–5 hero moments; all-intra re-encode.
- components: price, badge, feed, terminal, chat, clock.
- Start: `node scripts/new-film.mjs manga-ink ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- type: display font and size
- sound: narration / music only / silent + SFX
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- red text on red ground.
- the same wipe more than twice in a row.
- labels under 34 px at 1080p.
- a word sliced in half before it was readable.
- Kling clips add a grey cast — grade with the palette LUT.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-01 (Manga Ink) מהקטלוג, עם התבנית manga-ink.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #B31317 crimson ground, #0C0B0B ink, #F1ECE3 cream paper. black-and-white ink linework, heavy solid blacks, screentone dots, white speed-line bursts; never a fourth colour, never gradients. פונטים: Latin Anton, עברית Karantina 700 slams (≥100 px) + Heebo 800 labels; digits and ₪ in Heebo.
תנועה: hard expo-out entrances then stillness; 0.3 s decaying shake on hits; a one-frame negative flash on the 2–3 biggest hits only. מצלמה: push-in on eyes and decisions, pull-back for reveals, crane for divine beats, pan along long objects. מעברים: horizontal slice, diagonal blade, ink splatter, halftone dissolve, zoom-through, burst to white — never the same one twice in a row.
מבנה: 1) 0–3 s: the conflict (noise, storm) + a slammed question 2) the decisive action: a blade cut that is also the transition 3) 2–3 benefit beats, one idea and one character per screen 4) a held silence, then the end card slam
הנושא: [הנושא שלכם] — שימוש: [product / course / service launch / community call / join us / event or workshop promo]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 slams (≥100 px) + Heebo 800 labels; digits and ₪ in Heebo); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — Gemini TTS Charon, epic but warm, short punchy lines; מוזיקה — taiko and war drums, low brass, risers; אפקטים — blade shing, big hits, gong, whooshes on every wipe, paper storm that cuts to silence; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Reference sample: `assets/styles/samples/M-01.mp4` (if present) — match its look before adding your own ideas.
