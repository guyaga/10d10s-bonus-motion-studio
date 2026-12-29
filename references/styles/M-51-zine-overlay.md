# M-51 · Zine Pop Overlay · ריסו פופ על הקליפ

**Category:** Footage + code (rotoscope overlay) · **Mode:** code over your own clip (AI video or any footage) · **Difficulty:** ●●○ · **Template:** `blank` + the reference build `M-51/` (not shipped in this public repo; the recipe here is complete) (`index.html` and `tools/`) · **Cost:** $0 for the overlay (the base clip is whatever you already have; an AI clip costs what your generator costs) · **Time:** 20–40 min including tuning

**Use it for (members):** turning a plain or "AI-looking" clip into a printed, hand-labelled music-video / zine piece: a product or character reveal, a course or event teaser, a launch reel, a meme-speed social cut. The piece ends on a practical layer (name / offer / CTA stamp) held ≥ 2 s. Also good for: hiding the AI-video look completely, reusing one clip in several branded versions.

**Best for:** one clear subject with a colour that differs from the background (a mascot, a jacket, a product), a moving camera, 8–15 s. Weak for: talking heads with lip-sync you need to read, busy crowds, clips where the subject has the background's colour.

## Look
- Palette: paper F2ECDF; ink A riso blue 3A4FA0; ink B fluoro pink FF4FA8. Sticker stock FBF8F0 plus one fluoro-yellow FFD23F name card. Nothing else.
- Texture & drawing: the base frame is never shown. It is separated into two inks (blue = shadows + Sobel line art, pink = the subject's hue), screened as round AM halftone dots (blue 45° / 7 px, pink 15° / 6 px at 1080p), the pink plate misregistered (+3, −2 px, kicks of 10 px on the jam beats), with ink mottle, rare speckle voids and static paper grain. Inks multiply.
- Type: Latin **Anton** (display, printed in the plates with a paper knockout), **Archivo Black** (stickers), **Space Mono** (dated stamp, tags), **Instrument Serif italic** (one lyric line) · Hebrew **Karantina 700 for display, Rubik 500/700 on stickers and subtitles**. (Look: internet-brutalist poster type plus office-label microtype.)

## Hebrew type & RTL
- Hebrew: display in **Karantina 700** (or Suez One / Secular One), sticker and subtitle text in **Rubik 500/700** (or Heebo), never Assistant (references/hebrew-type.md). The test card carries "קלוד · גיבור ראשי" in Rubik 500 under the Latin name, drawn with `direction = "rtl"`; checked on the stills. Dates and timecodes stay fixed LTR runs in Space Mono (`SM.runsRTL` if they share a line with Hebrew).
- Right-to-left layout: in a Hebrew version, display type sits on the free side but is aligned to its right edge, stickers read right to left, the subtitle chip moves to the bottom right, and arrows run from the sticker to the subject right→left. Keep text ≥ 28 px.

## Motion
- Eases & acting: the base clip's motion is the motion. Overlays only slap (closed-form spring: scale 1.18 → 1, rotation −6° → −2°, ~0.25 s), follow the tracked point, and write on (marker 0.35–0.45 s, then boil at 12 fps).
- Frame rate: 30 fps; line boil, ink speckle and plate jitter step at 12 fps.
- Camera: the base clip's camera. Never add a second camera move on top.
- Signature transitions: hard type swaps on the base's camera moves; a misregistration "jam" kick (pink plate jumps 10 px and settles, damping 0.35, 7 Hz).

## Structure (10–15 s)
1. Open on a finished print: big 2-word title + dated LIVE stamp + marker circle and tag on the tracked subject + subtitle chip.
2. Name card slap (yellow sticker, Latin + Hebrew + role) with a marker arrow to the subject.
3. The subject's beat: one huge word, a dimension bracket and a tag pinned to the subject.
4. Jam kick: second display block + one serif lyric line + a live counter sticker on the subject.
5. End card: 2-word title, circle on the subject, CTA stamp held ≥ 2 s.

## 8–10 s catalog cut
- 0–1.5 s title + circle on the subject · 1.5–3.5 s name card slap + arrow · 3.5–5.5 s the big word + bracket · 5.5–7 s jam kick · 7–9.5 s end card with the stamp (held ≥ 2 s).

## Numbers
- Separation: luma levels lo 0.03 / hi 0.42 / gamma 0.75 → blue = smoothstep(0.12, 1, 1 − L) − 0.45 × pink. Pink = hue window (full within half the window, 0 at the window) × smoothstep(0.40, 0.62, sat) × smoothstep(0.22, 0.75, value) × 1.25. Densities > 0.88 print solid.
- Line plate: Sobel at 1.4 px, threshold 0.10 → 0.18 smoothstep, sample uv boiled 0.8 px at 12 fps.
- Display type: knockout halo 7% of the size, sized to fit between the frame edge and the subject's extent over the WHOLE beat (8% bbox pad + 70 px gap).
- Stickers: paper with 10 px soft shadow, uneven die-cut corners, a tape strip; dated stamp top right at (1500, 52), 360 × 112.
- Master: ~36 MB for 12 s at CRF 14 (halftone is expensive); web copy CRF 23 ≈ 21 MB.

## Swap in your own clip (members)
1. Put your clip anywhere (it is only read). Copy `assets/styles/builds/M-51/` to your film folder and run there:
   `bash tools/extract.sh my-clip.mp4 myclip 0 12 hue --hue 210 --tol 12 --sat 0.35 --val 0.3`
   It decodes 12 s from 0 s at 30 fps into `frames/myclip/f_0000.jpg…` (1920x1080, cover-cropped) and writes `frames/myclip/track.json`.
2. Check the track: `python -I -X utf8 tools/trackviz.py frames/myclip out/track.jpg` (green box on the subject in all 24 tiles). If it jumps to a lamp or a sign, tighten `--tol`/`--sat`, or use `--mode bright` (lit face, product on dark), or `--mode keys --keys keys.json` with hand keyframes `[[t, cx, cy, w, h], …]`.
3. Open `index.html?base=frames/myclip&hue=<subject hue>&dbg=1&t=3` and tune with the knobs below; `?dbg=1` draws the tracked box.
4. Change the words with URL params (below), then render: `node <skill>/scripts/render.mjs index.html --q "base=frames/myclip&hq=1&…" --workers 2 --out out/video-hq.mp4`, downsample with lanczos, mux.
5. Timing: beat times come from your clip. The opening title leaves automatically on the first frame the subject would touch it; set the other beats (`hero/jam/end` in `B`) on your clip's camera moves, not on round numbers.

### Settings tuned per kind of base
| Base | lo / hi / gamma | hue / huew | sat ramp | edge | notes |
|---|---|---|---|---|---|
| Dark 3D render, warm practicals (this test, 01 booth) | 0.03 / 0.42 / 0.75 | 14 / 16 | 0.40–0.62 | 0.10 | without the hi 0.42 lift the booth printed as 90% solid blue; a 26° hue window caught the cream screen (hue 30) |
| Bright daylight AI video (Seedance / Kling / Veo) | 0.10 / 0.90 / 1.0 | subject hue / 18–22 | 0.30–0.55 | 0.16–0.22 | raise `edge`: AI video has soft texture noise that the Sobel turns into hair |
| People / skin as the pink subject | 0.05 / 0.75 / 0.9 | 18 / 24 | 0.25–0.50 | 0.14 | skin sat is low (0.25–0.45); lower the sat ramp or the face goes blue |
| Product on white / studio | 0.20 / 0.95 / 1.1 | product hue / 16 | 0.35–0.60 | 0.12 | white sweep = paper; the blue plate draws only shadows and lines |
| Noisy / grainy / low-light phone footage | 0.05 / 0.60 / 0.85 | — | 0.45–0.70 | 0.25 | denoise first (`ffmpeg -vf hqdn3d=4:3:6:4` in extract.sh) or the dots crawl |
(`lo hi gamma blue pink hue huew edge cellb cellp regx regy inkb inkp paper` are all URL params.)

## Template parameters (URL)
`base` (frame folder), `date` (2026.10.13), `open` (NOW|SHOWING), `tag1` (SUBJECT 01), `sub1` (a small hero walks onto the *big screen*.), `name` (CLAUDE), `nameHe` (קלוד · גיבור ראשי), `role` (POSITION · LEAD), `hero` (HERO.), `dim` (20 × 13 PX), `tag2` (4 LEGS), `sub2`, `code` (DRAWN|IN CODE), `lyric` (no camera, just ink), `end` (ZINE|POP.), `stamp` (M-51 · DRAWN OVER YOUR CLIP). `|` breaks a display line; `*word*` gets the pink underline in a subtitle.

## Sound
- Voice: none, or the clip's own song if it is a music video.
- Music: 120 BPM synth-pop (`music.mjs --preset synthwave`) with accents on the slaps and the jam, or your track.
- SFX: paper slap on every sticker, marker squeak on every write-on, a "clack" (tick + thud) on each jam kick, impacts on the big words.
- Each hit peaks 1 frame after its picture (measure it); master once to −14 LUFS, true peak ≤ −1.1 dBTP, then mux straight to AAC.

## Build recipe (proven in the lab test)
- One WebGL2 fragment pass does the whole print: sample the base frame texture, separate, screen (4 nearest cell centres per plate, density sampled at each centre so dots stay round), Sobel lines, then the type plate (R = blue ink, G = pink ink, B = paper knockout) through the same misregistration, then multiply over paper.
- Stickers, scribbles, tags and the date stamp are a 2D canvas on top (paper stock is not printed, so it does not misregister).
- Tracking is offline and simple (`tools/track.py`): hue key → largest connected blob → 3–97 percentile bbox → centred median 5 + mean ±4 frames. Any layout decision about free space reads the track over the whole beat, never one frame.
- Start: copy `assets/styles/builds/M-51/`, run `tools/extract.sh`, then edit the words and beats. Keep every property a function of t, the base frame and track(t) (references/contract.md).

## Adjustable knobs
- palette → swap the two inks (keep one dark key ink + one fluoro), paper tone
- separation: levels, subject hue window, line threshold, dot cell size
- pace: calm / normal / punchy (how many sticker slaps per beat)
- aspect: 16:9 / 9:16 (extract.sh crops to 1920x1080; for 9:16 change the crop and the sticker positions)
- density: how many labels per beat (max 2 tracked labels at once)
- Anything outside these knobs changes the style — say so and suggest the closer catalog style instead (M-21 Risograph for code-only print, M-34 AI Video Callouts for clean labels over the real clip).

## Pitfalls (from the lab)
- Hard-set beat times. AI and 3D clips are often one continuous push: there is no cut to land on, and a type swap 10 frames late sits on the subject. Make the opening title leave when the tracked box would touch it.
- Laying out type from the subject's position at the beat start: the subject grows and drifts, and by the end of the beat the type runs under it. Use the extent over the whole beat.
- Hue keys catch lamps, footlights and reflections with the same hue: keep only the largest blob.
- The 3–97 percentile bbox drops thin limbs (arms, antennae): pad it 8% before you measure free space.
- A dark base prints as a solid blue flood and blue type vanishes on it: lift `hi`, and give every display word a paper knockout.
- A cream / tungsten-lit background next to a warm subject turns pink with a wide hue window: measure both hues and narrow the window (here 30° vs 13–18° → 16° window).
- Per-pixel speckle reads as TV snow: 1.2% voids in 2.5 px paper-space clumps.
- Line plate on noisy AI video: raise `edge` or denoise, or every frame crawls.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant (references/hebrew-type.md); lay the frame out for right-to-left reading — blocks anchored right, hierarchy from the top right, sequences and reveals running right→left, the CTA where the eye ends.
- Titles must not start with dots or other neutral characters (RTL flip): write "רגע..." not "...רגע".
- Hebrew text needs a font that has Hebrew glyphs; most Latin display fonts (Anton, Archivo Black) don't. Check the `FONT NOT LOADED` log and the stills.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-51 (Zine Pop Overlay) מהקטלוג.
=== BRAND (להחליף) ===
שם/נושא: [CLAUDE] · שם בעברית: [קלוד · גיבור ראשי] · תפקיד: [POSITION · LEAD]
כותרת פתיחה: [NOW|SHOWING] · מילה גדולה: [HERO.] · שורת שיר: [no camera, just ink] · סיום: [ZINE|POP.]
חותמת סיום: [M-51 · DRAWN OVER YOUR CLIP] · תאריך: [2026.10.13]
דיו: [כחול 3A4FA0] + [ורוד פלואורו FF4FA8] על נייר [F2ECDF]
=== /BRAND ===
בסיס: הקליפ שלי [path/to/clip.mp4] מ-[0] שניות, [12] שניות. הקליפ לא מופיע בסרט אף פעם: מפרקים כל פריים לשני צבעי ריסו.
פורמט: 16:9, 30fps. הכל פונקציה של t, של פריים הבסיס ושל track(t).
לוק: 2 דיו ריסו בכפל (כחול = צללים + קווי Sobel, ורוד = הגוון של הנושא, חלון גוון צר), רשת הלפטון עגולה (כחול 45° / 7px, ורוד 15° / 6px), הלוח הוורוד זז (+3,-2px) עם קפיצות של 10px בביטים, מוטל דיו, גרעין נייר.
טיפוגרפיה: Anton לכותרות מודפסות בתוך הלוחות עם הילה של נייר, Archivo Black למדבקות, Space Mono לחותמת התאריך, Instrument Serif נטוי לשורה אחת; עברית: Karantina 700 לכותרות, Rubik 500/700 למדבקות, בלי Assistant, RTL, 28px לפחות.
מדבקות ושרבוטים: חותמת LIVE עם תאריך וטיים-קוד בפינה, מדבקת שם צהובה, תוויות עם קו מוביל, סוגר מידות, מונה פריימים, עיגול וחץ בטוש ורוד: כולם נעוצים לנושא דרך מעקב פשוט (מפתח גוון → הכתם הגדול ביותר → bbox מוחלק), ורשום באיזו שיטה.
מבנה: 1) כותרת פתיחה + עיגול ותווית על הנושא 2) מדבקת שם + חץ 3) מילה ענקית + סוגר מידות 4) קפיצת ג'אם + שורת שיר + מונה 5) סיום עם חותמת שנשארת לפחות 2 שניות.
תזמון: הביטים יושבים על תנועות המצלמה של הקליפ שלי; הכותרת יוצאת כשהנושא היה נוגע בה; טקסט לעולם לא על הפנים של הנושא.
סאונד: סינת'-פופ 120BPM, סטירת נייר על כל מדבקה, חריקת טוש על כל שרבוט, "קלאק" על הג'אם; כל מכה פריים אחד אחרי התמונה; מאסטר ‎-14 LUFS פעם אחת.
כללים: בלי מקפים ארוכים, בלי סימני קריאה, בלי אימוג'י; דף פריימים לאישור (5 פריימים סביב כל ביט) לפני רינדור מלא.
```

## Preset: Guy brand (two-ink riso on ivory)
From the Agent Day look test (`D:\motion 2.0\lab\agent-day\look-zine\LOOK.md`). Nothing else on screen:

| Role | Hex |
|---|---|
| Paper + sticker stock | ivory `#F5F3EE` |
| Black plate | ink `#111111` |
| Red plate | signal red `#E63B2E` |

- **Red only for the agent and the action moments** (the hue-keyed subject, a clock, a stamp, a publish button). Everything else prints in the black plate. Tints come only from halftone dots, ink mottle and the multiply of the two inks; sticker shadows `#111111` at 30%.
- Black plate: round AM dots 45°, 7 px cell (1080p space), Sobel lines 1.4 px at threshold 0.11; levels lo 0.03 / hi 0.30 / gamma 0.8, gain 0.70; drops by 0.55 × red where the subject prints.
- Red plate: round AM dots 15°, 6 px cell; hue key 14°, window 10° (full within 5°); sat ramp 0.30–0.55, value ramp 0.22–0.70, gain 1.3; **clipped to the tracked box** (×1.32 wide for the arms, ×1.18 tall, no padding above the top edge) so warm glows nearby don't print red.
- Misregistration: red at +3, −2 px with a 12 fps jitter of ±0.5 px, **no big kicks** (always within 2–4 px). Dots above 0.88 print solid; mottle black 0.86–1.0, red 0.84–1.0; speckle voids about 1% in 2.5 px clumps; line boil 0.8 px at 12 fps; paper grain ±3%, 5% vignette. Rendered at 2x, Lanczos down.
- Stickers are unprinted stock (no misregistration); they knock out the base print and their ink goes through the same plates. A red stamp also knocks out the base under it, so it reads pure red, not red over black.
- Type: Hebrew display and messages in **Karantina 700** (explicit `direction = "rtl"`, `textAlign = "right"`, 8% paper knockout halo, kept inside x ≥ 70); clock, date stamp and microtype in **Space Mono 400/700** (Latin and numbers only, never Hebrew). No line mixes Latin and Hebrew.
- URL start on the stock build: `?inkb=111111&inkp=E63B2E&paper=F5F3EE&lo=0.03&hi=0.30&gamma=0.8&blue=0.70&pink=1.3&hue=14&huew=10&edge=0.11&cellb=7&cellp=6&regx=3&regy=-2`. The sat/value ramps, the box clip and "no kicks" are code, not URL knobs: start from `builds/M-51/guy-brand/index.html` (the look-test page) for those.

## Before a club release (TODO)
- The reference build, its BRAND default and the sample use the Claude mascot (Anthropic's). For your own films swap in a neutral original character (or the member's own logo grid) as the hero.

## Sample
- Reference sample: `assets/styles/samples/M-51.mp4` (+ `M-51.jpg`), re-encoded to 11 MB. Base clip: `lab/01-projection-booth/v2/final.mp4` 2.5–14.5 s. Technique after @donaldjewkes, "Claude Pop" (draw over a generated base so only the drawing is seen). Build: `assets/styles/builds/M-51/` (`index.html`, `tools/extract.sh`, `track.py`, `trackviz.py`, `beats.sh`, `measure.py`); the 24 MB `frames/booth/` base frames are not copied: make them with `tools/extract.sh` from any clip (or the M-42 sample). Guy-brand preset build: `builds/M-51/guy-brand/index.html`.
