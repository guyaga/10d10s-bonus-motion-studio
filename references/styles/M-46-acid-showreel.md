# M-46 · Acid Showreel · שואוריל קוביות

**Category:** 3D & motion graphics · **Mode:** code only · **Difficulty:** ●●● · **Template:** `three` (start from the reference build `M-46/index.html` (not shipped in this public repo; the recipe here is complete)) · **Cost:** $0 · **Time:** 30–45 min (one HQ render ≈ 15–20 min on a shared 3090) · **Native:** 16:9, 60 fps

**What it is:** a 15-second, 120 BPM showreel. Four openers, then six HUD cards that cut hard on the beat. A pixel mascot built from **visible glossy cubes** (Cube Claude: 1,056 bevelled cubes) does one hero move per card: land, twist, burst and re-stack, hop on the beat, snap, flip. The frame grammar comes from the Opus 5.5 half of the shneural showreel post: corner-bracket HUD, wide heavy grotesk, `(01)` indices, glyph-scramble decodes, an RGB glitch on each title, a 3D cube field, type bands. Acid lime carries the cards, and a chrome knot acts as the secondary object.

**Use it for (members):** a "what I/we can do" reel, a studio or freelancer showreel, a product or brand teaser where the mascot or logo can be voxelised, a course or skill launch with six beats ("six moves", "six features"). Ends on the name + role + CTA card, held ≥1 s. Also good for: an event countdown, a release hype cut, a channel intro.

## Look
- **Palette:** ink 0B0B0A, acid C6F432, cream F2EEE4, the hero colour (Claude D97757 or brand), grey 6F6F68 for secondary HUD. Cards rotate ink, acid, ink, cream, ink, acid. No blue or purple.
- **Hero material:** each cube is MeshPhysical with clearcoat 1, roughness 0.36, a 6% bevel and a hairline gap (drawn at 0.94 scale). The dark features (eyes) use no clearcoat and envMapIntensity 0.12, so they stay black.
- **Light:** clean key (2.6, warm white, upper left front), fill (0.9, neutral, right), rim (2.2, behind and above), and a neutral soft studio environment with nothing near the camera axis. **No coloured reflectors.** Lime bounce panels read as yellow stripes on orange.
- **Secondary object:** a chrome torus knot (metalness 1, roughness 0.07) in its own studio: grey dome, big soft boxes, hard strips, one warm hero-colour card for an edge.
- **Type:** Latin display **Archivo 900, width 125** (canvas `fontStretch = 'expanded'`), tracking −2%, fitted to an 860 px column, with an 8 px rule under it. Mono **JetBrains Mono 400/700** for the HUD (22 px) and sublines (30 px).
- **HUD:** brackets at 44 px; NAME + REEL top left; `120 BPM  60 FPS  1920×1080` top right; timecode, six square pips and a hairline progress line bottom left; `0N - SECTION` bottom right.

## Hebrew type & RTL
Not built in the lab. Archivo has no Hebrew glyphs, so a Hebrew version swaps the display font to **Secular One** (or Karantina 700 for a condensed feel), with Heebo 500 for the sublines, never Assistant. Anchor the title block right (x 1828) and move the mascot to the left third (camera framing x 530), mirror the HUD (NAME top right, section bottom left), and keep timecode, BPM and numbers as LTR runs. The scramble decode should resolve right to left. Check the stills for reversed or broken glyphs; text ≥28 px.

## Motion
- **Eases and acting:** enter ease-out-expo, moves ease-in-out-quart, pops ease-out-back; closed-form springs by damping ratio (landings 0.45 / 3 Hz, re-stack 0.6 / 4 Hz, settles 0.8 / 4 Hz). Squash and stretch from the feet with volume kept. Arms lag 3 frames.
- **Cubes as individuals:** they fly in on a two-arm spiral, rise out of a field, twist row by row, burst on their own vectors with spin, and re-stack legs first, 2 frames per row group.
- **Camera:** fov 30, hero framed right of centre through a view offset, a 6° yaw drift and 2% push per card, a new angle per card. **Never yaw 0** (the centre gap faces the lens and shows a dark seam).
- **Transitions:** hard cuts on the beat only. Titles slam (1.06 → 1.0, 6 frames) with a 3-frame RGB-slice glitch; sublines decode from glyph noise.

## Structure (15 s, 900 frames)
1. 0–1 s: ONE CUBE. The title frame is finished at frame 0; a single cube falls, lands on the beat and hops.
2. 1–1.5 s: CUBE FIELD. A 32x20 field rises in a ripple, and the mascot's cells rise tallest.
3. 1.5–2 s: TYPE BANDS. Name and role in sliding rows.
4. 2–3 s: SPIRAL. All cubes fly in and assemble, crouch and launch out of the top.
5. 3–15 s: six cards × 2 s (one bar each): SQUASH & LAND, TWIST, BURST & RE-STACK, HIT THE BEAT, PRECISE SNAP, FINALE FLIP. The last card holds name, role, CTA and stamp from 14 s.

## 8–10 s catalog cut
0–0.5 s cube field · 0.5–1.5 s spiral assembly · 1.5–3.5 s BURST & RE-STACK · 3.5–5.5 s HIT THE BEAT · 5.5–7.5 s FINALE FLIP card with CTA (held ≥1.5 s). Keep the beat map: cut on frames that are multiples of 30.

## Numbers
- 1920x1080, 60 fps, 120 BPM: 1 beat = 30 frames, cards on 180, 300, 420, 540, 660, 780.
- Mascot ≈ 470 px tall at screen (1390, 560); title column x 92–952, cap top y 236; burst budget: right of x 980, inside the frame.
- Cube bevel 0.06, scale 0.94; 1,056 + 12 eye instances; field 640 instances.
- Knot at (820, 780), ≈ 300 px across, cards 01 and 05 only.
- Motion blur: 12 subframes on a forward 0.45-frame shutter, rendered at 3840x2160, Lanczos to 1080, grain 3.

## Template parameters (URL)
`name`, `role`, `reel`, `cta`, `stamp` ("ANY IDEA|EVERY FRAME|ON TIME"), `intro` ("LINE 1|LINE 2"), `introsub`, `c1`…`c6` (card titles "LINE 1|LINE 2"), `s1`…`s6` (sublines "LINE A|LINE B"). Text is uppercased, and em dashes and exclamation marks are replaced. Titles fit their column, so any length works. The hero grid itself is code (`addRect` calls) and can be swapped for any 20x13-ish pixel logo.

## Sound
- Voice: none.
- Music: 120 BPM minimal electronic, synthesized in code. Kick, clap on 2 and 4, 16th hats, a filtered saw bass sidechained to the kick, no drums before 180.
- SFX: one hit per hero beat (land thuds, twist ratchet per row, burst crash and re-stack clicks per row group, beat boings, snap ticks, flip whoosh, final impact), each peaking 1 frame after its picture, 3–6 dB over the bed.
- Master once to −14 LUFS with a lookahead limiter, then mux straight to AAC with **no second loudnorm**, and verify on the decoded MP4.

## Build recipe (proven in the lab)
- One InstancedMesh for the hero cubes (RoundedBoxGeometry, bevel 6%, 3 segments, per-instance colour), one for the eye cubes, one for the field. Set **`frustumCulled = false`** on all of them.
- `placeVoxel(pose, cube)` is the single source of every cube's transform: twist per row, squash from the feet, burst vector and spin, spiral path, then pitch, yaw and position. `pose(f)` is a pure function of the frame.
- Discrete states (blink, eye shift, glitch, decode glyphs, timecode, readouts) come from the **frame**, and only continuous transforms are motion-blurred.
- The knot gets its own scene, camera (view offset to its screen spot) and PMREM studio, rendered after the main scene with a depth clear.
- The field gets its own lower-gloss material: full clearcoat on 640 upward faces blows out under the overhead softbox.
- One `<script id="sched">` JSON is the beat map for both picture and sound.

## Adjustable knobs
- palette → brand hero colour + card colours (keep ink / one loud colour / cream)
- hero → any pixel logo on a ~20x13 grid, 6 deep
- copy → the URL parameters above
- pace: 120 BPM default; another tempo changes the beat map (one bar per card)
- secondary object → knot, or another chrome primitive, or none
- Anything outside these knobs (a smooth body, glass or chrome on the hero, centred layouts, dissolves) changes the style: say so and suggest the closer catalog style instead.

## Pitfalls (from the lab)
- **Coloured reflectors on flat cube faces:** a flat face mirrors only about ±10° around the camera, so a lime panel there paints a yellow band across orange. Use neutral light, and let bevels and clearcoat edges carry the gloss.
- **InstancedMesh culling:** three.js caches the bounding sphere from the first render. Instances that start at scale 0 (eyes, field) then vanish whenever the camera turns. Use `frustumCulled = false`.
- **Yaw 0 shows the centre gap** as a dark seam down the body.
- **The burst covers the type** unless the budget is in screen pixels: flight 1.3–2.8 units, dir.x ≥ −0.05, the hero framed at x 1410 on that card.
- **Clearcoat eyes glint unevenly** (one green eye in v1). Eyes get no clearcoat and a low envMapIntensity.
- **Chrome in a black studio reads as black rubber.** It needs big soft boxes and a grey dome.
- **The canvas ignores width keywords in `ctx.font`**; set `ctx.fontStretch` after `ctx.font`, and set it back to `normal` for mono.
- A dark designed opener trips `deliver.mjs --check`; frame 0 here is a finished title frame.
- Text at 28 px or more except the HUD meta (22 px, as in the reference).

## Directed prompt (lab, English: GOAL / OUTPUT / … / QA, swap the BRAND block)

```
תשתמש בסקיל motion-studio בסגנון M-46 (Acid Showreel) מהקטלוג. התחל מ-assets/styles/builds/M-46/index.html.

=== BRAND (להחליף) ===
NAME: CLAUDE
ROLE: MOTION DESIGNER
REEL: MOTION REEL 2026
HERO GRID: the Claude mascot, 20x13 (body 14x10 at (3,0), arms 3x2 at (0,5) and (17,5), legs 2x3 at x 4, 7, 11, 14 on row 10, eyes 2x3 at (6,3) and (12,3))
HERO COLOUR: D97757 · EYES/DARK: 0F0F0F
CARD COLOURS: ink 0B0B0A / acid C6F432 / cream F2EEE4
CARD TITLES: HEAVY|PIXELS. · TWIST|THE GRID. · BREAK.|REBUILD. · ON THE|BEAT. · ZERO|LUCK. · NAME.
CTA: LET'S MAKE IT MOVE
=== END BRAND ===

GOAL: a 15-second showreel at 120 BPM, 60 fps, 1920x1080, that makes every cut land on the beat: 4 openers, then 6 HUD cards (one bar each), the hero doing one move per card.
HERO: the HERO GRID as visible cubes, 6 deep, one InstancedMesh, RoundedBoxGeometry bevel 6%, drawn at 0.94 scale (hairline gap), MeshPhysical clearcoat 1 roughness 0.36 in HERO COLOUR; dark cells as separate cubes, no clearcoat, envMapIntensity 0.12. frustumCulled = false on every InstancedMesh.
LIGHT: key 2.6 upper-left-front, fill 0.9 right, rim 2.2 behind-above, neutral soft PMREM studio with nothing within 30 deg of the camera axis. No coloured reflectors.
LOOK: Opus-style HUD: corner brackets, NAME + REEL top left, "120 BPM 60 FPS 1920×1080" top right, timecode + 6 square pips + hairline progress bottom left, "0N - SECTION" bottom right. Archivo 900 width 125 titles fitted to 860 px, "(0N)" above, an 8 px rule under, line 2 in the accent; JetBrains Mono sublines 30 px that decode from glyph noise; each title slams 1.06 to 1.0 with a 3-frame RGB-slice glitch.
OPENERS: 0-59 one cube falls and lands on 30 beside the finished title; 60-89 a 32x20 cube field rises in a ripple with the hero cells tallest; 90-119 type bands of NAME / ROLE; 120-179 every cube flies in on a two-arm spiral, assembles, crouches and launches out of the top.
CARDS (180, 300, 420, 540, 660, 780): squash and land with a dimension callout; 360 twist row by row with a ring of text; burst into every cube and re-stack legs first with the spring plotted (keep the cloud right of x 980 px); hop on every beat over a waveform; yaw snaps ±40 with a protractor; backflip and land on 840, then NAME. + ROLE + CTA bar + rotating stamp held to the end.
SECONDARY: a chrome torus knot (metalness 1, roughness 0.07) in its own scene and studio (grey dome, big soft boxes, hard strips, one HERO COLOUR card) on cards 01 and 05 at (820, 780).
CAMERA: fov 30, hero at screen x 1390, 6 deg yaw drift and 2% push per card, a new yaw per card, never 0.
FINISH: 12-subframe forward-shutter motion blur on continuous transforms only, 4K render, Lanczos to 1080, grain at mux. Text, glitch, blink and readouts from the frame number.
SOUND: synthesized in code, kick/clap/hats/saw bass at 120 BPM from 180, one hit per hero beat peaking 1 frame after its picture, master once to -14 LUFS, mux to AAC with no second loudnorm.
BANNED: blue/purple, glow, bloom, flares, decorative particles, a smooth merged body, coloured reflectors on the hero, centred layouts, fades, dissolves, text that moves while read, em dashes, exclamation marks, emojis.
QA: 5-frame strips around every beat, a contact sheet, then one HQ render.
```

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-46 (Acid Showreel / שואוריל קוביות) מהקטלוג. התחל מ-assets/styles/builds/M-46/index.html.

=== BRAND (להחליף) ===
NAME: [CLAUDE] · ROLE: [MOTION DESIGNER] · REEL: [MOTION REEL 2026] · CTA: [LET'S MAKE IT MOVE]
גיבור: [גריד פיקסלים של כ-20x13 של הדמות או הלוגו שלכם, 6 קוביות עומק] · צבע גיבור: [#D97757] · עיניים/כהה: [#0F0F0F]
צבעי כרטיסים: דיו [#0B0B0A] / אסיד [#C6F432] / קרם [#F2EEE4]
כותרות כרטיסים (c1–c6): [HEAVY|PIXELS.] · [TWIST|THE GRID.] · [BREAK.|REBUILD.] · [ON THE|BEAT.] · [ZERO|LUCK.] · [NAME.]
=== END BRAND ===

מטרה: שואוריל של 15 שניות, 120 BPM, 60fps, 1920x1080, שבו כל חיתוך נוחת על הביט: 4 פתיחים ואז 6 כרטיסי HUD (בר אחד לכל כרטיס), והגיבור עושה תנועה אחת בכל כרטיס.
גיבור: קוביות נראות, InstancedMesh אחד, RoundedBox עם שיפוע 6% בסקייל 0.94 (רווח דק), clearcoat 1, roughness 0.36; העיניים קוביות נפרדות בלי clearcoat, envMapIntensity 0.12; frustumCulled = false על כל InstancedMesh.
אור: key 2.6 למעלה-שמאל-קדימה, fill 0.9 מימין, rim 2.2 מאחור-למעלה, סטודיו PMREM נייטרלי בלי שום דבר בטווח 30° מציר המצלמה; בלי משטחי החזרה צבעוניים.
לוק: HUD עם סוגריים בפינות, NAME + REEL למעלה משמאל, "120 BPM 60 FPS 1920×1080" למעלה מימין, טיים-קוד ו-6 ריבועים למטה; כותרות Archivo 900 ברוחב 125 מותאמות ל-860px, "(0N)" מעל וקו 8px מתחת; שורות משנה ב-JetBrains Mono שמתפענחות מרעש גליפים; כל כותרת נוחתת 1.06→1.0 עם גליץ' RGB של 3 פריימים.
פתיחים: קובייה אחת נופלת ונוחתת על 30; שדה קוביות 32x20 עולה בגל; פסי טקסט של NAME / ROLE; כל הקוביות עפות בספירלה, מתחברות ומזנקות למעלה.
כרטיסים (180, 300, 420, 540, 660, 780): נחיתה עם מעיכה; טוויסט שורה אחרי שורה; פיצוץ לקוביות והרכבה מחדש מהרגליים (הענן מימין ל-x 980); קפיצה על כל ביט; סנאפ של סיבוב ±40°; סלטה אחורה ונחיתה על 840, ואז NAME. + ROLE + CTA וחותמת עד הסוף.
אובייקט משני: קשר טורוס כרום בסצנה ובסטודיו משלו בכרטיסים 01 ו-05.
מצלמה: fov 30, הגיבור ב-x 1390, סחיפה של 6° ודחיפה של 2% בכל כרטיס, זווית חדשה בכל כרטיס, אף פעם לא yaw 0.
גימור: 12 תת-פריימים של motion blur על תנועה רציפה בלבד, רינדור 4K, Lanczos ל-1080, גריין במיקס; טקסט, גליץ' ומצמוץ לפי מספר הפריים.
עברית (לא נבנתה במעבדה): כותרות ב-Secular One (או Karantina 700), שורות משנה ב-Heebo 500, בלי Assistant; בלוק הכותרת מעוגן לימין, הגיבור בשליש השמאלי, HUD במראה, מספרים כרצף LTR.
סאונד: קיק, קלאפ, האטס ובאס ב-120 BPM מפריים 180, מכה אחת לכל תנועת גיבור פריים אחד אחרי התמונה, מאסטר אחד ל-‎-14 LUFS ואז AAC בלי loudnorm.
אסור: כחול/סגול, זוהר, בלום, פלייר, חלקיקים, גוף חלק ממוזג, משטחי החזרה צבעוניים על הגיבור, פריסה ממורכזת, פייד, דיזולב, טקסט שזז בזמן קריאה, מקפים ארוכים, סימני קריאה, אימוג'י.
QA: רצועות ביט (5 פריימים סביב כל ביט), דף פריימים, ואז רינדור HQ אחד.
```

## The reference's two halves
- The shneural reference is a side-by-side post: **0–15 s is the "Opus 5.5 Max" half** (black / red-orange / cobalt / cream, corner-bracket HUD, wide heavy grotesk, `(01)` indices, glyph-scramble decodes, RGB glitch, a 3D cube field, type bands, a particle spiral) and **16–31 s is the "GPT 6 Astra Max" half** (the chrome knots and the acid-lime card grid with top/bottom rules).
- M-46 is kept as built: the Opus grammar for everything you read and for the openers, plus acid lime for the cards (the style's name) and one chrome knot as a secondary object, both of which come from the GPT half.

## Before a club release (TODO)
- The reference build, its BRAND default and the sample use the Claude mascot (Anthropic's). For your own films swap in a neutral original character (or the member's own logo grid) as the hero.

## Sample
- Reference sample: `assets/styles/samples/M-46.mp4` (+ `M-46.jpg`). Match its cube look and its end card before adding your own ideas. Build: `assets/styles/builds/M-46/` (`index.html`, `sound/score.mjs` + `synth.js` reading the `#sched` block, `tools/beats.py`, `tools/avcheck.py`). Lab record: `D:/motion 2.0/lab/styles/M-46-acid-showreel/`, lineage `lab/04-acid-showreel` v1/v2.
