# M-44 · Neural Constellation Doc · קונסטלציה עצבית

**Category:** Data & documentary motion graphics · **Mode:** code only (Canvas 2D, no libraries) · **Difficulty:** ●●○ · **Template:** `blank` (start from the reference build `M-44/index.html` (not shipped in this public repo; the recipe here is complete)) · **Cost:** $0 · **Time:** 30–45 min to adapt, about 20 min per weekly re-render · **Native:** 16:9, adapted 9:16 (both from one page)

**Use it for (members):** a weekly or monthly news roundup ("five stories, one story"), a research digest, a "how these ideas connect" explainer, a community or course recap. It ends on a practical layer (title + date + site) held ≥1.5 s. Also good for: a data-driven recurring reel, where only a JSON file changes each week.

## Look
- Palette: near-black ground 0B0A0D with a warm radial lift 2A1C12 (22%) and a 12% vignette; gold E9A94F threads with FFE2B0 heads and an F2B65C halo; paper F5F0E8, dim 8E8578; chips 17130F with a 4A3B2E stroke. One warm hot core FFECC8 → F2B65C, only at the climax.
- Texture & drawing: three planes. (1) A faint word field of the topic's own terms, 3 depth layers at 5 / 5.5 / 8%, slowly drifting and out of focus in front. (2) A gold node graph: 40 dim background nodes joined to their 2 nearest neighbours at 6%, plus the 5 story nodes. (3) The HUD: header, captions, chips. Glow lives on threads, node heads and the core only; never on text.
- Type: Hebrew **Secular One** (headlines, story title, end title) + **Heebo 400/500** (one-liners, labels, chips, header); Latin terms and numbers in labels **JetBrains Mono 400**.

## Hebrew type & RTL
- Display in Secular One, text in Heebo, never Assistant (references/hebrew-type.md). 16:9: headlines 64 px (fitted to 50), labels 28 px. 9:16: headlines 64 px (3 lines), one-liners 44 px, labels and header 38–40 px.
- **Every Hebrew line is laid out by hand**, token by token, right to left: consecutive Latin/number words are grouped into one LTR run ("Muse Wonder", "Claude Opus 5.5", "241"), a Latin run's trailing punctuation is drawn on its LEFT, and a line never starts with a Latin run (the wrapper carries the previous Hebrew word down with it). Canvas bidi on a whole mixed line is never trusted.
- Blocks anchor right (title-safe right edge in 16:9, x 932 in 9:16), caption blocks are bottom-anchored, reveals run in reading order (right to left), chips wipe in from the right. The story title and the end card are centred (a period card); nothing else is.

## Motion
- Eases & acting: enter ease-out-expo (0.16,1,0.3,1), moves ease-in-out-quart (0.76,0,0.24,1), exits ease-in-expo; node pops and the cluster landing on a spring (damping 0.5–0.6, 2.4–3 Hz). Caption tokens: 0.05 s apart, 0.2 s each, opacity 0 / blur 10 px → 1 / 0, no position change; exit as one block, 0.15 s, blur to 6 px.
- Frame rate: 60 fps (30 works; halve every frame count).
- Camera: 2D, never parked: the focus eases 6% toward each newly lit node, scale creeps 1.0 → 1.04, back to 1.0 for the links; the word field parallaxes with it (0.25 / 0.55 / 1.0).
- Signature transitions: a node ignites (spring pop + a 16 → 120 px ring pulse + its 3 nearest background nodes flash); a sequence thread draws from the previous story to this one; the relation links draw one by one and **pull** their nodes into one cluster; the cluster turns 10° and breathes around a hot core; everything collapses onto a pentagon emblem above the end title.

## Structure (26 s, 60 fps)
1. 0–0.9 s: frame 0 is finished: word field, dim graph, five dormant rings, an intro block (kicker + title + week) that blurs out.
2. 1.0–17.5 s: five stories, 3.3 s each: node ignites → chip (number + tag) → headline → one-liner, bottom-right; node labels stay.
3. 17.4–19.6 s: the links draw, sequence threads fade, the related nodes are pulled into a cluster; outside nodes dim to 30%.
4. 19.6–23.4 s: the hot core grows; "the story of the week" (label, title, line) under the cluster.
5. 23.5–26.0 s: all five nodes fold into a pentagon emblem; end title, week label, site, held 1.8 s.

## 8–10 s catalog cut
- 0–0.6 s intro block · 0.6–5.4 s three stories × 1.6 s (headline only, no one-liner) · 5.4–6.6 s links + pull · 6.6–8.0 s the story title · 8.0–10.0 s end card (held ≥1.5 s).

## Numbers
- 16:9: header baseline y 100 (title right at x 1824, week left at x 96); graph box x 190–1730, y 160–690; caption block bottom baseline y 990 at x 1824, measure 1250; cluster at (960, 370), ring 185 × (1.25, 0.85); story title y 752; end emblem (960, 330) r 64, end title 150 px at y 610.
- 9:16: everything inside x 88–932 / y 278–1480; header y 336; graph box x 100–980, y 400–960; caption baseline y 1440 at x 932, measure 844; cluster (510, 650) r 170; story title y 1100 (84 px, 2 lines); end emblem (510, 720) r 70, title 120 px at y 1010.
- Threads: three additive strokes 10 px 7% / 4 px 22% / 1.5 px 90%; links bow sideways 20% of their length, to the side clear of other nodes.
- Text 28 px or more everywhere at 1080p.

## Sound
- Voice: none (or a calm Hebrew read of the story title only).
- Music: a soft synthesized pad, 120 BPM half-time, D major (Dmaj9 → Bm9 → Gmaj7#11 → Asus2 → Dmaj9); sub and 8th-note plucks from the links; the bed ducks 10 dB for 0.4 s before the story.
- SFX: a warm bell per ignite (pentatonic, rising), a tick per chip, a pitched tick per link, a swell + soft thump on the cluster landing, a chime on the story title, a Dmaj9 bell chord on the end title. Every hit peaks on frame + 1.
- Master once to −14 LUFS (volume + limiter), mux to AAC with no second loudnorm; decode and check hits against frames.

## Build recipe (proven in the lab film; code in `assets/styles/builds/M-44/`)
- Data first: `data.json` (title, intro, week, site, storyLabel, story {title, line}, terms[], items[5] {id, headline ≤12 words, line, tag, links[], source}). The page fetches it (`?data=` picks another file) and keeps an inline copy as the fallback; `sync-data.mjs` validates and refreshes that copy.
- Relationships drive the climax: union-find on the links, the largest group of 2+ items is the cluster, the rest stay out (none = all five).
- Text is laid out once after fonts load (`fitWrap`: shrink to fit the line budget, then balance the lines); the layout object `LY` holds every frame-dependent number per format.
- Studio finish: float accumulation (RGBA16F), 12 samples over a 0.45-frame shutter, Halton jitter, rendered at 2x (`?hq=1`) and Lanczos-downsampled; text content never changes across the shutter.
- The sound reads `window.EVENTS` from the page, so it follows the data. `make-week.sh` does render → score → master → mux → check for both formats.

## Adjustable knobs
- palette → brand colours (keep a dark ground, one warm accent and the value ladder)
- pace: 3.3 s per story (calm) / 2.6 s (punchy, shorter one-liners)
- aspect: 16:9 / 9:16 (both from one page)
- count: 5 stories (3–7 works; add slots to `LY.slots`)
- the climax: cluster + story (default) or a ranking (largest node wins)
- Anything outside these knobs changes the style: say so and suggest the closer catalog style (M-28 Data Reel, M-31 Dark Keynote).

## Pitfalls
- Canvas bidi on a mixed Hebrew/Latin line: a two-word Latin name placed word by word comes out reversed ("Wonder Muse"), and its trailing comma lands on the wrong side. Group LTR runs, move the punctuation, never start a line with a Latin run.
- A balanced wrap in 9:16 can push a Latin run to the start of a line: check every headline in both formats.
- Node labels in a tall frame collide (one label grows right, its neighbour left): give every slot a label side and check the 9:16 sheet at the last story, when all five labels are on.
- A straight or centre-bowed link that passes over an unrelated node reads as joining it: bow sideways, away from other nodes.
- A sequence thread can run straight through a label: place the slots so threads pass under or beside labels.
- Frame 0 must be finished (intro block); a header that repeats the intro's title on frame 0 reads as a mistake, so the header waits.
- Word-field keep-outs must hold from frame 0 and cover the caption block, the story text and the end card; thin the field over the graph.
- 60 fps doubles every render: 4K / 12 samples ran at about 0.17 s/frame with 2 workers on a shared 3090.
- Hebrew display only in Suez One / Karantina / Secular One, supporting text in Rubik / Heebo / Alef, never Assistant; no em dashes, exclamation marks or emojis on screen.

## Director prompt (copy for members)

```
תשתמש בסקיל motion-studio בסגנון M-44 (Neural Constellation Doc) מהקטלוג.
פורמט: 16:9 ו-9:16 מאותו עמוד, 26 שניות, 60fps (או 30fps).

BRAND (להחליף):
  title: [שם הסדרה, למשל "האורקל השבועי"]
  site: [הדומיין שלכם]
  ground: #0B0A0D · accent: #E9A94F · head: #FFE2B0 · paper: #F5F0E8 · dim: #8E8578
  fonts: Secular One (כותרות) + Heebo 400/500 (טקסט) + JetBrains Mono (מונחים לועזיים)

DATA: קובץ data.json עם 5 פריטים: כותרת עד 12 מילים, שורה אחת קצרה, תגית, וקישורים בין פריטים קשורים; "הסיפור של השבוע" (כותרת + שורה); 20-30 מונחים לשדה המילים ברקע. מקורות: [הקישורים שלכם]. טענות רק מתוך המקורות.

לוק: רקע כמעט שחור עם הרמה חמה עדינה, שדה מילים חלש (5-8%) של מונחי השבוע בשלוש שכבות עומק, גרף צמתים זהוב: 40 צמתי רקע עמומים וחמישה צמתי סיפור. זוהר רק על החוטים, ראשי הצמתים והליבה, אף פעם לא על טקסט.
תנועה: כל סיפור מדליק צומת (פופ על קפיץ + טבעת מתרחבת), חוט רצף מהסיפור הקודם, צ'יפ עם מספר ותגית נכנס מימין, הכותרת נחשפת מילה אחרי מילה מימין לשמאל בטשטוש (בלי תזוזה), ואז שורת ההסבר. אחרי חמשת הסיפורים: הקישורים נמשכים אחד אחד ומושכים את הצמתים הקשורים לאשכול אחד סביב ליבה חמה, הצמתים שמחוץ לאשכול מתעמעמים, ומתחת לאשכול "הסיפור של השבוע". סיום: כל הצמתים מתקפלים לסמל מחומש מעל שם הסדרה, השבוע והאתר, לפחות 1.5 שניות.
מצלמה: דו-ממדית, נעה 6% לעבר כל צומת חדש, זום עדין 1.0-1.04.
טיפוגרפיה עברית: Secular One + Heebo, בלי Assistant; כל שורה מסודרת ידנית מימין לשמאל, שמות לועזיים כרצף LTR אחד, פיסוק של רצף לועזי בצד שמאל שלו, שורה לא מתחילה במילה לועזית. בלוקים מעוגנים לימין; טקסט 28px ומעלה (ב-9:16 לפחות 44px לגוף).
9:16: קומפוזיציה מחדש, לא חיתוך: הגרף למעלה, בלוק הכתוביות למטה בתוך x 88-932 / y 278-1480.
סאונד: פד רך ב-D מז'ור, פעמון חם לכל צומת, טיק לכל קישור, סוול ונקישה רכה כשהאשכול נוחת, צ'יים על הסיפור, אקורד פעמונים על הסיום; כל מכה שיא בפריים +1; מאסטר אחד ל-‎-14 LUFS.
כללים: בלי קווים ארוכים (em dash), בלי סימני קריאה ואימוג'י; דף סטילס בשני הפורמטים ובדיקת כל שורה עברית אות-אות לפני רינדור מלא; motion blur רק על מיקום, סקייל ושקיפות.
```

## Sample
- Reference sample: `assets/styles/samples/M-44.mp4` (+ `M-44.jpg`). Build: `assets/styles/builds/M-44/` (`index.html`, `data.json`, `sync-data.mjs`, `audio.mjs`, `measure.py`, `beats.sh`, `make-week.sh`, weekly steps in `render-week.md`). Lab record: `D:/motion 2.0/lab/prod/D-oracle-weekly/` (`final-9x16.mp4`), lineage `lab/03-neural-constellation`.
