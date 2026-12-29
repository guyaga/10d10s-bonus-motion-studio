# M-48 · Studio Product Film · סרט מוצר בסטודיו

**Category:** Materials & 3D in code · **Mode:** code only · **Difficulty:** ●●● · **Template:** `three` (start from the reference build `M-48/index.html` (not shipped in this public repo; the recipe here is complete)) · **Cost:** $0 · **Time:** 60–90 min (the lab piece: 60 min picture and sound, 3 picture rounds, 5 sound rounds)

**Use it for (members):** product launch, product or feature reveal, e-commerce hero video, local business with a physical product — the piece ends on the product name lockup with a practical layer (`?sub=`: date / offer / CTA) held ≥1.5 s. Also good for: hardware teasers, packaging reveals, "what's in the box" pieces.

## M-48 vs M-40 (and whether to merge)
- **M-40 Glass Product** is a look: an infinite black studio, glass, strip-light reflections, one accent glow, bloom, slow and luxurious motion.
- **M-48 adds a method on top of a different look:** a light studio (satin ceramic and chrome under key, fill and rim, no glow, no bloom); motion on springs (damping ratios, Hz) on a 120 BPM beat grid with anticipation holds; a real contact shadow; an exploded view in which the product's parts separate and re-seat one 8th apart; a glint that lives only in reflections; a numeric audit of beat frames; and a lockup that is a template (`?name=`, `?sub=`, `?accent=`).
- **Recommendation: merge them into one "Studio Product" family with two lighting presets, M-40 "Night / glass" and M-48 "Day / ceramic", sharing one build file and M-48's motion section.** The looks are opposites (M-40 needs bloom and a black room, M-48 bans both), so they stay two catalog cards a member can pick, but everything below the look (springs, beat grid, explode and re-seat, contact shadows, specular-only glint, composite backdrop, the lockup) should replace M-40's "slow, luxurious" motion line. M-40's glass stack (one thick transmissive body, opaque liquid, off-frame strips, NaN sanitize before bloom) stays M-40-only.

## Night and Day pair with M-40
- M-40 Glass Product is the **Night** preset (black studio, glass, strip-light reflections, one accent glow, bloom). M-48 is the **Day** preset (light studio, satin ceramic and chrome, no glow, no bloom). Two cards, one family: the motion section of this card (springs on the beat grid, anticipation holds, explode and re-seat, contact shadows, the radiance-only glint, composite backdrop, the template lockup) is the shared motion for both, and `builds/M-48/index.html` is the shared starting file. M-40's glass stack stays M-40-only.

## Look
- Palette: warm off-white seamless backdrop F0EDE8 (centre) to DEDAD3 (corners), dithered; satin ceramic F4F1EC; chrome; one accent on one surface only (the deck, D97757 by default); ink 1C1B1A; silicone tips E4E0DA.
- Texture & drawing: satin ceramic (roughness 0.38, clearcoat 0.35, clearcoat roughness 0.08), mirror chrome (metalness 1, roughness 0.05), matte accent (roughness 0.7, specular 0.3). Key FFF4E8 3.0 upper front left with soft shadows; fill E8EEF5 0.6 low right; rim FFFFFF 4.0 upper back right. Reflections from a studio built in code (dark warm dome, overhead and key softboxes, rim strip). A soft cast shadow to the back right plus a contact shadow under every part. Khronos neutral tone mapping, exposure 0.9, 8% vignette, 2% grain at mux. No glow, no bloom.
- Type: Latin **Inter 600 (first word) + Inter 300 (rest), 132 px, tracking 0.02 em** · Hebrew **Suez One (product name) + Heebo 400 (sub line)**. (Look: an Apple-style product lockup, two weights, one 2 px ink rule.)

## Hebrew type & RTL
- Hebrew: **Suez One (product name) + Heebo (details)** — display in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md). Numbers, prices, times and dates as fixed LTR runs in Rubik / Heebo / Secular One (`SM.runsRTL`, `SM.price` → "129 ₪"); pills and buttons via `SM.badge`.
- Right-to-left layout: the page detects a Hebrew `?name=` and anchors the lockup to the right edge (x 1790 at 1080p), the rule draws right to left and its tip reveals the name. The product stays on the left third, so the eye ends on the name. Checked: "פולס ואן" renders in the right order with correct glyphs.

## Motion
- Eases & acting: springs as closed-form functions of t: lid 0.6 (about 10% overshoot), buds 0.7 with a 0.5 follow-through, exploded parts 0.65, seats with a 0.05 magnetic dip; anticipation (1.5 degree press, 2% squash) held through the frame before the beat; secondary parts 4 frames behind the hero. Camera on ease-in-out-quart and ease-out-expo only. Linear only for nothing.
- Frame rate: 60 fps (120 BPM = 30 frames a beat).
- Camera: fov 30, never parked: a slow orbit (34 to 20 degrees), one push-in on ease-out-expo, a crane-out that **leads** the explode, a truck that puts the product on the left third for the lockup, a 2% push during the hold.
- Signature transitions: none: one continuous shot. The glint (a thin strip that exists only in reflections) is the punctuation: it crosses the front face on frame 0, the buds on 3.0, the stack on 5.0, the closed case on 8.5.

## Structure (12 s, 6 bars of 120 BPM)
1. 0–1 s: the closed case, glint on its face, anticipation; lid springs open on the beat (frame 60)
2. 1.5–3.8 s: buds rise 4 frames apart, tilt and turn to camera; push-in; float; second glint
3. 4–6 s: exploded view (lid, buds, ring, tray, one per 4 frames), camera cranes out and up; hold and float; third glint
4. 6–8 s: re-seat on 8ths (tray, ring, right bud, left bud), lid back on the hinge, falls and shuts on the bar (frame 480)
5. 8–12 s: truck to the left third, fourth glint, name lockup wiped on by the rule at 9.0, held to the end

## 8–10 s catalog cut
- 0–1 s closed case + glint, lid springs open · 1–3 s buds rise, push-in · 3–5 s explode and hold · 5–6.5 s re-seat cascade and shut · 6.5–9.5 s lockup (name + `?sub=` practical layer) held ≥2 s. Drop bar 2's float and halve the hold.

## Numbers
- Model in cm: case 6.0 x 4.6 x 2.2, 1.0 edge radius, split at 3.3, 0.16 walls; 0.045 chrome seam wire; tray inner footprint, 2.6 deep, wells 1.15 x 0.82 at x ±1.4; bud head 1.6 x 1.5 x 1.5, stem 0.27 x 1.6 on the outer side.
- Explode offsets (up, lean right): lid (4.0, 7.8, -0.5) and flat; buds +7.0 up, +3.4 right; tray (2.0, 4.3, -0.25); ring (0.5, 1.05, -0.06). Gap between the bud tops and the lid ≥0.8.
- Camera distance 21 → 16.5 (push) → 30 (explode) → 21 → 19.5 (lockup); subject ≥ ⅓ of the frame height at every key moment.
- Glint: azimuth -camera ±20 degrees, elevation -10, tilt 25, width 2.2, peak 40, radiance only.
- Contact shadow opacity 0.55/(1 + h/2)².
- Lockup: name 132 px at x 1030 (Latin) or right edge 1790 (Hebrew), baseline 560, rule 2 px at +44, sub at +106; rule wipe 0.45 s ease-out-expo.

## Sound
- Voice: none.
- Music: synthesized 120 BPM bed: kick on the bars, 8th hats, octave-up bass with a 60 ms attack, pad D, Bm, G, A, D, then pad only under the lockup.
- SFX: lid snap (click + 880 Hz body), magnetic pops, push-in swell, four ascending explode pops (D, F#, A, D), tray clunk, ring ting, seat clicks, hinge tick, the shut (click + 420 Hz body) with ticks on the two bounce landings, a strummed felt chord for the lockup. Every hit peaks on frame + 1, 3 to 6 dB over the bed.
- Master once to −14 LUFS with true peak ≤ −2.2 dBTP in the WAV (the AAC adds about 0.1 dB), mux straight to AAC, check the decoded MP4.

## Build recipe (proven in the lab piece)
- Start from `assets/styles/builds/M-48/index.html` (the `three` template's contract plus the pieces below), three.js 0.160.0.
- **Hollow halves without CSG:** one rounded box clipped at the split by a per-mesh world clipping plane updated from the part's matrix each subframe (`clipShadows: true`), an inset rounded box with `BackSide`, a flat rim ring at the split.
- **Glint in reflections only:** patch `envmap_physical_pars_fragment` so radiance samples a second PMREM (studio + strip, rebuilt per subframe while a glint runs) and irradiance keeps the static studio. Re-apply the patch after every `Material.clone()`.
- **Backdrop in the composite:** render the product on transparent black with a `ShadowMaterial` floor and contact-shadow blobs; accumulate RGBA subframes (12 at 4K, 0.45-frame shutter opened at t, Halton jitter); lay the backdrop gradient under the unpremultiplied, tone-mapped product; vignette; dither.
- **Lockup on a 2D canvas over the WebGL canvas,** drawn from the frame time (never blurred, never moving while read), revealed by the rule's tip.
- **Numeric audit:** `window.PROBE(t)` returns lid angle, explode amount, bud lift and squash; check the beat frames (59 still pressed, 60 first move, 480 exactly shut) at both ends of the shutter.
- Render: `render.mjs index.html --q "hq=1" --fps 60 --workers 2`, then `ffmpeg -vf scale=1920:1080:flags=lanczos,noise=c0s=2:allf=t`.

## Adjustable knobs
- name / sub / accent (URL parameters)
- palette → brand colours on the accent surface only (keep ceramic + chrome + ink)
- pace: 100–128 BPM (re-derive every beat frame as n × 60 / BPM, rounded per beat)
- aspect: 16:9 native; 9:16 recomposed (stack the lockup under the product, camera distance +15%)
- product: any object that splits into 3–6 parts (case, lid, insert, items)
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead (dark glass → M-40).

## Pitfalls
- A glint strip placed behind the product never reaches its faces; a camera-side strip in the shared environment floods them. Use the radiance-only patch and the camera-side placement.
- The camera must lead the explode (start with the anticipation) or the top of the stack leaves the frame.
- An exploded stack is tall; lean it toward camera-right or it is a narrow column in a 16:9 frame.
- ExtrudeGeometry bevels shrink holes; line them at radius minus the bevel.
- Real product silhouettes or logos (keep it generic); bloom, glow, dark backgrounds, spinning turntables, particles, fade-and-slide-up text.
- Cosine-phase sound bodies crest together: give the bed a slow attack and drop the bed kick under the big hits, or the limiter eats the hits.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; Inter has none. The page switches to Suez One automatically when `?name=` contains Hebrew.

## The directed prompt (copy, swap the BRAND block)

```
GOAL: a studio product film for [PRODUCT]: the [CONTAINER] opens, the [ITEMS] rise, every part separates into an exploded view, re-seats one click at a time, the [CONTAINER] shuts on the downbeat and the product name lands beside it.
OUTPUT: one self-contained HTML file, three.js 0.160.0 from jsdelivr (importmap), 1920x1080 (?hq=1 renders 3840x2160). window.renderAt(t) draws exactly time t; window.DUR/W/H/render/READY for the motion-studio renderer; ?t= freezes a frame.
TIME: 12 s, 60 fps = 720 frames, 120 BPM (1 beat = 30 frames, 1 bar = 120). Every hit lands on a beat or an 8th (15 frames). Not a loop; frame 0 is a finished composition.

BRAND (swap per film, URL parameters):
  name  = PULSE ONE          (?name=)  Latin: Inter 600 first word, Inter 300 the rest, 132 px, tracking 0.02 em, ink 1C1B1A.
                                       Hebrew name: Suez One 400, right-anchored, revealed right to left.
  sub   = (none)             (?sub=)   Inter 400 28 px, tracking 0.2 em, caps, 1C1B1A at 70%. The practical layer: date / offer / CTA.
  accent= D97757             (?accent=) one surface only.

MODEL (1 unit = 1 cm, primitives with bevels): [the lab's earbuds: case 6.0 x 4.6 x 2.2, 1.0 edge radius, split at 3.3, both halves hollow (0.16 wall, inner shell + flat rim at the split), lid hinged at the back of the split. A separate 0.045 chrome wire ring around the seam. A separate insert tray (inner footprint, 2.6 deep) whose top is the accent deck with two elliptical wells (1.15 x 0.82, centres x +-1.4), wells lined in ink. Buds: ellipsoid head 1.6 x 1.5 x 1.5, stem on the outer side (0.28 radius, 1.6 long) with a chrome end cap and a slim dark grille slot, a short nozzle with a flattened silicone tip on the inner side. Seated heads sit flush with the deck.]

LOOK: satin ceramic F4F1EC (roughness 0.38, clearcoat 0.35, clearcoat roughness 0.08), chrome (metalness 1, roughness 0.05), accent on one surface only (roughness 0.7, specular 0.3), ink 1C1B1A, tips E4E0DA. Backdrop F0EDE8 centre to DEDAD3 corners, dithered, seamless, drawn in the composite under the product. Key FFF4E8 3.0 upper front left with soft shadows; fill E8EEF5 0.6 low right; rim FFFFFF 4.0 upper back right. Reflections: PMREM studio built in code (dark warm dome at about 0.1, overhead softbox 3.0, key softbox 6.0, rim strip 4.0). Glint: a strip 2.2 wide, peak 40, on the camera side (azimuth minus the camera's +-20 degrees, elevation -10, tilted 25 degrees), read in radiance only (second PMREM for the specular lookup, the static studio for irradiance). Contact shadows under every part: opacity 0.55 seated, 0.55/(1+h/2)^2 lifted. Khronos neutral tone mapping, exposure 0.9, 8% vignette, grain at mux.

MOTION: springs as closed-form functions of t (damping ratio, Hz). Lid 0.6, items 0.7 with a 0.5 follow-through, exploded parts 0.65, seats 0.8 with a 0.05 magnetic dip. Camera on ease-in-out-quart / ease-out-expo only. Secondary parts start 4 frames after the hero and travel 50 to 70% as far.

SHOTS:
0.0 to 0.6 s: a glint crosses the closed case's front face (mid-face on frame 0).
0.72 to 0.983 s: anticipation: lid presses 1.5 degrees, case squashes 2%, held through frame 59.
1.0 s: lid springs to 100 degrees (0.6, about 10% overshoot, settled by 1.4 s).
1.5 s: items rise 4.0, right first, left 4 frames later (0.7); from rise frame 8 they tilt 14 degrees out and turn 35 degrees to camera (0.5).
2.0 s: camera push-in (ease-out-expo, 0.8 s). 2.0 to 3.8 s: items float 0.05 on a 1 s sine, left 4 frames behind. 3.0 s: second glint.
3.75 s: the camera starts pulling back (leads the explode). 3.8 to 3.983 s: anticipation: everything dips 0.1, case squashes 2%.
4.0 s, bar 3: the exploded view, one part per 4 frames: lid leaves the hinge and rises flat to the top (4.0), items climb (4.067), ring lifts (4.133), tray rises out of the shell under the items (4.2). Stack leans up and to camera-right (lid +4.0 x, items +3.4, tray +2.0); camera to 30, 24 degrees up, target 6.6.
4.8 to 5.5 s: hold, every part floats 0.06 on a 1 s sine with its own phase; 5.0 s third glint.
6.0 s, bar 4: re-seat on 8ths: tray drops into the shell (6.0), ring seats (6.25), right item (6.5), left item (6.75), lid swings back onto the hinge, open (7.0). Camera holds high until 6.4, then descends over 1.5 s.
7.5 s: lid falls (ease-in-cubic), shuts exactly at 8.0 s (bar 5), bounces about 3 degrees (lands again on frames 487 and 494), case recoils 1.5%.
8.0 to 9.0 s: camera trucks so the case sits on the left third, 3/4 from the right; glint 4 at 8.5.
9.0 s: lockup on the right half: a 2 px ink rule draws left to right (ease-out-expo, 0.45 s) and the name is revealed by the rule's tip (a wipe, no fade, no slide); sub 0.3 s later. Hold from 9.5 to 12.0 with a 2% camera push; text never moves.

CAMERA: fov 30, never parked. Azimuth 34 to 20 degrees over 0 to 4 s, to -18 for the exploded hold, back to 28 for the lockup. Distance 21, pushes to 16.5 at 2.0 s, out to 30 for the explode, 19.5 for the lockup. Elevation 12 to 19 degrees with the items up, 24 in the explode, 14 at the end.

BANNED: purple or blue gradients, glow, bloom, neon, lens flares, particles, generic spinning turntables, dark backgrounds, fade-and-slide-up text, everything moving at once, text that moves while read, centred lockup over the product.

QA: seeded noise only. window.PROBE(t) returns the animated values; check frames 59, 60, 240, 480 at both ends of the shutter. Beat strips (5 frames around every beat) and a contact sheet before the HQ pass.
```

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-48 (Studio Product Film) מהקטלוג, עם התבנית three ועם assets/styles/builds/M-48/index.html כנקודת התחלה.
פורמט: 16:9, 12 שניות, 60fps, 120 BPM.
לוק: סטודיו בהיר וחלק F0EDE8, קרמיקה סאטן F4F1EC וכרום, צבע מותג על משטח אחד בלבד, key / fill / rim, צל מגע אמיתי, בלי גלואו ובלי בלום. פונטים: Latin Inter 600/300, עברית Suez One (שם המוצר) + Heebo (שורת פרטים).
תנועה: קפיצים (יחס ריסון 0.6–0.8), אנטיסיפציה שמוחזקת עד הפריים שלפני הביט, חלקים משניים 4 פריימים אחרי הראשי. מצלמה: אורביט איטי, פוש-אין אחד, משיכה לאחור שמקדימה את הפירוק. מעברים: אין, שוט אחד רציף; הברק (glint) הוא הפיסוק.
מבנה: 1) המארז נפתח על הביט 2) הפריטים עולים 3) פירוק לחלקים (exploded view) 4) כל חלק חוזר למקומו בקליק, המכסה נסגר על התיבה 5) שם המוצר נחשף לצד המוצר.
המוצר: [המוצר שלכם ו-3–6 החלקים שלו]. שם: ?name=[שם], פרטים: ?sub=[תאריך / מבצע / קריאה לפעולה], צבע: ?accent=[hex].
טיפוגרפיה עברית: כותרות רק ב-Suez One / Karantina / Secular One, טקסט משני ב-Rubik / Heebo / Alef, בלי Assistant; מספרים, מחירים ושעות כרצף LTR נפרד (129 ₪); שם בעברית מעוגן לימין ונחשף מימין לשמאל.
סיום: שם המוצר + שורת הפרטים על המסך לפחות 2 שניות.
סאונד: קריינות — אין; מוזיקה — ביט 120 BPM מסונתז; אפקטים — סנאפ של מכסה, פופים מגנטיים, קליקים של הושבה, טריקת סגירה; כל מכה פריים אחד אחרי התמונה, ‎-14 LUFS.
כללים: מוצר גנרי בלי לוגו אמיתי, דף פריימים (beat strips) וסמפל לאישור לפני רינדור מלא, בדיקה מספרית של פריימי הביט.
```

## Sample
- Reference sample: `assets/styles/samples/M-48.mp4` (+ `M-48.jpg`), score 7.5/10 against flxrnc's directed earbuds (gap: bud model, exploded hold width, ring legibility). Build: `assets/styles/builds/M-48/` (`index.html`, `audio.mjs`, `master.py`, `stems.sh`, `shots.mjs` one-browser stills, `probe.mjs` numeric audit, `beats.py`, `sheet.sh`). Lab record: `D:/motion 2.0/lab/styles/M-48-studio-product/`.
