# Motion Studio: a Claude Code skill

**Motion design and animation made with code.** Claude writes a web page whose picture is a pure function of time,
adds AI keyframes and clips only where code can't draw, narrates (Hebrew included), scores and mixes the sound, and
renders a social-ready MP4 with a fast headless-Chrome + ffmpeg renderer (about 0.05 s a frame).

## What it makes
Promos, reels, shorts, explainers, title sequences, data reels, talking-head edits and AI-assisted films in 16:9 and
9:16. 50 catalog styles (M-01…M-51: manga ink, paper storybook, watercolour, Swiss type, blueprint, cube builds, liquid
chrome titles, glass and studio product films, zine overlays and more), six templates, a lab of tested techniques,
−14 LUFS mastering and a final check before delivery.

## What you need
- Claude Code, **Node 20+** and **ffmpeg**. A film made from code alone costs nothing.
- Optional keys, each one adds a step:
  - `GEMINI_API_KEY`: Gemini TTS narration (free tier), Nano Banana 3 keyframes, Gemini Helium checks.
  - `OPENAI_API_KEY` with the gpt2-image skill: GPT Image 2.5 keyframes.
  - A video route for AI clips (Happy Wan, Kling 4.5, Seedance 2.6): fal is the default (genmedia CLI or `FAL_KEY`),
    or `PIKA_API_KEY`, or the Higgsfield CLI. A 5 s Happy Wan clip at 720p is about $0.50; prices are shown first.
  - `ELEVENLABS_API_KEY`: real sound effects and a scored music bed (the old name `ELEVEN_API_KEY` still works).
  - The Codex CLI, logged in: GPT-6.3 Astra can write scene code while Claude directs and checks it.
- Measured: a 25 s manga short with narration, images and clips is about $1.5–2 and 15–20 minutes.

## Install: paste this into Claude Code
```
Install the motion-studio skill from https://github.com/guyaga/10d10s-bonus-motion-studio into ~/.claude/skills/motion-studio (or git pull there if it exists), then run `npm install` inside ~/.claude/skills/motion-studio/scripts (cd into that folder first; do not use --prefix) to install the renderer, and run node ~/.claude/skills/motion-studio/scripts/gen_video.mjs --doctor to show me which video routes and keys I have. Then test it: use the motion-studio skill to make a 10-second 9:16 manga-ink test with the template's placeholder art and synthesized sound only (no API keys), save to ./motion-test/
```

## First requests to try
- "Make a 25-second 9:16 manga short about my business, with Hebrew narration and big titles"
- "Show me the motion style catalog"
- "Make a weekly 9:16 reel from this sheet of the five top news items"
- "Edit my recording: cut the silences, add captions and cards that land on the word"

The skill asks once for what it can't decide alone, builds, and **sends a frame sheet and a sample for approval before
any long render**. Models and prices live in one file, `references/models.json`; video routes in `references/routes.md`.

## Rules
Original characters only: take inspiration from a style, never copy existing characters, logos or music. A real
person's likeness only with their consent. Every claim on screen needs a source.

**Credits:** fast capture and two-pass loudnorm adapted from [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)
(MIT, lemomo-ai); directing rules adapted from its DIRECTOR.md (CC BY 4.0). Everything else © Guy Aga, MIT licence.
