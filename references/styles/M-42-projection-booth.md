# M-42 · Projection Booth · תא ההקרנה

**Category:** 3D character film · **Mode:** code only (three.js) · **Difficulty:** ●●● · **Template:** `three` (start from the reference build `M-42/index.html` (not shipped in this public repo; the recipe here is complete)) · **Cost:** $0 · **Time:** 40–60 min (about 7 min of HQ render on an RTX 3090)

**Use it for (members):** course or lesson launch ("the character steps out of the lesson"), feature reveal on your own product screens, webinar opener, milestone. The piece ends on a practical layer (course title on the screen, then the closer) held ≥ 1.5 s. Also good for: a "behind the scenes" brand moment, any story where something on a screen becomes real.

**Best for:** turning three real screenshots (a site, an app, a lesson) into a cinematic 16 s story with a cube character that leaves the screen. **Not for:** data-heavy explainers, anything with more than one line of on-screen text, vertical-first content (works in 9:16 only with a recomposed camera).

## Look
- Palette: a dark, clean booth (walls 151110, floor 2A1A12, teal velvet 1F4F55, brass B48A4C, tungsten FFB070 practicals); the character in its brand hex (D97757 for Claude), eyes 0F0F0F; the title card paper F5F0E8 / ink 17120F with one brand-colour rule.
- Texture & drawing: the projector beam is ray-marched against the projector's own shadow map, so the beam carries the picture's colours and every occluder's silhouette; dust only inside the shaft. A film strip on the bench carries thumbnails of the actual frames.
- The character: **Cube Claude**. 20x13 grid (body 14x10, arms 3x2, legs 2x3, eyes 2x3), 6 cubes deep = 1,056 cubes. Each cube is its own glossy bevelled box: RoundedBox with a 6% bevel, a hairline gap (cube = 0.955 of the pitch), clearcoat 1 / 0.12. The visible grid IS the style. Eye cubes on their own material with env 0.06 so they stay black.
- Type: Hebrew **Secular One** on the screen (lining digits for "10"), right-anchored; closer in Secular One + Heebo 700 as shipped. Latin, if any: a neutral grotesk.

## Hebrew type & RTL
- Hebrew: **Secular One** for the projected title (Suez One's old-style digits read badly on "10 ימים"), Rubik / Heebo for any supporting line; never Assistant (references/hebrew-type.md). `ctx.direction = 'rtl'`, right-aligned; numbers stay inside the RTL line and read correctly ("10 ימים 10 סקילים").
- The title sits on the projected canvas: right-anchored at 150 px from the right edge, baseline at 47% of the frame height, fitted to 80% of the width, so the character's shadow (bottom ~10% of the screen) never touches it.

## Motion
- Eases & acting: cubes move as individuals. Push-out one row every 70 ms with outBack over 0.24 s; burst within 0.10 s; per-cube cubic Bezier arcs with 1–2 full tumbles (identity at both ends); re-stack bottom row first over 0.6 s, each cube pops 0.5 cube as it lands. Body acting = squash about the feet with damped wobbles (zeta 0.5, 3 Hz); eyes are discrete pixel states held for the whole frame.
- Frame rate: 60 fps. Motion blur by accumulation (16 samples, 0.45-frame shutter opening at t, never across a cut), Halton jitter, 2x render downsampled.
- Camera: hard cuts between 5–6 directed shots; one tracking shot that follows the swarm's centroid (the centroid turns into the character as it lands, so the shot settles by itself).
- Signature transitions: the projected picture freezes dead (clatter, reels and flicker all stop on one frame); the screen hard-cuts to the title as the projector restarts.

## Structure (16 s + closer)
1. 0–3.1 s booth: projector side-on with both reels whole, pan along the beam to lesson frame 1
2. 3.1–5.6 s lesson frame 2 from the seats; the sprite points at the content
3. 5.6–8.5 s lesson frame 3; freeze at 6.6; the frozen sprite blinks; cubes push out row by row
4. 8.5–10.35 s burst and flight; re-stack on the film strip
5. 10.35–12.75 s the character looks at the lens, nods, blinks, turns to the screen
6. 12.75–16.0 s over the shoulder; 13.0 the screen cuts to the title; the strip carries the character toward it
7. 16.0–19.6 s the Sparta closer

## 8–10 s catalog cut
- 0–1.6 s lesson frame 3 already on screen (from the seats) · 1.6 s freeze · 1.9–2.9 s push-out · 3.0–4.4 s burst and re-stack · 4.4–5.8 s look at the lens + turn · 5.9 s title cut, held to 8.5 s · closer optional.

## Numbers
- World: 1 cube = 0.06 m; character 1.2 x 0.78 m = its 2D size on a 7.2 x 4.05 m screen (one world scale).
- Projector lens at y 2.40 (screen centre y 3.3, 10.45 m away); spot with decay 0; the spot `map` frustum 16:9 via `shadow.mapSize` 2048x1152.
- Character height on screen 36–55% of the frame at key moments, never more.
- Hero key (rides with the camera, from camera-right and above): 3.5 with albedo = 0.9 x hex / key colour; OFF while the character is on the screen.
- Bloom threshold 2.8 (only the lamp blooms; clearcoat highlights must not star).
- HQ: 3840x2160, 16 samples, `--workers 2`: about 0.35 s/frame wall on a shared 3090.

## Sound
- Voice: none.
- Music: a quiet saw pad under the lesson frames, cut dead on the freeze; one major chord on the title.
- SFX: projector hum + claw clatter read from the film position (stops with the freeze, restarts with the title), rising pentatonic pops per pushed row, burst whoosh + thud, a rain of clicks for the re-stack (one per frame, louder with more cubes, pitch rising with the rows), thuds on landings.
- Master to −14 LUFS once, true peak under −2 dBTP, AAC straight in the mux; hits peak 1 frame after the picture (measured).

## Build recipe (proven in the lab film; code in `assets/styles/builds/M-42/`)
- Start from `assets/styles/builds/M-42/index.html`; swap the frames folder and the title by URL; the room, beam and projector are 01 v2's.
- Projector = a SpotLight whose `map` is a 2D canvas redrawn only at the frame time; patch `lights_fragment_begin` so outside the map is black.
- The 2D sprite lives on the projected canvas; the 3D cubes sit at the same world positions. While cubes push out, KEEP the sprite in the projection but draw the rows already out in a neutral key colour (EEE2D8): the cubes catch it and block it from the screen, so they land on the brand hex and leave their own shadow where the sprite was.
- One InstancedMesh for the body cubes, one for the eye cubes; every cube gets a matrix every subframe (zero-scale in the mesh it isn't using). 1,056 cubes x 16 samples is cheap.
- Precompute each cube's launch and landing transforms from the two body poses; flight = cubic Bezier + slerp + a full-turn tumble.
- Measure the face colour with a probe (7x7 px median at three front cubes) on the screen phase AND on the strip.

## Adjustable knobs
- lesson frames (`?frames=` folder: 01, 02, 03) and the title (`?title=`)
- character colour (brand hex; recompute albedo = 0.9 x hex / key)
- pace: freeze earlier/later, rows per second, flight time
- aspect: 16:9 native; 9:16 needs new camera keys (recompose, don't crop)
- room mood: velvet colour, practical warmth
- Anything outside these knobs changes the style: say so and suggest the closer catalog style instead (M-40 for a product, M-31 for a keynote).

## Pitfalls
- A camera-riding key light pools on the screen behind the character: switch it off while the character is near the screen.
- Removing the sprite from the projection as cubes come out leaves them lit by a dark page: they turn brown (6A3220). Keep the sprite, in a neutral colour.
- Orange light on an orange albedo is orange-on-orange (D45132): never project the brand colour onto the brand-coloured object.
- Reels framed from in front of the projector are always cropped: shoot them side-on, then pan.
- Tracking a swarm with a weight that fades out mid-shot loses the landing: track the centroid to the end.
- Clearcoat highlights over the bloom threshold make a star in the swarm: threshold above 2.5.
- The film strip carries real frame thumbnails; a running projector at 24 fps x 0.3 m pitch is 3.6 m/s, far too fast for a character standing on it. Run the strip slowly (0.3 m/s) and treat the gate's picture as time-driven.
- Hebrew text needs a font with Hebrew glyphs (check `FONT NOT LOADED`); titles must not start with dots; no weave on the title card (text never moves while read).

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-42 (Projection Booth / תא ההקרנה) מהקטלוג, עם התבנית three.
פורמט: 16:9, 16 שניות + סגירה, 60fps.
BRAND:
  דמות: [Cube Claude 20x13 / הדמות שלכם על אותה רשת], צבע [#D97757]
  פריימים לשיעור: [תיקייה עם 01, 02, 03: צילומי מסך 16:9 מהאתר / מהאפליקציה / מהקורס]
  כותרת על המסך: [10 ימים 10 סקילים]
  סגירה: [הסגירה של ספרטה, guyaga.club / הלוגו שלכם]
לוק: תא הקרנה כהה ונקי, קיר 151110, קטיפה 1F4F55, פליז, נורות טונגסטן. אלומת המקרן מחושבת מול מפת הצל של המקרן; אבק רק בתוך האלומה. הדמות בנויה מקוביות נפרדות: כל קובייה מבריקה עם שיפוע 6% ורווח דק, clearcoat, העיניים שחורות.
תנועה: הקוביות זזות כיחידים. שלוש תמונות שיעור על המסך, אחת לכל ביט; בשלישית התמונה קופאת, הדמות הדו-ממדית ממצמצת פעם אחת, והקוביות יוצאות מהמסך שורה אחרי שורה (שורה כל 70ms). פיצוץ, מעוף בקשתות מעל הכיסאות, והרכבה מחדש על פס הפילם, מהשורה התחתונה למעלה. הדמות מסתכלת למצלמה, מסתובבת אל המסך, והמסך חותך לכותרת.
מצלמה: חיתוכים חדים. פתיחה מהצד של המקרן עם שני הסלילים שלמים, פנורמה לאורך האלומה למסך; צילום מהכיסאות; דחיפה 3/4 אל הדמות בזמן היציאה; מעקב אחרי מרכז נחיל הקוביות; מבט אל הדמות על הפס (45–52% מגובה הפריים); מעל הכתף אל הכותרת.
טיפוגרפיה עברית: הכותרת ב-Secular One, מיושרת לימין, RTL, קו אחד בצבע המותג מתחת; לא זזה בזמן הקריאה; בלי Assistant.
סיום: הכותרת על המסך לפחות 2.5 שניות, ואז הסגירה.
סאונד: זמזום ונקישות מקרן שנעצרים בהקפאה וחוזרים עם הכותרת, פופים עולים לכל שורה, וושש בפיצוץ, גשם של קליקים בהרכבה, אקורד מז'ור על הכותרת; מאסטר ל-‎-14 LUFS.
כללים: צבע הפנים של הדמות נמדד בפיקסלים מול ה-hex (גם על המסך וגם על הפס); אור מפתח לא נשפך על המסך; דף פריימים לאישור לפני רינדור מלא; בלי מקפים ארוכים, בלי סימני קריאה.
```

## Before a club release (TODO)
- The reference build, its BRAND default and the sample use the Claude mascot (Anthropic's). For your own films swap in a neutral original character (or the member's own logo grid) as the hero.

## Sample
- Reference sample: `assets/styles/samples/M-42.mp4` (+ `M-42.jpg`). Build: `assets/styles/builds/M-42/` (`index.html`, `frames/default/01–03.jpg`, `lib/motion.js`, `audio.mjs`, `master.py`, `beats.sh`, `tools/stills.mjs` for capturing your own lesson frames, `tools/probe.mjs` for the face colour). Lab record: `D:/motion 2.0/lab/prod/C-step-out-of-lesson/`, lineage `lab/01-projection-booth` (v1 cube hero, v2 room and colour probe).
