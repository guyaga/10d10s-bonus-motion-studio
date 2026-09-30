# M-22 · Halftone Dossier · תיק חקירה בהדפס

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` · **Cost:** $0 · **Time:** 20–30 min

**Use it for (members):** product or feature reveal, lesson or explainer hook, community call / join us — the piece ends on a practical layer (date / offer / CTA) held ≥1.5 s. Also good for: funny 'case file' reveals, myth-busting, product comparisons, roasts.

## Look
- Palette: #F4ECDD cream paper; #1D2340 navy; #2E55D6 cobalt; #FF5A87 hot pink; #FFC628 yellow.
- Texture & drawing: flat inks + halftone shading, mugshot frames, stamps, a case-number HUD, misregistered pink shadows.
- Type: Latin **Anton + Special Elite** · Hebrew **Karantina 700 (case titles, stamps) + Heebo 600 (evidence cards)**. (Look: a heavy condensed display + a typewriter mono.)

## Hebrew type & RTL
- Hebrew: **Karantina 700 (case titles, stamps) + Heebo 600 (evidence cards)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: text blocks anchored right, hierarchy starts top-right, steps / lists / counters / callouts / reveals run right→left, the CTA sits where the eye ends; no Latin-first lines.

## Motion
- Eases & acting: punchy stamps and slides.
- Frame rate: 30 fps.
- Camera: cuts between cards; small push on each.
- Signature transitions: folder tabs flip, stamps slam.

## Structure (20–30 s)
1. 0–3 s: the case file opens
2. the accusation + suspect profile
3. count 1, 2, 3 — one gag each
4. the verdict stamp

## 8–10 s catalog cut
- 0–1.5 s a case file lands: the question on the cover · 1.5–3 s flash: the suspect (the bad habit as an original character) · 3–6.5 s three evidence cards stamp in, one gag each · 6.5–7.5 s verdict stamp · 7.5–10 s answer strip + 'השיעור המלא בלינק' stamp (held ≥1.5 s).

## Numbers
- reserve the answer-strip band from the first layout; the end card must not cover evidence card 3.
- gag stamps erode ~0.3, the CTA stamp ≤0.15 (it must stay readable).
- card text ≥ 48 px at 1080p (45 px is small on a phone).
- halftone-heavy: cap the master bitrate (deliver.mjs --cap).

## Sound
- Voice: deadpan detective narrator.
- Music: noir-ish walking bass with comic stings.
- SFX: stamp, typewriter, paper, camera flash.
- Master to −14 LUFS (`scripts/mux.mjs`); transcribe the final mix (`scripts/voice/check.mjs`).

## Build recipe (proven in the approved sample)
- template blank, code only; SM.tone() for gradient halftone shading, SM.stamp() + SM.stampSlam() for stamps, SM.camKeys() for cuts between cards with a small push on each.
- strings and pins between evidence route around text, never across it.
- sound: music.mjs --preset noir (minor walking bass) + stamp_thud, ticks for the typewriter, paper, a camera flash.
- Start: `node scripts/new-film.mjs blank ./my-film [--aspect 9:16]`, then write the style into CONFIG/draw(t). Keep every property a function of t (references/contract.md).

## Adjustable knobs
- palette → brand colours (keep the value ladder)
- pace: calm / normal / punchy
- aspect: 16:9 / 9:16 / 1:1
- density: how much happens per beat
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls
- too much text per card.
- more than one gag per card.
- the verdict stamp hiding the whole face.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts don't (they silently fall back). Check the `FONT NOT LOADED` log and the contact sheet.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-22 (Halftone Dossier) מהקטלוג, עם התבנית blank.
פורמט: [16:9 או 9:16], [20–30] שניות, 30fps.
לוק: #F4ECDD cream paper, #1D2340 navy, #2E55D6 cobalt, #FF5A87 hot pink, #FFC628 yellow. flat inks + halftone shading, mugshot frames, stamps, a case-number HUD, misregistered pink shadows. פונטים: Latin Anton + Special Elite, עברית Karantina 700 (case titles, stamps) + Heebo 600 (evidence cards).
תנועה: punchy stamps and slides. מצלמה: cuts between cards; small push on each. מעברים: folder tabs flip, stamps slam.
מבנה: 1) 0–3 s: the case file opens 2) the accusation + suspect profile 3) count 1, 2, 3 — one gag each 4) the verdict stamp
הנושא: [הנושא שלכם] — שימוש: [product or feature reveal / lesson or explainer hook / community call / join us]. טענות רק מתוך [קובץ/קישור המקור].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant (Karantina 700 (case titles, stamps) + Heebo 600 (evidence cards)); מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); הקומפוזיציה בנויה לקריאה מימין לשמאל — בלוקים מעוגנים לימין, רצפים וחשיפות מימין לשמאל, הקריאה לפעולה בסוף מסלול העין.
סיום: שכבה מעשית (תאריך / הצעה / קריאה לפעולה: [הפרטים שלכם]) שנשארת על המסך לפחות 1.5 שניות.
סאונד: קריינות — deadpan detective narrator; מוזיקה — noir-ish walking bass with comic stings; אפקטים — stamp, typewriter, paper, camera flash; מאסטר ל-‎-14 LUFS.
כללים: דמויות מקוריות בלבד, כתוביות עברית RTL, דף פריימים וסמפל לאישור לפני רינדור מלא, ובדיקת תמלול של המיקס הסופי.
```

## Sample
- Approved reference sample: `assets/styles/samples/M-22.mp4` (+ `M-22.jpg`) — match its look and its practical end layer before adding your own ideas.
