# M-41 · Cube Build · בניית קוביות

**Category:** Materials & 3D in code · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `three` · **Cost:** $0 · **Time:** 40–60 min (about 4 min of HQ render per format on an RTX 3090)

**Use it for (members):** a launch or release sting (a product name, version or course title slams in as cubes), a looping brand ident, a logo reveal, an X / LinkedIn post that loops. Also good for: event countdowns, a "we shipped" teaser, a GIF for an X Article.

**Definition:** any pixel character or logo grid built from glossy cubes that assemble, act and burst on the beat. The visible cube grid **is** the style: every cube stays its own box from start to finish.

**Hero rule (read first):** club versions default to **a neutral pixel character** (an original blob drawn for the template: a body, two stubby arms, legs and two eyes, no brand; not yet built, see the open TODO below) **or the member's own logo** traced onto a pixel grid. The Claude mascot belongs to Anthropic. Use it only where you have the right to; for your own films use your own character or logo.

## Look
- Palette: a warm paper or ivory cyc (F5F0E8) and one hero colour for the cubes (the brand colour; the sample uses D97757). Small details (eyes, a full stop) in ink 0F0F0F. Nothing else.
- Texture & drawing: every cube is a glossy, slightly bevelled box (bevel 6% of the cube, scale 0.93 so a hairline gap shows between neighbours at 1080p), clearcoat 1. Soft studio light from the side, a real cast shadow on the floor, a paper cove into the wall.
- Type: none on screen. The headline word is built from the same cubes in a 5x7 pixel font, emboldened and doubled in height (a condensed bold pixel face). Hebrew: see below.

## Hebrew type & RTL
- The cube word uses a Latin pixel font. For Hebrew, build a 5x7 (or 7x9) Hebrew pixel set first and check every letter on the stills (ר vs ד, ו vs ן, final forms). Don't fall back to a vector font for the word, because the cubes are the type.
- Lay the word out right to left (the first letter at the right). The break wave then runs right to left too, and multi-line words stack from the top right.
- Any supporting line outside the cubes (rare in this style): Suez One / Karantina / Secular One for display, Rubik / Heebo for text, never Assistant, 28 px or more, `dir="rtl"`.

## Motion
- Eases & acting: pure gravity for falls (g about 110 units/s², 1 unit = 1 cube); a small damped rebound per landing cube (0.12 units, zeta 0.35 at 7 Hz) with a squash to 0.82; body moves on springs (zeta 0.4–0.45 at 3–4 Hz); bursts on cubic Hermite paths, with spin that is zero at both ends.
- Frame rate: 60 fps (30 fps is fine for a GIF-first piece).
- Camera: locked, one slow push per section; it only moves to reframe from the character to the word and back.
- Signature transitions: the burst-and-re-stack (character to word) and the break-and-rain (word to character). There are no cuts and no fades.

## Structure (10 s loop, 96 BPM, 8 beats of 75 frames)
1. Beats 1–4: rows of 20 cubes rain down and stack the character bottom up, back to front; the eye cubes swoop in last and the final one lands on beat 4.
2. Beat 4: a blink (after the last landing).
3. Beat 5: one small act (a hop, a wave).
4. Beat 6: a shake, then every cube bursts.
5. Beat 7: the cubes slam into the headline word.
6. Beat 8: the word breaks: a wave yanks the cubes up out of frame, and they come back as the falling rows of frame 0.

## 8–10 s catalog cut
- 0–3.75 s build (rows on a 20-per-beat grid) · 3.75–6.25 s blink and act · 6.25–7.5 s shake, burst, re-stack · 7.5–8.75 s the word (the practical layer: name, version, date; held 1.25 s minimum) · 8.75–10 s break into the rain.

## Numbers
- Character: 20x13 grid, 6 cubes deep (1,056 cubes). Use one InstancedMesh per material.
- The character fills 46% of the frame height in 16:9 (fov 30, distance 53); 9:16 is re-framed, not cropped (distance 82, about 30% of the height, with the falling rows filling the sky above).
- Word: fits 82% of the frame width (16:9) or 80% (9:16, broken at spaces into lines of at most 24 columns). Depth = cubes ÷ cells: full layers front to back, the remainder as a hidden partial back layer.
- Hidden height: computed from every camera state (the frustum top plus 2.5 units).

## Sound
- Voice: none.
- Music: a felt kick on every beat and a low pad (two notes, low-passed at 900 Hz) that ducks on the slam.
- SFX: a plastic tick per landing row (pitch up a semitone every 4 rows, beat rows accented), darker clacks for the eyes, a blink blip, a shake rattle (40 micro-clacks ramping up), a burst crack and whoosh, a word slam (62 Hz thump, crack, a stack of clacks in the first 4 ms), and a reverse whoosh on the break.
- Score over two loops and keep the second, so the tails wrap across the seam. Each hit peaks on sample (F + 1) × 800. Master once to about −14 LUFS with a true peak under −1 dBTP, then mux without loudnorm.

## Build recipe (proven in the lab film; code in the reference build `M-41/` (not shipped in this public repo; the recipe here is complete))
- Template three; copy the accumulation finish (rtSub MSAA HalfFloat, rtAcc additive, forward 0.45-frame shutter, Halton jitter through `setViewOffset`, a linear-to-0.92 shoulder, dithered sRGB).
- One state function per cube, `cubeState(v, f)`: landed (pose transforms) | falling (gravity from the hidden height) | burst (Hermite) | word (spring punch) | rising (yank). Every path is a pure function of the frame, and the fall phase crosses the seam unchanged, so frame 600 = frame 0 in pose **and** velocity by construction.
- Offscreen identity swap: a cube that leaves the top of the frame as the word's letter comes back as a different part of the character. Map body cubes to word cells in x order (cloud sorts itself), and pull a cube's break launch earlier only when it must be hidden before its next fall (`latest = fallStart − riseTime − 1`).
- Soft key: move the shadow-casting light over a 4-unit Vogel disk per subframe, so the penumbra is real (sharp at contact, soft away from it).
- The cyc is Lambert in F5F0E8 with a 0.13 emissive lift; light colours neutral (a warm light times warm paper turns yellow).
- Start: `node scripts/new-film.mjs three ./my-film [--aspect 9:16]`, then port `cubeState`, the font table and the sched JSON. Keep every property a function of t (references/contract.md).

## Adjustable knobs
- the hero: a neutral original character, or the member's logo as a pixel grid (max about 24x16 cells, 4–6 deep, 600–1,500 cubes)
- the word: `?word=` (Latin caps, digits, dot, space)
- palette → brand colour for the cubes (keep the paper cyc)
- pace: 96 BPM default; 120 BPM gives an 8 s loop
- aspect: 16:9 / 9:16 / 1:1
- Anything outside these knobs changes the style. Say so, and suggest the closer catalog style instead (M-40 for a glossy single product, M-39 for a low-poly world).

## Pitfalls
- **The Claude mascot in a member version.** It belongs to Anthropic: default to a neutral original character or the member's logo.
- **Merging the cubes into one smooth body.** For this style the gaps and bevels are the point (the round-2 "one smooth body" rule does not apply here).
- **A key light from the front.** The cast shadow hides behind the figure. Put the key at the side (about (−24, 30, 5)) so the shadow falls beside it.
- **A cyc built by hand with the wrong winding.** It gets back-face culled, and the clear colour (the same paper hex) hides the bug. If a floor pixel reads exactly the paper hex, the floor isn't there.
- **`shadow.camera` bounds set without `updateProjectionMatrix()`.** You get no shadow and no error.
- **Black eye cubes with clearcoat and full environment.** They turn grey. Use no clearcoat and envMapIntensity 0.2.
- **Eye cubes that fall straight down.** They would pass through the cubes above the socket. Swoop them in from the front (z = front + 12τ), so they arrive moving horizontally.
- **Dead air between the break and the rain.** Lower gravity (160 → 110) so the rows enter the frame as the word leaves; the rows' shadows cross the floor first.
- **A fixed hidden height.** In 9:16 the word framing sees 52 units up, against 28 in 16:9. Compute it from the camera.
- **Motion blur on the blink.** Hold discrete states (blink, eye glances) at the frame time for all subframes.
- **A loudness shortfall.** A mix of dense short transients sits about 1 dB under target after the limiter; add a gentle compressor rather than raising the ceiling.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-41 (Cube Build) מהקטלוג, עם התבנית three.
פורמט: [16:9 / 9:16 / 1:1], 10 שניות לופ חלק, 60fps, 96 BPM (פעמה = 75 פריימים).

=== BRAND (להחליף) ===
גיבור: [דמות פיקסל ניטרלית (ברירת מחדל) / הלוגו שלי כגריד פיקסלים: <קובץ הלוגו>] — לא דמות של מותג אחר.
צבע הקוביות: [HEX של המותג, לדוגמה D97757]
המילה: [שם המוצר / גרסה / תאריך, באותיות לטיניות גדולות, ספרות ונקודה — פרמטר ?word=]
=== END BRAND ===

לוק: סטודיו נייר חם F5F0E8 עם קוב רך, אור צד רך וצל מטיל אמיתי על הרצפה. כל קובייה היא קופסה מבריקה נפרדת: בבל 6%, רווח דק בין קוביות, clearcoat 1. עיניים ופרטים קטנים ב-0F0F0F בלי clearcoat. בלי HUD, בלי טקסט: המילה בנויה מאותן קוביות (פונט פיקסל 5x7 מודגש, גובה כפול).
תנועה: נפילה בכבידה אמיתית (g 110), כל קובייה נוחתת עם קפיצה קטנה; קפיצים לפי יחס ריסון; פיצוץ במסלולי Hermite; טשטוש תנועה רק על תנועה רציפה.
מבנה: פעמות 1–4 שורות של 20 קוביות נופלות ובונות את הגיבור מלמטה למעלה, קוביית העין האחרונה נוחתת על פעמה 4 והוא ממצמץ; פעמה 5 תנועה קטנה; פעמה 6 רעד ואז כל הקוביות עפות; פעמה 7 הן נוחתות כמילה (טריקה); פעמה 8 המילה נשברת למעלה וחוזרת כגשם של שורות — פריים 600 שווה לפריים 0 במיקום ובמהירות.
9:16: מסגור מחדש (לא חיתוך): הגיבור ברוחב 84% עם השמיים מעליו, המילה בשורות.
סאונד: טיק פלסטיק לכל שורה שנוחתת (מטפס בגובה), קלאק כהה לעיניים, בליפ למצמוץ, רעשן לרעד, טריקה למילה, וווש הפוך לשבירה; קיק רך על כל פעמה ופד נמוך; כל מכה בשיא פריים אחד אחרי התמונה; מאסטר ל-‎-14 LUFS ומתחת ל-‎-1 dBTP; לופ של הסאונד ב-2 סיבובים.
מסירה: final.mp4, final-web.mp4 (פחות מ-25MB), final-9x16.mp4, final.gif ל-X (24fps עם טריק 40/50ms, עד 350 פריימים, גובה עד 1080, פחות מ-15MB).
כללים: דמות מקורית או הלוגו שלי בלבד, דף פריימים ורצועות פעמות (5 פריימים סביב כל פעמה) לאישור לפני רינדור מלא, בדיקת התפר 599→0 בהפרש פיקסלים.
```

## Open TODO: the neutral default character
- Club versions need **a neutral default character**, and it does not exist yet. Design it (an original pixel character on the 20x13 grid, no brand), build it as the template's default hero in `builds/M-41/index.html`, and render the member sample with it.

## Before a club release (TODO)
- The reference build, its BRAND default and the sample use the Claude mascot (Anthropic's). For your own films swap in a neutral original character (or the member's own logo grid) as the hero.

## Sample
- Reference sample: `assets/styles/samples/M-41.mp4` (+ `M-41.jpg`), the lab film with the Claude mascot (a lab film). Build: `assets/styles/builds/M-41/` (`index.html`, `sound/`, `tools/` incl. `beats.sh`, `finish.sh`, `gifdelay.py`, `avcheck.py`). Lab record: `D:/motion 2.0/lab/prod/A-cube-drop/` (`LAB.md`, `PROMPT.md`, `FOLLOWUPS.md`, `final-9x16.mp4`, `final.gif`).
