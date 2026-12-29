# M-47 · Voxel Mascot on a Timeline · קמע על ציר הזמן

**Category:** 3D character & lessons · **Mode:** code only (three.js) · **Difficulty:** ●●○ · **Template:** `three` · **Cost:** $0 · **Time:** 60–90 min with renders (HQ 4K, 16 samples: about 25 min per language on a shared RTX 3090)

**Best for (members):** teaching. A lesson opener or explainer insert where a character acts out a list of ideas one by one and each idea lights on a checklist on the exact frame it happens: animation principles, the steps of a method, "5 rules of X". Also good for: course trailers, a skill or tool walkthrough told as "watch it do each step", a looping hero for a lesson page.

## Look
- Palette: a white miniature studio. Cyc F4F2EE, slab FBFAF8, timeline cells EFEEEA, ink 0F0F0F, hero D97757 (brand), one signal colour FF6A2B for keyframes, playhead and the lit checklist diamonds.
- Set: a floating white slab whose top is a motion-tool timeline (ruler with frame numbers, 3 tracks of cells, 5 keyframe diamonds). Three lights on stands sit on the slab and click on as the film opens: a key softbox front right, a small rim strip behind the ruler, a top spot hung from a high boom.
- Hero: the Claude mascot as ONE smooth glossy toy (the round-2 body), 20x13 pixel proportions, recessed eye sockets, clearcoat. Never a grid of visible cubes.
- Type: Latin **Geist Mono 500/400/700** · Hebrew **Rubik 500/400** with numbers in Geist Mono as LTR runs. Checklist 32 px, note 28 px, frame tag 28 px+.

## Hebrew type & RTL
- `?lang=he` switches the label set, puts the checklist top right with `dir="rtl"`, and **mirrors the 3D picture** (a CSS `scaleX(-1)` on the WebGL canvas only, the HUD is never mirrored), so the timeline, the hops and the arc all run right to left. The ruler numbers and the frame tag are drawn pre-mirrored in their canvases so they read correctly after the flip.
- Hebrew labels in Rubik (never Assistant); numbers inside notes are `<bdi>` LTR runs in Geist Mono (`[1.2 × 0.75]` in the note string).
- The checklist row order in RTL is built explicitly (text, number, diamond in an LTR flex row, right-aligned), not left to `direction: rtl` on a flex row.

## Motion
- Eases & acting: every move written as frames and scales. Crouch 14 frames to 1.2x0.75 (anticipation), stretch 0.85x1.28 at takeoff, squash 1.25x0.7 on landing, spring back at damping 0.55 / 3.2 Hz, arms and legs on closed-form damped springs driven by the body's velocity changes (arms 2.2 Hz / 0.22, 4 frames late; legs 3 Hz / 0.35, 6 frames late), one 360 degree flip along a dotted arc 3.5 high.
- Frame rate: 60 fps, 144 BPM so one beat = 25 frames and every landing is on a beat.
- Camera: one continuous Hermite move: wide on the whole set while the lights click, a tracking medium for the hops (hero a third of frame height, kept right of the label block in EN and left of it in HE), wide for the arc, 4% punch on the flip landing, back to the opening wide for the loop.
- Signature transitions: none. The lights clicking on (3-frame flicker) and snapping off are the bookends; the checklist lights row by row.

## Structure (15 s loop, 900 frames)
1. 0–62: three lights click on, the hero's eyes glance at each one (frame 0 is the composed lights-off set at ~70% grey).
2. 133–625: four hops diamond to diamond; the checklist lights 01 at the first crouch (133), 02 at the stretch (297), 03 when the limbs trail (453), 04 when the arms settle (635); each landing lights its diamond and ripples the cells.
3. 650–775: the dotted arc draws in (05 ARCS lights at 650), deep crouch, flip back to diamond 1 while the playhead rewinds under it.
4. 775–875: settle, look to the lens, blink at 840; snap off at 875 into the frame-0 state.

## 8–10 s catalog cut
- 0–1.0 s lights click on (wide) · 1.0–6.0 s two hops with labels 01 and 02 · 6.0–8.0 s the flip along the arc (05) · 8.0–9.0 s landing, blink, snap off. Drop hops 3 and 4 and set `LABEL_F`/`HOPS` to match.

## Numbers
- 1920x1080 (`?hq=1` → 3840x2160, 16 sub-frames for motion blur over a 0.45-frame shutter, depth of field and a jittered key for soft shadows), downscaled with lanczos.
- Checklist at 96 px from the edge, 78 px from the top, 54 px rows. Nothing in 3D may cross the block: the tracking target is the hero's smoothed x (13 samples 8 frames apart) offset 0.9 away from the label side, target height 1.5.
- Hero colour measured on the lit front face: albedo = D97757 × 0.86 under a FFE0C2 key at 3.6 + hemisphere 1.9.
- Lit keyframes are emissive only (black albedo, FF6A2B emissive 1.0) so they read FF6A2B under any light; bloom threshold 2.2 (only the softbox, lamp and playhead bloom).

## Sound
- Voice: none (or a short narrator line per principle, aligned to the label frames).
- Music: 144 BPM, F major, pad voices that follow each light's flicker, kick + bass on the beat and shaker 8ths from the first landing, resting during the flip.
- SFX: light clicks, rubber creak on each crouch, upward swish on takeoff, rubber squash on landing (pitched by the squash), a bell ping per label (A5 C6 D6 F6 A6), dot ticks while the arc draws, flip whoosh, blink blip. Every hit peaks 1 frame after its picture.
- Master once to −14 LUFS / −1.5 dBTP on a 3-loop copy, keep the middle loop, mux straight to AAC (no second loudnorm).

## Build recipe (proven in the lab test)
- template `three`; one HTML file, three.js 0.160.0 via importmap. Every state is a function of the frame: `path(f)` for the hero, `springResp(f, comp, zeta, hz, lag)` for limbs (a convolution of the damped-spring impulse response with the body's velocity changes over the last 1.6 s, so follow-through is closed-form and the loop wraps).
- Discrete states (eyes, lit diamonds, light clicks, the HUD, the tag number) are read from the frame number, never blurred; continuous motion is blurred across the sub-frames.
- The HUD is DOM over the canvas (crisp, bidi-safe); the frame tag is a depth-tested 3D card so the hero passes in front of it.
- Hero body: RoundedBoxGeometry per region (body 14x10x8, arms, legs), eyes cut with a fragment discard + a BackSide socket box (see round-2 gotcha).
- Start: copy the reference build `M-47/index.html` (not shipped in this public repo; the recipe here is complete), edit the schedule block (`HOPS`, `LABEL_F`, `ARC0/FL`) and the label sets.

## Template parameters
| Param | Default | Does |
|---|---|---|
| `lang` | `en` | `he` = Hebrew labels, RTL checklist top right, mirrored picture |
| `labels` | the 5 principles | `a|b|c|d|e`, `{&}` puts an accent ampersand |
| `notes` | the 5 numeric notes | `a|b|c|d|e`, `[x]` wraps a number as an LTR run |
| `hero` | `D97757` | mascot colour (hex, no #) |
| `accent` | `FF6A2B` | keyframes, playhead, lit diamonds |
| `mirror` | follows `lang` | force the mirrored picture on or off |
| `t`, `hq`, `spp`, `play` | | freeze a frame, 4K, sub-frames, real-time preview |

## Adjustable knobs
- palette → brand colours (keep the white set and one signal colour)
- the label list and notes (3–5 items fit the checklist; more needs a second column)
- pace: hop spacing 150 frames (calm) to 100 (punchy); keep landings on the beat
- aspect: 16:9 native; 1:1 works by moving the checklist and pulling the camera back to 44 units
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead.

## Pitfalls (from the lab)
- Point lights near lit pads make hot spots that read as glow orbs; a playhead point light did too. Make lit pads emissive and drop the extra lights.
- A low bloom threshold on a white set turns the whole frame into peach haze. Threshold above the brightest lit surface (2.2 here).
- A spot key only lights a wedge of a white cyc; widen it to ~1.2 rad and give the cyc a little emissive tied to the key's click, or the "white" studio reads grey.
- Every light stand eventually crosses a corner label block in a tracking shot. Hang the top light from a high horizontal boom and keep the rim strip low behind the ruler.
- DOM tags drawn over the 3D sit on the hero's head; use a depth-tested 3D card for anything that lives in the set.
- Landing ripples push timeline cells through the keyframe pads; mask the ripple near the pads.
- Small limb principles (overlap, follow-through) don't read at 1:1 values; push them 70–90% past "correct" (arm gain 1.7, leg 1.9).
- Hebrew: mirror the picture rather than re-blocking the set; draw text that lives inside the mirrored canvas pre-mirrored.
- No em dashes, no exclamation marks, Hebrew never in Assistant.

## Directed prompt (lab, English: GOAL / OUTPUT / … / QA, swap the BRAND block)

```
BRAND
  hero: the Claude mascot, D97757, 20x13 pixel proportions (body 14x10, arms 3x2, legs 2x3 at x 4/7/11/14, eyes 2x3 at (6,3) and (12,3))
  accent: FF6A2B · ink 0F0F0F · paper F4F2EE
  latin type: Geist Mono · hebrew type: Rubik
  labels (5): ANTICIPATION | SQUASH & STRETCH | OVERLAPPING ACTION | FOLLOW-THROUGH | ARCS
  notes (5): 14-frame crouch · 1.2 × 0.75 | up 0.85 × 1.28 · down 1.25 × 0.7 | arms trail 4 frames · legs 6 | arms settle · 2.2 Hz · damping 0.22 | one dotted arc · 3.5 high
  hebrew labels: ציפייה | מעיכה ומתיחה | פעולה חופפת | המשך תנועה | קשתות
END BRAND

Use the motion-studio skill, catalog style M-47 (Voxel Mascot on a Timeline), template three.
GOAL: a lesson-friendly 3D loop where the BRAND hero acts out the BRAND labels one by one on a miniature studio set whose floor is a motion-tool timeline; each label lights on the exact frame its move happens.
OUTPUT: one HTML file, three.js 0.160.0 via importmap. 1920x1080 (?hq=1 = 3840x2160), 15 s at 60 fps = 900 frames, frame 900 = frame 0. renderAt(t) draws any frame from t alone; DUR/W/H/render/READY for render.mjs; seeded random only; ?t= freezes; ?lang=he for Hebrew (RTL checklist top right, picture mirrored with CSS on the canvas only).
TIME (144 BPM, one beat = 25 frames, landings on beats): lights click on at 12, 37, 62 (3-frame flicker each, eyes glance at each). Hops diamond 1→5: crouch 133/283/433/583, takeoff +14, landing 175/325/475/625. Crouch 1.2x0.75, stretch 0.85x1.28, 28 frames of air 1.2 high, squash 1.25x0.7, spring damping 0.55 at 3.2 Hz. Arms: damped spring 2.2 Hz / 0.22, 4 frames late; legs 3 Hz / 0.35, 6 frames late; gains pushed so both read. Each landing lights its diamond (emissive) and ripples the cells 0.08 high (not under the diamonds). Playhead at constant speed crosses each diamond on its landing frame, with a depth-tested frame tag. Arc 650–690: 24 dark dots draw in from above the hero's head. Flip: crouch 697–715 to 1.3x0.65, 360° along the arc 3.5 high, land on diamond 1 at 775 while the playhead rewinds; dots are eaten as it passes. Hold, look to the lens, blink at 840; snap everything off at 875.
LABELS: checklist top left (top right in Hebrew), 32 px, inactive 6B675F, each row turns 0F0F0F and fills its accent diamond on frames 133, 297, 453, 635, 650; under it a 28 px note with the move's numbers, swapped when the next row lights.
SET: F4F2EE cyc; floating white slab 14.6 x 5.8 x 0.35 with a soft floor shadow; ruler with frame numbers every 60; 3 tracks of EFEEEA cells; 5 white keyframe diamonds with ink rims 2.4 apart. Key softbox front right, a low rim strip behind the ruler, a top spot on a high horizontal boom.
HERO: one smooth glossy toy, never visible cubes: each region one rounded box (bevel 0.45 px) sunk into the body, recessed eye sockets, clearcoat 1 / 0.15, colour measured on the lit face to the BRAND hex.
CAMERA: FOV 20, 23–27° elevation. Wide on the set for the clicks, tracking medium for the hops (hero ≥ a third of frame height, always on the far side from the labels), wide for the arc, 4% punch on the landing, back to the opening wide. Nothing ever crosses the label block.
POST: 16 sub-frames of motion blur (0.45-frame shutter), depth of field on the hero, jittered key for soft shadows, bloom only above 2.2, 10% vignette, dither, grain 2 at mux.
SOUND: synthesized Web Audio, 144 BPM F major; pads follow each light; kick+bass on beats from 175, rest during the flip; clicks, crouch creaks, takeoff swishes, landing squashes, a ping per label, dot ticks, flip whoosh, blink blip, each 1 frame after its picture; master once to −14 LUFS.
BAN: purple/blue gradients, glow orbs, lens flares, decorative particles, everything fading in at once, centred-everything layouts, text that moves while being read, spinning turntables, visible voxel seams, em dashes, exclamation marks.
QA: beat strips (5 frames around every event); each label frame shows its move; lit face within 10 per channel of the hex; landings touch their diamond on the frame; Hebrew checked on stills.
```

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-47 (Voxel Mascot on a Timeline / קמע על ציר הזמן) מהקטלוג, עם התבנית three ועם assets/styles/builds/M-47/index.html כנקודת התחלה.

=== BRAND (להחליף) ===
גיבור: [הקמע שלכם בפרופורציות פיקסל 20x13] בצבע [#D97757] · מבטא: [#FF6A2B] · דיו [#0F0F0F] · נייר [#F4F2EE]
פונטים: לטינית Geist Mono · עברית Rubik
5 תוויות: [ציפייה | מעיכה ומתיחה | פעולה חופפת | המשך תנועה | קשתות] (?labels=)
5 הערות עם המספרים: [כריעה של 14 פריימים · ‎1.2 × 0.75 | ...] (?notes=, [x] = מספר כרצף LTR)
=== END BRAND ===

מטרה: לופ תלת-ממדי לשיעור, שבו הגיבור מדגים את התוויות אחת אחרי השנייה על במת מיניאטורה שהרצפה שלה היא ציר זמן של תוכנת אנימציה; כל תווית נדלקת בדיוק בפריים שבו התנועה שלה קורית.
פורמט: 1920x1080 (?hq=1 = 3840x2160), 15 שניות ב-60fps = 900 פריימים, פריים 900 = פריים 0; ‎?lang=he לעברית (רשימה מימין למעלה, RTL, התמונה במראה עם CSS על הקנבס בלבד).
זמן (144 BPM, ביט = 25 פריימים, נחיתות על ביטים): שלושה אורות נדלקים ב-12, 37, 62 (הבהוב של 3 פריימים, העיניים מציצות לכל אחד). ארבע קפיצות בין יהלומים: כריעה 1.2x0.75, מתיחה 0.85x1.28, 28 פריימים באוויר, מעיכה 1.25x0.7, קפיץ ריסון 0.55 ב-3.2 הרץ; ידיים 4 פריימים מאחור (2.2 הרץ / 0.22), רגליים 6 (3 הרץ / 0.35), עם הגברה כדי שיקראו. כל נחיתה מדליקה את היהלום שלה (אמיסיב בלבד). קשת מנוקדת, כריעה עמוקה וסלטה של 360° בגובה 3.5 חזרה ליהלום 1 בזמן שראש ההקרנה חוזר אחורה. מצמוץ ב-840, הכל כבה ב-875.
תוויות: רשימה למעלה משמאל (מימין בעברית), 32px, כל שורה נדלקת בפריים של התנועה שלה, ומתחתיה הערה של 28px עם המספרים.
במה: רקע F4F2EE, לוח לבן צף עם סרגל פריימים, 3 מסלולים ו-5 יהלומים; softbox מפתח קדימה-ימין, פס rim נמוך מאחורי הסרגל, ספוט עליון על בום גבוה.
גיבור: צעצוע אחד חלק ומבריק, בלי תפרים של קוביות; שקעי עיניים; צבע הפנים נמדד בפיקסלים מול ה-hex.
מצלמה: FOV 20, רחב בזמן שהאורות נדלקים, מעקב בינוני לקפיצות (הגיבור לפחות שליש מגובה הפריים, תמיד בצד הרחוק מהתוויות), רחב לקשת, פאנץ' של 4% בנחיתה, חזרה לרחב הפתיחה. שום דבר לא חוצה את בלוק התוויות.
גימור: 16 תת-פריימים של motion blur, עומק שדה על הגיבור, צללים רכים מאור מרוצד, בלום רק מעל 2.2, גריין במיקס.
סאונד: Web Audio מסונתז, 144 BPM, פה מז'ור; קליקים, חריקת כריעה, ווש המראה, מעיכה בנחיתה, פינג לכל תווית, מצמוץ; כל מכה פריים אחד אחרי התמונה; מאסטר אחד ל-‎-14 LUFS.
אסור: גרדיאנטים סגולים/כחולים, כדורי זוהר, לנס פלייר, חלקיקים, הכל נכנס בבת אחת, טקסט שזז בזמן קריאה, פטיפון מסתובב, תפרים של קוביות, מקפים ארוכים, סימני קריאה.
QA: רצועות ביט (5 פריימים סביב כל אירוע); כל תווית מראה את התנועה שלה; הפנים בטווח 10 לערוץ מה-hex; עברית נבדקת על סטילס.
```

## Before a club release (TODO)
- The reference build, its BRAND default and the sample use the Claude mascot (Anthropic's). For your own films swap in a neutral original character (or the member's own logo grid) as the hero.

## Sample
- Reference sample: `assets/styles/samples/M-47.mp4` (+ `M-47.jpg`, English). A Hebrew version renders with `?lang=he`. Build: `assets/styles/builds/M-47/` (`index.html`, `audio.mjs` reading `window.SCHED`, `measure.py`, `beats.sh`). Reference: flxrnc, Experiment 2.
