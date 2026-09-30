# Brand kit

Every film pulls its look and facts from a brand kit. If the user's project has a `brand.json` (or the `brand-kit` skill has an active profile), use it. Otherwise ask once for: palette (3–5 colours), display and body fonts (Hebrew display: Suez One / Karantina / Secular One; body: Rubik / Heebo / Alef; never Assistant — references/hebrew-type.md), logo/mark, characters (with reference images and consent for real likenesses), voice (TTS voice or a recording), and **the facts the film may claim** with their source.

```json
{
  "name": "Sparta",
  "palette": { "accent": "#B31317", "ink": "#0C0B0B", "paper": "#F1ECE3" },
  "fonts": { "display_he": "Karantina:700", "display_en": "Anton", "body": "Heebo:400,700" },
  "mark": "red chevron ^",
  "voice": { "tts": "gemini-3.8-flash-tts", "voice": "Charon", "language": "he" },
  "characters": ["spartan (owner's likeness, consented)", "oracle (original)", "hero (original)"],
  "url_on_screen": "guyaga.club",
  "claims_file": "sparta-variations/SCRIPTS.md"
}
```

## Facts discipline
- Every spoken or on-screen claim traces to a source line (website, product page, the owner's notes). Keep `SCRIPT.md` with the source next to each line.
- Unsourced figures are said approximately ("more than twenty", "about a thousand"); exact numbers only when sourced.
- Web addresses go on screen only; spoken URLs get garbled by TTS.

## Example: Sparta (Guy Aga's AI club, guyaga.club)
Sourced benefit claims used in the Sparta film (from the club site, scraped 27.9.2026):
- **The Oracle**: AI news every hour, in simple Hebrew, with why it matters to you.
- **Weekly summary**: every Sunday at 10:00, what actually happened this week.
- **Skills**: more than 22 ready skills, each installed in Claude Code with one prompt, and more keep coming.
- **Prompts**: more than 1,299 prompts, with the result next to each one.
- **Connector**: ask Claude or ChatGPT and get the lesson with a link; skills to install, the news and the weekly summary inside the conversation; three steps, no technical knowledge.
- **Community**: share what you built in the feed and get feedback from Guy and the community.
- **Webinars**: live, and every session is recorded.
- **Everything in Hebrew**, straight from Guy's screen, unedited.
- **Price**: launch price 129 ₪ a month, cancel with a click.
- Guy: four years at the AI frontier, now opening the door.

Members making their own videos: copy this file's structure for your own brand, not Sparta's.
