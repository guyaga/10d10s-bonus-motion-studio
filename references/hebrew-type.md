# Hebrew type & right-to-left layout

The default for every piece with Hebrew in it (Guy's current rule). Use another Hebrew face only when the user explicitly asks for one.

## The rule
- **Display / headlines:** **Suez One**, **Karantina** or **Secular One**, one per piece.
- **Supporting text** (subtitles, labels, details, captions, UI, body): **Rubik**, **Heebo** or **Alef**.
- **Never Assistant**, not even for small labels (Guy finds it too basic). Older notes, samples and lab records that say "Assistant" are superseded: use Heebo or Rubik at the same weight.
- Numbers, prices, times and dates are **fixed LTR runs** set in a face whose digits read well: Rubik, Heebo or Secular One (see "Digits and ₪" below).

## Display faces: which one when
| Face | Weights | Character | Use it for | Don't |
|---|---|---|---|---|
| **Suez One** | 400 | A heavy, crafted serif with ink traps. Reads premium, classic, handmade | Luxury, heritage, crafts, food, paper/print/paint styles, invitations, silent-film cards, art deco | Don't set digits or ₪ in it at display size: its digits are old-style (the 3 and 9 descend), and its ₪ reads like "שח". Put number runs in Heebo/Rubik |
| **Karantina** | 300, 400, **700** | Condensed, loud and punchy. Manga, comic, pop poster | Manga slams, comic shouts, burst balloons, pop/riso posters, cut-paper title cards, huge scroll-site type | **Big sizes only (≥ 100 px at 1080p).** Below that the condensed strokes clog and read poorly on a phone. Its "3" reads like "ʒ": never set digits in it |
| **Secular One** | 400 | A clean, rounded geometric sans. Tech, data, UI | Keynotes, dashboards, data reels, charts, screencasts, infographics, blueprints, terminals, speech-balloon text, counters | It is a single weight, so get hierarchy from size and colour, not from bold. Its digits are lining and read well, so it can carry number runs |

Pick by the style's mood, not by habit: premium/classic/crafted → Suez One · punchy manga/comic/pop → Karantina · tech/data/UI → Secular One. Each style spec names its pairing.

## Supporting faces
| Face | Weights | Character | Use it for |
|---|---|---|---|
| **Heebo** | 100–900 | Neutral grotesk, precise | The default for labels, captions, UI text, readouts, subtitles (`subs.mjs` uses Heebo), prices, timers |
| **Rubik** | 300–900 | Rounded, friendly | Kids and warm pieces, rounded looks, hand-drawn/marker labels (same-colour outline stroke), price runs |
| **Alef** | 400, 700 | Classic, slightly bookish | Elegant and editorial details under Suez One: subtitles, venues, intertitle body text. Not for prices (see ₪ below) |

## Proven pairings by mood (display + supporting)
| Mood | Pairing | Styles |
|---|---|---|
| Manga / impact slams / comic | **Karantina 700** + **Heebo 700–800** (balloon text in **Secular One**) | M-01, M-16, M-22, the Sparta films |
| Pop poster / riso / cut-paper titles | **Karantina 700** + **Rubik 500** | M-18, M-21, M-12 |
| Premium / luxury / heritage | **Suez One** + **Heebo 300** wide-tracked, or **Suez One** + **Alef 400** | M-19, M-40, M-04, M-07, M-37 |
| Crafted / paper / paint / warm | **Suez One** + **Rubik 400–500** | M-02, M-05, M-06, M-10, M-13, M-23 |
| Tech / keynote / product UI | **Secular One** + **Heebo 300** (readouts in Heebo 300 or 700) | M-31, M-32, M-38, M-20 |
| Data / charts / infographics / Swiss grid | **Secular One** + **Heebo 400** (ticks in Heebo 500) | M-17, M-25, M-28, M-29, M-30 |
| Hand-drawn look (marker, whiteboard) | **Secular One** with a same-colour outline stroke (≈3–4 % of the size) + **Rubik 400** | M-08 |

Rules of thumb:
- Use two families: one display face and one supporting face. A comic with speech balloons may add Secular One for the balloon text as a third.
- Contrast size and weight. The display faces are single-weight (Karantina aside), so the supporting face carries the weight range.
- Latin lines may keep a style-appropriate face (Anton, Inter, Cinzel, VT323). Hebrew never falls back to it, and a Latin-only face never carries Hebrew or ₪.

Load exactly what you use: `family=Suez+One&family=Heebo:wght@300;700`, `family=Karantina:wght@700&family=Heebo:wght@700;800`, `family=Secular+One&family=Heebo:wght@400`. Declare them in `SM.film({ fonts: [{ font: "400 120px 'Suez One'", he: true }, "300 40px Heebo"] })` so the glyph check proves they loaded before frame 0. Text drawn in canvas or three.js needs its weights loaded before the first frame. Quote multi-word family names in canvas fonts (`"400 96px 'Secular One'"`).

## Digits and ₪ (legibility at display sizes)
Check every number on the contact sheet at final size. What we hit:
- **Karantina:** the "3" reads like "ʒ". Never set digits in it.
- **Suez One:** old-style digits (3, 4, 5, 7, 9 descend below the baseline), and its ₪ reads like "שח" at display size.
- **Alef:** the ₪ reads like the letter ש with a bar at 64 px and up. If the piece uses Alef, set the ₪ (and ideally the whole price) in Heebo or Rubik.
- **Rubik 900:** its ₪ is very wide. Measure the run before placing the next element.
- **Secular One, Heebo, Rubik:** lining digits and a clear ₪. These are the faces for number runs.

So: **if the display face's digits read badly, set the number run in Rubik, Heebo or Secular One** at a matching visual size (cap height, not point size), even inside a headline. `SM.runsRTL` lets each run carry its own font.

Countdowns and tickers: the faces have proportional digits and canvas can't switch on tabular figures, so draw each digit centred in a fixed-width cell (about 0.62 em) or the timer jitters as it counts.

## Prices, numbers, times and dates in an RTL line
- **The number is one atomic LTR run.** Never let canvas bidi order a line that mixes Hebrew and digits: draw the runs yourself with `SM.runsRTL` (in `motion.js`). A hyphen or dot between Hebrew and a number lands on the wrong side ("מ-15.10"), and "39 ₪" in an RTL context renders as "₪ 39".
- **Price convention (Israeli):** digits, a thin space, then the ₪ to their right, so it reads "129 ₪" on screen. Use `SM.price("129")` inside `SM.runsRTL`; it sets the ₪ at about 0.75× size in the run's (or a given) supporting face. For a shop-site feel `₪129` is also common: `SM.price("129", { before: true })`. Pick one convention per piece.
- **Reading order is placement order.** Runs are listed in reading order and placed right→left: `["מחיר השקה", SM.price("690")]` puts the label on the right and the price to its left. "4 שעות" is `[{t:"4"}, {t:"שעות"}]`.
- **Times and ranges** stay LTR inside the run: `{t:"09:00–17:00"}`. **Dates:** "21.10" as its own run, or write the month in words ("21 באוקטובר") when it sits between Hebrew words.
- **Don't start a line with a digit** if you can avoid it: "שלוש לחיצות" rather than "3 לחיצות".
- **Separators** ("רביעי · 21.10 · 20:00"): use a `{sep:"·"}` run so the dots never drift.
- **Measure, then place.** A knocked-out "39 ₪" at 138 px was much wider than guessed and overlapped the offer text. `SM.runsRTL(..., { measure: true })` returns the width: place the divider, button or badge from it, and shrink the type before growing the slab.
- **Pills and buttons:** `SM.badge` measures the text and sizes the pill with generous padding (≈0.9 em sideways, ≈0.5 em vertically). Never size a pill by guessing the text width.
- **DOM text:** wrap numbers in `<span dir="ltr">129 ₪</span>` inside a `dir="rtl"` block.

## Right-to-left layout checklist
- Text blocks are anchored and aligned to the **right**; the hierarchy starts at the **top right**.
- Anything that reads in order runs **right → left**: steps and pins (step 1 on the right), lists, timelines, flow arrows, counters, callouts 01-02-03, credit tiles, chart time axes (0 on the right).
- Reveals run right → left: masks open from the right edge, write-ons start at the right, typing adds letters to the left of the caret.
- The call to action sits where the eye ends: the lower left of the reading path, or bottom centre.
- A mixed line starts with Hebrew, never Latin; a line never starts with a neutral character (dots, dashes, a number followed by Latin), because bidi moves it to the wrong end. Write "רגע..." not "...רגע", and keep "?" at the end of the Hebrew sentence.
- Leader lines and callout arms must not cross the reading path.
- In bilingual layouts Hebrew leads: bigger, first in the hierarchy, on the right; English sits secondary (Swiss grids: Latin flush-left on column 1, Hebrew flush-right on the last column, matched ink heights).
- Period cards that are traditionally centred (silent-film intertitles) may stay centred for one-line story cards; offer and detail cards anchor right.
- In 9:16 the Instagram safe zone still applies (references/directing.md).

## Writing RTL motion in code
- **Mask reveal:** animate a clip rect from the right edge leftwards (`clip x = right − w·p`), easing position and width together.
- **Text reveal along a line:** `SM.revealRTL(ctx, text, x, y, p, opts)` defaults to right→left. Pass `x` as the right edge. For a line with numbers, use `SM.runsRTL(ctx, runs, x, y, { reveal: p })`.
- **Write-on strokes:** order the strokes right to left and start each Hebrew label's stroke at its right side (`SM.writeOn` follows the path direction you give it).
- **Typing:** set `direction = "rtl"` on the canvas or element, build the string by adding characters to the logical end, and draw the caret on the left of the typed text. In monospace grids, give Hebrew its own right-aligned row in Heebo (no Google monospace except Cousine has Hebrew).
- **Canvas text:** `ctx.direction = "rtl"; ctx.textAlign = "right";` for every Hebrew fillText. Reset `ctx.letterSpacing` and shadows between reveals on a reused canvas (they persist). Check the frame: bidi bugs are invisible in code and obvious on the contact sheet.
- **Cut or split type:** never snip or split Hebrew glyphs (a snipped ת reads as ח). Cut Hebrew as whole-word strips; re-cut only Latin letters or the paper tile behind the type.
