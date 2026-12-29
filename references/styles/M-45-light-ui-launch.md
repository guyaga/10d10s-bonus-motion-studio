# M-45 · Light UI Launch Film · סרט השקה של ממשק בהיר

**Category:** Info & data (product UI in 3D) · **Mode:** code only (three.js) · **Difficulty:** ●●● · **Template:** `three` (start from the reference build `M-45/index.html` (not shipped in this public repo; the recipe here is complete); real-site variant `builds/M-45/real-site/`) · **Cost:** $0 · **Time:** 45–60 min (HQ render about 4 min for 20 s on an RTX 3090) · **Native:** 16:9, 60 fps

**Use it for (members):** an app, SaaS or feature launch; a "built with Claude" reveal of a real site; a product or feature reveal where the interface is the hero. The piece ends on the product lockup (mark + wordmark + line) held ≥1.5 s. Also good for: a changelog film, an onboarding teaser. **The light twin of M-31** (Dark Tech Keynote): same idea, a bright monochrome UI and one accent instead of a dark stage.

**Best for:** a story of one change in a product ("a pile becomes four tidy stacks", "an empty browser becomes the real page") told with real-looking UI: names, amounts, times, build numbers. **Not for:** products without a UI, pieces with a lot of reading text, vertical-first content.

Written from the lab record (no lab STYLE.md): the lab record `05-ui-launch` v1 (6.5/10) and v2 (8/10, "Burrow", a made-up inbox app, after LexnLin's open "tessel" repo), and `lab\prod\B-claude-builds-page` (7.5/10, a cube character carries the real guyaga.club page onto the screen block by block).

## Look
- Palette: light monochrome product UI. Backdrop F2F2EF, window and cards FFFFFF, canvas F7F7F5, hairlines E5E5E1 / D6D6D1 at exactly 1 px, mute text 8B8B85 / 5F5F5A, ink 0F0F0F. **One accent** (D97757 in the lab, or the brand's) used only for: the relay line and its dot, the send button, chips, unread dots, the Done check and the mascot. The real-site variant adds a red E63B2E design-tool selection (outline + mono chip) for the blocks.
- Texture & drawing: UI drawn as Canvas-2D textures on planes in a 3D scene, cards as `MeshBasicMaterial` so their colours are exact, 1 px borders drawn at 0.5 offset on the 2x canvas, soft card shadows that grow with lift (blur 6 + 40 × lift, opacity 0.06 + 0.12 × lift). Icons stroked at 1.6 px, never emoji. Real data on every card.
- **The relay line:** one accent line runs through every shot (the inbox header hairline, the line the prompt bar sits on, the track the sort dot sweeps, the line the mascot hops past, the underline of the headline and finally of the lockup). It is the one idea that makes five scenes read as one film.
- Type: Latin **Inter Tight 600** headlines (tracking −0.045 em, a small line at 112 px and a slam line at 200–236 px), **Inter** for UI (card title 16/600 on the board, sender 13/500, preview 13/400, time 12/500 tabular), **Space Mono** for labels and chips · Hebrew **Suez One** for the closing caption (92 px, the last line underlined in the accent), **Heebo / Rubik** for UI text.

## Hebrew type & RTL
- Hebrew headlines: Suez One (premium) or Secular One (tech) in place of Inter Tight, right-anchored, set against the relay line's measured screen position (`lineYAt`) so a camera change moves the words with it; UI text in Heebo or Rubik; never Assistant (references/hebrew-type.md).
- A Hebrew UI mirrors the app: sidebar on the right, columns and the sort running right→left, the CTA where the eye ends. Numbers, prices, times and amounts stay fixed LTR runs (`SM.runsRTL`).
- The real-site variant's caption is `?caption=` (rtl, right-aligned, `|` = line break).

## Motion
- Eases & acting: slam token = appears at 1.08, settles on a ζ 0.6 / 4 Hz spring, the camera kicks 2.5–4% on a ζ 0.6 / 3.5 Hz ring; cards fly in big staggered arcs column by column; the mascot hops with squash and stretch; state crossfades overlap (the next state fades in before the last has faded out, or a blank pill sits on screen).
- Frame rate: 60 fps, 120 BPM (1 beat = 30 frames, 1 bar = 120); every cut and landing on a beat, layout changes on the bar.
- Camera: written as **board scale** (screen px per board px), never as distances picked by eye: distance = 2015 / scale at fov 30. Work at 1.4–2.4x so card titles land at 28–38 px. **No character tracking above 1.5x scale**: hold the frame and let the character cross it (tracking at 1.9x smeared every card under the shutter); move only with slow, motivated tilts. Vary the framing per throw or beat (the real-site film held one framing for 8 s and the five throws felt alike).
- Signature transitions: the slam headline; the sort (cards fly to their stacks while the dot sweeps the relay line); the hand-off of the character from world space to screen space for the lockup (blend through view-space matrices, rendered in a front pass so the world fades underneath; it reads as one object). Real-site variant: cubes snap flat into the real pixels of the page, then the rest of the page wipes in behind them.

## Structure (20 s, 10 bars)
1. 0–4 s, the problem: the UI in a messy state (a pile of cards), the slam headline ("is a pile.").
2. 4–7 s, the ask: the prompt bar on the relay line, typed request, send.
3. 7–12 s, the change: the sort, column by column, the dot sweeping the line; a 0.7 s reveal of the whole board.
4. 12–15 s, the helper: the mascot hops past the line and lands on Done; headline "in its place.".
5. 15–20 s, the lockup: the line glides in, the mascot lands on it, the dot writes the wordmark; hold ≥1.65 s.

Real-site variant (20 s): empty browser → the character walks in carrying the page → five throws on five beats (nav, head, image, button, footer), each block landing as cubes that snap flat into the real pixels with a red selection and a mono size chip ("NAV · 1440×118") → the rest of the page wipes in → pull back, the character bursts and re-stacks on the resolve → the caption.

## 8–10 s catalog cut
- 0–2 s the problem + slam · 2–5.5 s the change (one sort pass) · 5.5–7.5 s the helper lands on the result · 7.5–10 s the lockup (mark + name + line / URL) held ≥1.5 s.

## Numbers
- 1920x1080 at 60 fps (1200 frames for 20 s); `?hq=1` = 3840x2160 with 12 subframes (studio finish, three TEMPLATE.md).
- App window 1760x1040 (240 px sidebar, 60 px top bar, four 340 px columns 24 px apart), cards 340x88, radius 10.
- On-screen sizes per shot measured with the projection probe (`tools/probe.mjs` + `tools/sizes.js`): card titles 29–38 px in the reading shots, window covering 62–99% of the frame; only a 0.7 s reveal and the calm backdrop shot may go under 28 px.
- **Texture density:** texels per board px = 2 × max board scale × output scale (5 for cards and headers at 4K, 4 for the window, 3 / 2.5 for drafts). Close cameras on a 2-texel bake go soft.
- Relay line 3 px on screen at every scale: a world strip of width `3 px / (screen px per board px along y)` plus a sprite dot of the same rule, and an identical overlay twin where the line must leave the board or sit over a scrim.
- Hero: 160 board px wide (about 290 px on screen in the helper shot, 380 px on Done, 240 px as the logo mark); its lit front face must read the brand hex by pixel.

## Sound
- Voice: none.
- Music: a synthesized 120 BPM bed (pad, soft kick); **the hit replaces the kick on its beat**, and card ticks at 12 per second carry the rhythm without a kick under them.
- SFX: keys while typing, a send click, card ticks, snap and settle clicks, landing boops for the mascot, a resolve chord on the lockup. Every hit peaks 1 frame after its picture, 3–6 dB over the bed (audio.md §6).
- A thin bed makes a peaky master: raise the pad rather than trimming hits; soften transient layers (click 0.45, a 4 ms attack on the thock). Master once to −14 LUFS, mux with `mux.mjs --mastered` (a second loudnorm added a click in v1).

## Build recipe (proven in the lab films)
- Start from `assets/styles/builds/M-45/index.html` (`?audio=1` renders the score in the same page): three.js 0.160.0, UI drawn to Canvas-2D textures at 2x on planes (`colorSpace = SRGB`, anisotropy max, mipmaps), a dynamic texture redrawn only when its state key changes (counts, typing, chips), `renderOrder` by height above the board so shadows sort.
- Motion blur in-page: per sample, the world into an MSAA half-float target, optional separable blur (rack focus), composite and overlay passes, additive accumulation into a float target with `autoClear` off (three TEMPLATE.md "Studio finish").
- Hero colour: a camera-space key plus a board-space light from the board's front edge, faded out across a leap; measure the front-face pixel and tune until it reads the hex (a key from above turned D97757 brick-brown). One smooth body: `ExtrudeGeometry` of the pixel outline with eye holes and a 0.16 px bevel; recessed eyes only 0.5 px deep, eye envMap 0.12.
- Probe first: `__proj(t, x, y, z)` reports where board points land in pixels; headline baselines and calm-shot framing come from it, not from thumbnails (a contact sheet's scale faked a camera bug once).
- Speed graph: the mean absolute difference per frame at 240x136 (one ffmpeg pipe) finds parked frames and camera whips that nothing else caught.
- **Real-site variant** (`builds/M-45/real-site/`): `node tools/shoot.mjs https://example.com site/example` captures the page at 1440 css px, DPR 2, in 6000 px bands stitched in the page (puppeteer full-page shots repeat past 16,384 device px), and writes a JSON of five block rects (`nav`, `head`, `image`, `button`, `footer`) to fix by hand; render with `--q "site=site/example.jpg"`. Tiles, crisp block planes and the fill-in plane sample one page texture (an instanced `aUv` per cube, injected with `onBeforeCompile`, front face only by `smoothstep(0.55, 0.85, normal.z)`), so the swap from cubes to page is invisible.

## Template parameters
- Burrow build: the copy, mails and columns are data blocks at the top of `index.html`; `?t=`, `?hq=1`, `?audio=1`, `?play`.
- Real-site build: `?site=` (screenshot; reads the sidecar `.json`), `?caption=` (`|` = line break), `?addr=` (address bar), camera overrides `ws/wx/wy` (working shot), `es/ex/ey` (end shot), `cx/cy` (caption), plus `?t=`, `?hq=1`, `?s=`, `?play`.

## Adjustable knobs
- palette → brand accent (keep the light monochrome UI and one accent)
- the product: your own UI as data (cards, columns, sidebar) or a real site (`shoot.mjs`)
- the relay idea: which line carries through the film
- pace: 120 BPM default; one bar per scene
- aspect: 16:9 native; 9:16 needs new camera keys (recompose, don't crop)
- Anything outside these knobs changes the style: say so and suggest the closer catalog style (M-31 for a dark keynote, M-32 for a living screencast, M-41 for a cube sting).

## Pitfalls (from the lab)
- UI too small: write sizes per shot and measure them (≥28 px at key moments). v1's board-scale shots read as a strip of tiny cards.
- Five scenes with no thread: carry one line or dot through every shot.
- Tracking a hopping character at close range smears the whole board under the shutter.
- An overlay projected with the jittered camera gets the Halton offset twice: project with a clone made before `setViewOffset`.
- A spring on a scale overshoots below 0 and mirrors the mesh (tiles back-face culled for 10 frames): clamp sprung scales.
- A helper built for unit planes double-scales a sized plane (the frame turned solid red): one convention per helper.
- Overlapping fades leave an empty UI state: overlap the crossfades.
- Puppeteer screenshots over 16,384 device px repeat the top of the page: shoot in bands and check the bottom crop by eye.
- A character in front of a floating panel is a vertical framing problem: probe the character's eye row and the panel's top per camera key.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant; no em dashes or exclamation marks on screen.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-45 (Light UI Launch Film / סרט השקה של ממשק בהיר) מהקטלוג, עם התבנית three ועם assets/styles/builds/M-45/index.html כנקודת התחלה (או builds/M-45/real-site/ לאתר אמיתי).

=== BRAND (להחליף) ===
מוצר: [שם המוצר] · מה הוא עושה במשפט: [...]
צבע מבטא אחד: [#D97757] (קו הממסר והנקודה, כפתור השליחה, צ'יפים, ה-V, הקמע; שום דבר אחר)
הגיבור: [הקמע / הלוגו שלכם כגריד פיקסלים, או בלי דמות]
ממשק: [העמודות, הכרטיסים והנתונים האמיתיים: שמות, סכומים, שעות] — או אתר: [https://...]
סיום: [שם + שורה + כתובת]
=== END BRAND ===

מטרה: סרט השקה של 20 שניות שבו הצופה מרגיש את השינוי האחד במוצר (בלגן הופך לסדר) וזוכר את הקו האחד שעובר דרך כל השוטים.
פלט: קובץ HTML אחד, three.js 0.160.0, 1920x1080, ‏?hq=1 ל-3840x2160 עם 12 תת-פריימים; ‏20 שניות ב-60fps = 1200 פריימים, 120 BPM (ביט = 30 פריימים), כל חיתוך ונחיתה על ביט.
לוק: ממשק בהיר מונוכרומטי: רקע F2F2EF, חלון וכרטיסים FFFFFF, קווי שיער E5E5E1 בדיוק 1px, טקסט 8B8B85 / 5F5F5A, דיו 0F0F0F, ומבטא אחד בלבד. הממשק מצויר כטקסטורות Canvas-2D על משטחים בתלת-ממד (MeshBasic, צבעים מדויקים), צללי כרטיסים שגדלים עם ההרמה, אייקונים בקו 1.6px, בלי אימוג'י, נתונים אמיתיים.
רעיון: קו מבטא אחד עובר בכל שוט: קו הכותרת, הקו שעליו יושבת שורת הפרומפט, המסילה של נקודת המיון, הקו שהקמע קופץ מעליו, קו התחתון של הכותרת ושל הלוגו בסוף. 3px על המסך בכל קנה מידה.
שוטים: 1) הבעיה + כותרת שנוחתת בגדול (1.08 → קפיץ 0.6 / 4 הרץ, קיק מצלמה 2.5–4%) 2) הבקשה בשורת הפרומפט 3) המיון: כרטיסים עפים בקשתות לעמודות, הנקודה רצה על הקו 4) העוזר נוחת על התוצאה 5) הלוגו: הקו נכנס, הקמע נוחת עליו, הנקודה כותבת את השם; החזקה של 1.65 שניות לפחות.
מצלמה: כתובה כקנה מידה של הלוח (1.4–2.4x), כותרות כרטיסים 28–38px על המסך; בלי מעקב אחרי דמות מעל 1.5x: מחזיקים פריים ונותנים לה לחצות.
טיפוגרפיה עברית: כותרות ב-Suez One או Secular One מעוגנות לימין וממוקמות לפי הקו הנמדד, טקסט ממשק ב-Heebo / Rubik, בלי Assistant; ממשק בעברית במראה (סרגל צד מימין, מיון מימין לשמאל); מספרים, סכומים ושעות כרצף LTR.
סאונד: ביט מסונתז 120 BPM, המכה מחליפה את הקיק בביט שלה, טיקים של כרטיסים, קליקים, בופ לנחיתות, אקורד בסיום; כל מכה פריים אחד אחרי התמונה; מאסטר אחד ל-‎-14 LUFS ואז AAC בלי loudnorm.
אסור: גרדיאנטים סגולים/כחולים, זוהר, חלקיקים, טקסט שזז בזמן קריאה, פייד-ועלייה על כל אלמנט, הכל נכנס בבת אחת, מקפים ארוכים, סימני קריאה.
QA: בדיקת גדלים על המסך לכל שוט (probe), רצועות ביט (5 פריימים סביב כל ביט), גרף מהירות לפריימים קפואים, צבע הקמע נמדד בפיקסלים, ואז רינדור HQ אחד.
```

## Before a club release (TODO)
- The reference builds and the sample use the Claude mascot as the app's logo and helper (and the real-site variant uses Cube Claude and guyaga.club). For your own films swap in a neutral original character (or the member's own mark).

## Sample
- Reference sample: `assets/styles/samples/M-45.mp4` (+ `M-45.jpg`), "Burrow" v2 (05 v2 `final.mp4` re-encoded to CRF 23). Build: `assets/styles/builds/M-45/` (`index.html`, `beats.sh`, `tools/audio.mjs`, `master.py`, `measure.py`, `probe.mjs`, `sizes.js`). Real-site variant: `builds/M-45/real-site/` (`index.html`, `site/guyaga-club.jpg` + `.json`, `tools/shoot.mjs`, `probe.mjs`, sound tools); its film is in the lab at `D:/motion 2.0/lab/prod/B-claude-builds-page/final-web.mp4`.
