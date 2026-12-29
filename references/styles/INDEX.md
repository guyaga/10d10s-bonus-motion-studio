# Style catalog index (M-01 … M-51)

> Reference builds (`assets/styles/builds/...`) named in the specs are not shipped in this repo. Each spec's build recipe and sample are enough to build the style.

Open this first. Pick the style, then read ONLY its file: `references/styles/<ID>-<slug>.md`. Titles are T-xx (TITLES.md).
Every piece is built on a member use case (USE-CASES.md) and ends on a practical layer held ≥1.5 s. ✓ = approved reference sample in assets/styles/samples/ · ◇ = lab reference sample there (round 3, not yet approved). Round-3 styles (M-41…M-51) were proven with a reference build (kept in the lab, not shipped in this public repo; each spec holds the full recipe) and carry their prompt in the directed form (GOAL / OUTPUT / TIME / LOOK / MOTION / SHOTS / BAN / QA + a swappable BRAND block, directing.md §2b).
Hebrew type in every style: display in **Suez One** (premium/crafted), **Karantina** (manga/comic/pop, big sizes only) or **Secular One** (tech/data/UI); supporting text in Rubik / Heebo / Alef; never Assistant; numbers and prices as fixed LTR runs (references/hebrew-type.md). Each spec names its pairing.
**Formats: every style is delivered in 16:9, 9:16 or both** (one page, two renders, same audio: `references/formats.md`). *Native* is the format the spec and sample are built in (M-27 and M-28 are 9:16, M-43 is 1:1, the rest 16:9; M-44 and M-49 render both formats from one page); the other one is recomposed, never cropped. `styles.json` has `native` and `formats` per style.
Modes: code = code only · img = + AI images · vid = + AI video · foot = + your footage · web = + web page. Difficulty ● easy … ●●● advanced.

| ID | שם | Name | Category | Use it for | Mode | Diff | Template | Native | Cost · time |
|---|---|---|---|---|---|---|---|---|---|
| M-01 | מנגה בדיו | Manga Ink | Animation | product / course / service launch, community call / join us, event or workshop promo | img+vid | ●● | `manga-ink` | 16:9 | $1–2 / 25 s (images + 2–3 clips) · 15–25 min |
| M-02 ◇ | ספר תמונות מנייר | Paper Storybook (+ torn-paper variant, sample M-02b) | Animation | lesson or explainer hook, community call / join us, local business promo | code | ●● | `paper-storybook` | 16:9 | $0 (+ TTS cents) · 15–20 min |
| M-03 | פיקסל ועיפרון | Pixel & Pencil ('written, not generated') | Animation | product / course / service launch, product or feature reveal, community call / join us | code | ●● | `handmade-pixel` | 16:9 | $0 · 15–25 min |
| M-04 | דיו סיני | Ink Wash | Animation | lesson or explainer hook, community call / join us, product / course / service launch | code | ●●● | `blank` | 16:9 | $0 · 25–40 min |
| M-05 ✓ | צבעי מים | Watercolour Walk | Animation | event or workshop promo, local business promo, community call / join us | code+img | ●●● | `blank` | 16:9 | $0–0.5 · 25–40 min |
| M-06 | ספר ילדים בצבעי שעווה | Crayon Picture Book | Animation | lesson or explainer hook, local business promo, community call / join us | code | ●● | `paper-storybook` | 16:9 | $0 · 20–30 min |
| M-07 ✓ | קו אחד | One-Line Drawing | Animation | product / course / service launch, milestone or growth update, community call / join us | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-08 ✓ | לוח מחיק | Whiteboard Explainer | Animation | lesson or explainer hook, product or feature reveal, product / course / service launch | code | ● | `blank` | 16:9 | $0 · 15–25 min |
| M-09 | סקיצה בעט וצבע | Pen & Wash Sketch | Animation | event or workshop promo, local business promo, product / course / service launch | code+img | ●● | `blank` | 16:9 | $0–0.5 · 20–30 min |
| M-10 ✓ | ציור שמן עבה | Impasto Oil | Animation | product / course / service launch, milestone or growth update, local business promo | code+img | ●●● | `blank` | 16:9 | $0–0.5 · 30–45 min |
| M-11 | קריקטורה משנות ה-30 | 1930s Rubber-Hose Cartoon | Animation | local business promo, product / course / service launch, community call / join us | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-12 ✓ | אנימה צ'ל שנות ה-80 | 80s Cel Anime | Animation | local business promo, product / course / service launch, event or workshop promo | code+img+vid | ●●● | `blank` | 16:9 | $0.5–2 · 30–60 min |
| M-13 ✓ | גזירת נייר אדומה | Red Paper-cut | Animation | event or workshop promo, community call / join us, local business promo | code | ●● | `blank` | 16:9 | $0 · 25–35 min |
| M-14 | תיאטרון צלליות | Shadow Puppet Theatre | Animation | lesson or explainer hook, milestone or growth update, product / course / service launch | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-15 | קופסת נייר מוארת | Paper Lightbox | Materials & 3D in code | event or workshop promo, community call / join us, milestone or growth update | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-16 | קומדיית מנגה בשני קולות | Two-Voice Manga Comedy | Animation | community call / join us, product / course / service launch, product or feature reveal | img+vid | ●● | `blank` | 16:9 | $1–2 / 30 s · 20–30 min |
| M-17 ✓ | טיפוגרפיה שוויצרית | Swiss Kinetic Type | Motion graphics & type | event or workshop promo, product / course / service launch, weekly recurring reel | code | ● | `blank` | 16:9 | $0 · 10–20 min |
| M-18 ✓ | פתיח שנות ה-60 מנייר גזור | 60s Cut-Paper Title Sequence | Motion graphics & type | webinar or podcast opener, event or workshop promo, product / course / service launch | code | ●● | `blank` | 16:9 | $0 · 20–30 min |
| M-19 ✓ | ארט דקו | Art Deco Gold | Motion graphics & type | event or workshop promo, product / course / service launch, milestone or growth update | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-20 | שרטוט כחול | Blueprint | Motion graphics & type | product or feature reveal, lesson or explainer hook, product / course / service launch | code | ●● | `blank` | 16:9 | $0 · 20–35 min |
| M-21 ✓ | הדפס ריסוגרף | Risograph Print | Motion graphics & type | event or workshop promo, local business promo, product / course / service launch | code | ●● | `blank` | 16:9 | $0 · 20–30 min |
| M-22 ✓ | תיק חקירה בהדפס | Halftone Dossier | Motion graphics & type | product or feature reveal, lesson or explainer hook, community call / join us | code | ●● | `blank` | 16:9 | $0 · 20–30 min |
| M-23 | חיתוך עץ | Woodcut Print | Motion graphics & type | milestone or growth update, product / course / service launch, local business promo | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-24 | ויטראז' | Stained Glass | Motion graphics & type | milestone or growth update, community call / join us, event or workshop promo | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-25 | קטלוג פיקטוגרמות | Pictogram Catalogue | Motion graphics & type | weekly recurring reel, product or feature reveal, local business promo | code | ●● | `blank` | 16:9 | $0 · 20–30 min |
| M-26 ✓ | טרמינל ASCII | Terminal / ASCII | Motion graphics & type | product / course / service launch, product or feature reveal, weekly recurring reel | code | ●● | `blank` | 16:9 | $0 · 20–35 min |
| M-27 | שורט עם כתוביות קינטיות | Kinetic Caption Short | Motion graphics & type | weekly recurring reel, lesson or explainer hook, community call / join us | code+foot | ● | `talking-head` | 9:16 | $0 · 10–20 min |
| M-28 | ריל נתונים | Data Reel | Info & data | weekly recurring reel, milestone or growth update, local business promo | code | ● | `data-reel` | 9:16 | $0 · 15–20 min |
| M-29 | סיפור בנתונים | Data Storytelling Chart | Info & data | milestone or growth update, lesson or explainer hook, weekly recurring reel | code | ●● | `blank` | 16:9 | $0 · 20–35 min |
| M-30 ✓ | אינפוגרפיקה איזומטרית | Isometric Infographic | Info & data | lesson or explainer hook, product or feature reveal, local business promo | code | ●● | `blank` | 16:9 | $0 · 25–40 min |
| M-31 ✓ | השקת מוצר טק | Dark Tech Keynote | Info & data | product or feature reveal, product / course / service launch, weekly recurring reel | code | ●● | `three` | 16:9 | $0 · 20–35 min |
| M-32 | מסך חי | Living Screencast | Info & data | lesson or explainer hook, product or feature reveal, product / course / service launch | code | ●● | `blank` | 16:9 | $0 · 25–40 min |
| M-33 | טוקינג הד עם כרטיסים | Talking-Head + Glass Cards | Hybrid: AI video + overlays | lesson or explainer hook, webinar or podcast opener, weekly recurring reel | foot | ●● | `talking-head` | 16:9 | $0 · 15–30 min |
| M-34 ✓ | וידאו AI עם הסברים וכותרות | AI Video + Callouts | Hybrid: AI video + overlays | local business promo, product or feature reveal, product / course / service launch | vid | ●● | `blank` | 16:9 | $1–4 · 20–40 min |
| M-35 | אתר גלילה עם וידאו | Scroll-Scrub Site | Hybrid: AI video + overlays | product / course / service launch, product or feature reveal, event or workshop promo | img+vid+web | ●●● | `blank` | 16:9 | $1–3 · 30–60 min |
| M-36 | מוצר עם נקודות מידע | Product Hotspots | Hybrid: AI video + overlays | local business promo, product or feature reveal, product / course / service launch | vid+img | ●● | `blank` | 16:9 | $1–4 · 25–40 min |
| M-37 | סרט אילם | 1920s Silent Film | Cinematic eras | local business promo, community call / join us, product / course / service launch | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-38 | קלטת VHS מצולמת | VHS Found Footage | Cinematic eras | product / course / service launch, event or workshop promo, community call / join us | code | ●●● | `blank` | 16:9 | $0 · 30–45 min |
| M-39 ✓ | עולם לואו-פולי | Low-Poly Island | Materials & 3D in code | milestone or growth update, community call / join us, weekly recurring reel | code | ●●● | `three` | 16:9 | $0 · 30–60 min |
| M-40 | מוצר זכוכית בסטודיו | Glass Product Render (Night; Day = M-48) | Materials & 3D in code | product / course / service launch, product or feature reveal, local business promo | code | ●●● | `three` | 16:9 | $0 · 40–60 min |
| M-41 ◇ | בניית קוביות | Cube Build | Materials & 3D in code | product / course / service launch, product or feature reveal, milestone or growth update | code | ●● | `three` | 16:9 | $0 · 40–60 min |
| M-42 ◇ | תא ההקרנה | Projection Booth | Materials & 3D in code | lesson or explainer hook, product / course / service launch, webinar or podcast opener | code | ●●● | `three` | 16:9 | $0 · 40–60 min |
| M-43 ◇ | כותרת כרום נוזלי | Liquid Chrome Title | Motion graphics & type | product / course / service launch, product or feature reveal, webinar or podcast opener | code | ●●● | `three` | 1:1 | $0 · 30–60 min |
| M-44 ◇ | קונסטלציה עצבית | Neural Constellation Doc | Info & data | weekly recurring reel, lesson or explainer hook, community call / join us | code | ●● | `blank` | 16:9 | $0 · 30–45 min |
| M-45 ◇ | סרט השקה של ממשק בהיר | Light UI Launch Film | Info & data | product / course / service launch, product or feature reveal, local business promo | code (+web) | ●●● | `three` | 16:9 | $0 · 45–60 min |
| M-46 ◇ | שואוריל קוביות | Acid Showreel | Motion graphics & type | product / course / service launch, event or workshop promo, community call / join us | code | ●●● | `three` | 16:9 | $0 · 30–45 min |
| M-47 ◇ | קמע על ציר הזמן | Voxel Mascot on a Timeline | Materials & 3D in code | lesson or explainer hook, product / course / service launch, product or feature reveal | code | ●● | `three` | 16:9 | $0 · 60–90 min |
| M-48 ◇ | סרט מוצר בסטודיו | Studio Product Film (Day; Night = M-40) | Materials & 3D in code | product / course / service launch, product or feature reveal, local business promo | code | ●●● | `three` | 16:9 | $0 · 60–90 min |
| M-49 ◇ | הנקודה השוויצרית | Swiss Dot Reel | Motion graphics & type | lesson or explainer hook, product or feature reveal, weekly recurring reel | code | ●● | `blank` | 16:9 | $0 · 30–45 min |
| M-50 | (merged into M-02) | Torn-Paper Story → M-02 variant | Animation | not a catalog code: use M-02's torn-paper variant (sample `M-02b`) | — | — | `paper-storybook` | 16:9 | — |
| M-51 ◇ | ריסו פופ על הקליפ | Zine Pop Overlay | Hybrid: AI video + overlays | product or feature reveal, event or workshop promo, product / course / service launch | foot / vid | ●● | `blank` | 16:9 | $0 overlay · 20–40 min |

## Pick by goal (when the user names no style)
- Promo / launch / manifesto: M-01, M-17, M-18, M-31, M-46 · Explainer / lesson: M-08, M-02, M-29, M-30, M-47, M-49 · Kids / warm: M-02 (and its torn-paper variant), M-06, M-13
- Social 9:16: M-27, M-28, M-16, M-01, M-49 · Footage you have: M-33, M-27, M-51 · AI video you generated: M-34, M-36, M-51 · Web page: M-35, M-45 (real-site variant)
- Premium / luxury: M-19, M-40, M-48, M-10, M-04 · Retro / nostalgia: M-11, M-12, M-37, M-38, M-03 · Data: M-28, M-29, M-30, M-25, M-44
- Product film: M-48 (Day) / M-40 (Night), one family with shared motion · App or site launch: M-45, M-31 · Course or lesson launch with your own screens: M-42 · Weekly news roundup: M-44, M-28
- Loop / sting / X GIF: M-41 (cube logo or name), M-43 (chrome name drop), M-47 · Showreel: M-46 · Character in 3D: M-41, M-42, M-47

Files: `M-01-manga-ink.md`, `M-02-paper-storybook.md`, `M-03-pixel-pencil.md`, `M-04-ink-wash.md`, `M-05-watercolor.md`, `M-06-crayon-book.md`, `M-07-one-line.md`, `M-08-whiteboard.md`, `M-09-pen-wash-sketch.md`, `M-10-impasto-oil.md`, `M-11-rubber-hose.md`, `M-12-cel-anime-80s.md`, `M-13-red-papercut.md`, `M-14-shadow-puppet.md`, `M-15-paper-lightbox.md`, `M-16-manga-comedy.md`, `M-17-swiss-kinetic.md`, `M-18-cutpaper-titles.md`, `M-19-art-deco.md`, `M-20-blueprint.md`, `M-21-risograph.md`, `M-22-halftone-dossier.md`, `M-23-woodcut.md`, `M-24-stained-glass.md`, `M-25-pictogram-catalogue.md`, `M-26-terminal-ascii.md`, `M-27-kinetic-captions.md`, `M-28-data-reel.md`, `M-29-data-story-chart.md`, `M-30-iso-infographic.md`, `M-31-dark-keynote.md`, `M-32-living-screencast.md`, `M-33-talking-head-cards.md`, `M-34-ai-video-callouts.md`, `M-35-scroll-scrub-site.md`, `M-36-product-hotspots.md`, `M-37-silent-film.md`, `M-38-vhs-found-footage.md`, `M-39-lowpoly-island.md`, `M-40-glass-product.md`, `M-41-cube-build.md`, `M-42-projection-booth.md`, `M-43-liquid-chrome-title.md`, `M-44-neural-constellation.md`, `M-45-light-ui-launch.md`, `M-46-acid-showreel.md`, `M-47-voxel-timeline.md`, `M-48-studio-product.md`, `M-49-swiss-dot.md`, `M-51-zine-overlay.md` (M-50 Torn-Paper Story is merged into `M-02-paper-storybook.md`; the code M-50 stays unused)
