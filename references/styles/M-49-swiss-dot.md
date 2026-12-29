# M-49 · Swiss Dot Reel · הנקודה השוויצרית

**Category:** Motion graphics & type · **Mode:** code only · **Difficulty:** ●●○ · **Template:** `blank` (start from the reference build `M-49/index.html` (not shipped in this public repo; the recipe here is complete)) · **Cost:** $0 · **Time:** 30–45 min (two formats, two renders) · **Native:** 16:9, recomposed 9:16 from the same page (`?ar=9x16`)

**Upgrade of M-17 Swiss Kinetic Type.** Use M-17 when the piece is type only. Use M-49 when the piece explains *how* something moves, behaves or is measured: the one dot turns every idea into a small graph you can read.

**Use it for (members):** a "three rules / three tips" reel, a lesson hook that teaches one technique, a feature reveal with a number in it, a weekly reel with a stat. Ends on a practical or signature line held ≥2.5 s, then the Sparta closer. Also good for: launch numbers, before/after metrics, "how we work" posts.

## What M-49 adds over M-17
- **One protagonist: a single signal-red dot.** In M-17 red is a rule-break circle that sits still. In M-49 the dot is the eye's guide: it starts as the title's full stop, hops to every graph and ends as the full stop of the last line. The viewer follows one thing for the whole film.
- **Motion that explains itself.** Every move the dot makes is drawn as its own easing graph while it makes it: x is time, y is the eased value, one bead per frame, so the bead spacing *is* the velocity. Spring overshoot is computed from ζ and frequency, not typed (`+25%` at ζ 0.4).
- **Squash and stretch as numbers** on the dot (anticipation 1.22x0.80 for 6 frames, landing 1.30x0.76 springing back at ζ 0.45, 4 Hz, stretch only above 900 px/s).
- **A halftone inversion.** The ground turns from ivory to ink by a wave of swelling grid dots that grows out of the dot, instead of M-17's colour-field wipe.
- **A mono data layer.** Space Mono frame rulers (one tick per frame), readouts that type on, a frame counter. M-17 has no data layer.
- **Studio finish.** In-page motion blur (12 subframes over a 0.45-frame shutter, float accumulation in linear light) at 2x, Lanczos down, grain at mux. M-17 renders at 30 fps without blur; M-49 is 60 fps.
- **Sound from the picture.** The graphs are sonified: a sine follows each curve, so the spring is heard overshooting and settling.

## Look
- Palette: ivory ground F5F3EE (first two thirds), ink ground 111111 (after the inversion), the one dot E63B2E and nothing else red; secondary E8E4DD for grid dots on ink. Greys only as ink/ivory alpha. Flat: no gradients, 3D or shadows.
- Texture & drawing: a dot grid (48 px pitch, 1.6 px, ink 16%) that drifts 6 px/s; a 2 px header rule with mono labels; graph axes 3 px; dashed target line; beads 4 px.
- Type: Latin labels **Space Mono 400/700** · Hebrew display **Secular One** (title 260, heads 150) · signature **Karantina 700** (290 at 16:9, 270 at 9:16 so the first line clears the 60 px margin; display only) · Hebrew text **Heebo 500/700**. Never Assistant.

## Hebrew type & RTL
- Hebrew blocks anchored right (x 1824 at 16:9, x 940 at 9:16), hierarchy from the top right: rule number, two-line head, sub.
- Numbers inside Hebrew lines are LTR runs (`SM.runsRTL`, words grouped so Hebrew stays one run). Graphs, rulers and readouts are LTR like numbers, and live in their own half of the frame.
- The dot as a full stop sits at the left end of the last Hebrew line (measured from the real glyphs, 0.07 em gap). Don't put a period after a number at the end of a Hebrew line: "בפריים 24." draws the stop between the number and the word.
- Gershayim ״ (U+05F4), not ASCII quotes, for quoted words; Secular One and Heebo both carry it.

## Motion
- Eases & acting: exact curves with numbers on screen (easeOutCubic 0.4 s, spring ζ 0.4 2.5 Hz, hold + easeOutExpo F12 to F24). Rows rise in masks (outExpo 18 f, 5 f stagger) and leave up (inExpo 14 f). Dot hops: easeInOutCubic horizontally under a parabolic lift.
- Frame rate: 60 fps.
- Camera: none, the grid is the camera (slow drift). State changes are hard.
- Signature transitions: the dot hop with motion blur; beads collapsing from the origin outward; the halftone wave.

## Structure (14–15 s + 3.6 s closer)
1. 0–1.0 s: kicker + title with the dot as its full stop (frame 0 finished)
2. three rules × ~3.2 s: head + sub on the right, the dot traces that rule's curve on the left
3. the inversion (halftone wave out of the dot) before the last rule
4. the signature line rises to the dot, which is already waiting as its full stop; hold ≥2.5 s
5. the Sparta closer

## 8–10 s catalog cut
- 0–1 s title with the dot · 1–7 s two rules × 3 s (one spring, one ease) · the inversion on 7 · 7.5–10 s the end line with the dot as the stop, held ≥1.5 s.

## Numbers
- 16:9: margins 96, header rule y 124, graph origin (200, 860), 760 × 420; text column right of x 1080. 9:16: margins 60, header y 300, graph origin (130, 1400), 800 × 380, everything inside x 60..960, y 250..1500.
- Dot radius 20 px (9:16: 22). Grid pitch 48. Target line dashed 10 on / 8 off.
- Beat grid 120 BPM; landings on beats (1.5, 5.0, 8.0, 11.5).

## Sound
- Voice: none.
- Music: a soft dry knock on the beats; a low A minor pad from the inversion, resolving to A major on the last landing, gone before the closer.
- SFX: brand family only (tick, click, chime, whoosh, pop, bloom); a sine that follows each curve (330 Hz × 2^value); a tick per bead.
- Two real silences (master gain closed), before the inversion and before the end line. Master −14 LUFS, true peak ≤ −2 dBTP, mux straight to AAC.

## Build recipe (proven in the lab)
- Canvas 2D drawn per subframe, accumulated in WebGL2 RGBA16F in linear light (the 2D accumulation in contract.md). Type, readouts and counters from the frame time; the dot, beads, grid and wave from the subframe time.
- Each rule is data: `{ tin, t0, dur, n (frames), y(u), out, readout }`. The dot's position during a trace is `(gx(u), gy(y(u)))`; beads are the curve at `k/n`. Sound reads the same list (`window.EVENTS`).
- Measure the full-stop positions after fonts load; the dot's hops use them.
- Halftone wave: radius = lerp(1.6, 0.76 × pitch, k^1.6), k = clamp((front − distance) / 300); switch the ground when the front has passed the farthest corner. Colour anything that must stay readable (header, counters) by the wave at its own position.
- Batch the grid into one `Path2D` per state (900+ arcs per subframe).
- 9:16 closer = the 16:9 stage scaled 1.778 about the centre (exactly the kit's 9:16 crop).

## Adjustable knobs
- palette → brand colours (one ground, one voice, one action colour for the dot only)
- the three curves (any ease or spring; the readout and overshoot follow the numbers)
- pace: 2.6 / 3.2 / 4 s per rule
- aspect: 16:9 / 9:16
- copy: all on-screen text is URL parameters
- Anything outside these knobs changes the style: say so and suggest M-17 (type only) instead.

## Pitfalls (from the lab)
- Velocity stretch on a tracer: the dot moves at the constant speed of the time axis, so a plain `1 + speed/k` stretch makes it an ellipse for the whole trace. Stretch only above ~900 px/s.
- The dot must never cross type: land it first on the empty spot, then raise the line to it.
- Inversions by wave: any element coloured once per frame vanishes where the wave hasn't reached it yet (or already has). Colour per piece.
- Don't hide the graph at the start of the wave; let the wave swallow it (ink on ink).
- A marker that drops "from the curve to the axis" has zero length where the curve is on the axis; drop markers from the target line.
- Readouts next to the Hebrew sub read as part of the text block; keep them under the frame ruler.
- Sync checks: quiet bead ticks one frame from a loud hit get measured as the neighbour; skip masked ticks instead of moving the window.
- Silences need the master gain closed, or a long bloom rings through them.
- Hebrew display only in Suez One / Karantina / Secular One, text in Rubik / Heebo / Alef, never Assistant; titles never start with a dot or neutral character.

## Director prompt (copy for members)

```
תשתמשו בסקיל motion-studio בסגנון M-49 (Swiss Dot Reel), שדרוג של M-17.
פורמט: 16:9 וגם 9:16 מאותו עמוד (?ar=9x16), 60fps, [14–15] שניות + הקלוזר.

BRAND (להחלפה)
GROUND [F5F3EE] בשני השלישים הראשונים, [111111] אחרי ההיפוך · VOICE הצבע השני · ACTION [E63B2E]: רק הנקודה, שום דבר אחר לא באדום · SECONDARY [E8E4DD] לנקודות הרשת על רקע כהה.
TYPE: כותרות עברית [Secular One], שורת סיום [Karantina 700], טקסט [Heebo 500/700], תוויות ומספרים בגרפים [Space Mono]. בלי Assistant.
CLOSER: [הקלוזר של המותג], הכתובת [guyaga.club].

LOOK: גיליון שוויצרי. רשת נקודות 48 px, 1.6 px, 16%, זזה 6 px לשנייה. קו כותרת 2 px עם תוויות mono ומונה "01 / 03". מונה פריימים בפינה.
הנקודה: רדיוס 20 px. היא נקודת הסוף של הכותרת, קופצת לכל גרף, ומסיימת כנקודת הסוף של שורת הסיום. אנטיסיפציה 6 פריימים 1.22x0.80, נחיתה 1.30x0.76 עם קפיץ ζ 0.45 ב־4 הרץ, מתיחה רק מעל 900 px לשנייה.
הגרף: כל תנועה של הנקודה מצוירת כגרף ה־easing שלה בזמן אמת: x זמן, y הערך. חרוז אחד לכל פריים, קו 2.5 px, קו יעד מקווקו ב־1, סרגל פריימים על ציר x, readout ב־Space Mono מתחת לסרגל. אוברשוט של קפיץ מחושב מ־ζ ולא מוקלד.

מבנה:
0.0 פריים 0 גמור: כותרת משנה + כותרת עם הנקודה כנקודת סוף.
1.0 הנקודה קופצת לראשית הגרף, הכותרת יוצאת למעלה במסכות שורה, הצירים נמתחים.
שלושה כללים, כל אחד כ־3.2 שניות: מספר, כותרת בשתי שורות, משפט משנה (מימין), והנקודה מציירת את העקומה של הכלל (משמאל). [כלל 1: מספר + עקומה] [כלל 2] [כלל 3].
לפני הכלל האחרון: גל halftone יוצא מהנקודה והופך את הרקע לכהה.
סיום: הנקודה נוחתת קודם במקום הריק, ואז שורת הסיום [הטקסט שלכם] עולה אליה. החזקה של 2.5 שניות לפחות, ואז הקלוזר.

TYPE RULES: טקסט לא זז בזמן קריאה; עברית מעוגנת לימין; מספרים כרצף LTR; גרשיים ״ ולא מירכאות אנגליות; בלי נקודה אחרי מספר בסוף שורה עברית.
FINISH: Canvas 2D לכל תת־פריים, הצטברות ב־WebGL2 RGBA16F, 12 דגימות על shutter של 0.45 פריים, רינדור פי 2 והקטנה ב־Lanczos, גריין במיקס.
סאונד: knock רך על הביטים, סינוס שעוקב אחרי כל עקומה (330 הרץ × 2^ערך), tick לכל חרוז, pop על כל נחיתה, bloom על ההיפוך ועל שורת הסיום, שתי שתיקות אמיתיות. מאסטר ‎-14 LUFS.
אסור: גרדיאנטים, צללים, 3D, glow, עוד אלמנט אדום, חלקיקים, fade-and-slide-up, הכל נכנס בבת אחת, קו מפריד ארוך (em dash), סימני קריאה.
QA: סטילס 5 פריימים סביב כל ביט בשני הפורמטים; הנקודה לא חוצה טקסט; ב־9:16 הכל בתוך x 60..960, y 250..1500.
```

## Sample
- Reference sample: `assets/styles/samples/M-49.mp4` (+ `M-49.jpg`), topic "איך עובדים עם Claude: שלושה כללים", in Guy's brand. Build: `assets/styles/builds/M-49/` (`index.html` with every word as a URL parameter, `lib/motion.js`, `audio.mjs`, `master.py` + the closer sting, `beats.sh`, `finish.sh`). The 9:16 render is in the lab: `D:/motion 2.0/lab/styles/M-49-swiss-dot/final-9x16.mp4`.
