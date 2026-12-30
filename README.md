# Motion Studio: a Claude Code skill

**Motion design and animation made with code.** Claude writes a web page whose picture is a pure function of time,
and a fast headless-Chrome + ffmpeg renderer turns it into an MP4 (about 0.05 s a frame). For the scene that carries the
piece, two strong coding models write it head to head, both renders are judged side by side, and the winner builds the
rest. AI stills, clips, narration and music come in only where they help.

## At a glance

- **What it makes:** an MP4 motion-design video (16:9 or 9:16, Hebrew included), rendered from code by headless Chrome and ffmpeg, with optional AI stills, clips, narration and music.
- **Good for:** short promos and reels for a product or workshop; explainers and animated title sequences; data reels from a sheet of numbers; manga or paper-style shorts with narration.
- **Models and tools:** Claude (Opus 5.6 as the coder, Fable 5.2 in the head-to-head), headless Chrome + ffmpeg renderer, a 50-style catalog. Optional: GPT-6.3 Astra through Codex, Gemini Helium as judge, Nano Banana 3 or GPT Image 2.5 stills, Seedance 2.6, Kling 4.5 or Happy Wan clips (fal, Pika or Higgsfield), Eleven v4 or Gemini TTS narration, ElevenLabs music and sound effects, the edit-director skill.
- **What you need:** Claude Code, Node 20+ and ffmpeg. A film made from code alone runs with no key. Optional: Codex CLI (`npm i -g @openai/codex`, then `codex login`); ElevenLabs CLI (`npm i -g @elevenlabs/cli`, then `elevenlabs auth login`) or `ELEVENLABS_API_KEY`; `GEMINI_API_KEY`; `OPENAI_API_KEY`; a video route: genmedia CLI (`irm https://genmedia.sh/install.ps1 | iex` on Windows, `curl https://genmedia.sh/install -fsS | bash` on macOS/Linux) or `FAL_KEY`, `PIKA_API_KEY`, or the Higgsfield CLI (`npm i -g @higgsfield/cli`, then `higgsfield auth login`).
- **Cost:** free for a film made from code alone. With AI: stills about $0.04-0.14 each, a 5 s Kling 4.5 draft at 480p about $0.33; a 9:16 short with AI clips about $1.5-2. Coding models run on your Claude or ChatGPT plan.
- **Time:** a 20-30 s 9:16 short took about 15 minutes; rendering is about 0.05 s a frame.
- **Works with:** edit-director, nano-banano-pro, gpt2-image, ai-voice-audio, gemini-tts, seedance, kling, happy-wan, ai-video-titles.
- **Install:** Members: copy the install prompt from the skill's page at guyaga.club. Or by hand: `git clone https://github.com/guyaga/10d10s-bonus-motion-studio ~/.claude/skills/motion-studio`

## What it makes
Promos, reels, shorts, explainers, title sequences, data reels, talking-head edits and AI-assisted films in 16:9 and
9:16, Hebrew included. 50 catalog styles (M-01…M-51: manga ink, paper storybook, watercolour, Swiss type, blueprint,
cube builds, liquid chrome titles, glass and studio product films, zine overlays and more), six templates, a lab of
tested techniques, −14 LUFS mastering and a final check before delivery.

## What you need
- Claude Code, **Node 20+** and **ffmpeg**. A film made from code alone costs nothing.
- Optional, each one adds a step:
  - **Codex CLI** logged in with a ChatGPT plan: GPT-6.3 Astra joins the head-to-head, no API cost
    (`npm i -g @openai/codex`, then `codex login`).
  - The **edit-director** skill: a director's critique of the two renders.
  - `GEMINI_API_KEY` (free key at https://aistudio.google.com/apikey): Nano Banana 3 storyboard stills, the Gemini
    Helium judge, and free Gemini TTS narration.
  - `OPENAI_API_KEY` with the gpt2-image skill: GPT Image 2.5 stills.
  - **ElevenLabs** (CLI `npm i -g @elevenlabs/cli` and `elevenlabs auth login`, or `ELEVENLABS_API_KEY`): Eleven v4
    narration, music and sound effects. The old name `ELEVEN_API_KEY` still works.
  - A video route for AI clips (Seedance 2.6, Kling 4.5, Happy Wan): fal (genmedia CLI or `FAL_KEY`), Pika
    (`PIKA_API_KEY`) or the Higgsfield CLI. Prices are shown before anything is spent.
- Measured: stills about $0.04-0.14 each; a 5 s Kling 4.5 draft at 480p about $0.33; our 14.5 s Hebrew test (four
  stills, Eleven v4 narration and music, a Gemini judge) cost under $1 in API fees; the coding models ran on the plans.

## Install: paste this into Claude Code
```
Install the motion-studio skill from https://github.com/guyaga/10d10s-bonus-motion-studio into ~/.claude/skills/motion-studio (or git pull there if it exists), then run `npm install` inside ~/.claude/skills/motion-studio/scripts (cd into that folder first; do not use --prefix) to install the renderer, and run node ~/.claude/skills/motion-studio/scripts/doctor.mjs and tell me in plain words what I have and what each missing piece would add. Then test it: use the motion-studio skill to make a 10-second 9:16 manga-ink test with the template's placeholder art and synthesized sound only (no API keys), save to ./motion-test/
```

## First requests to try
- "Make a 15-second 9:16 Hebrew promo for my workshop in style M-17, with a head-to-head on the key scene"
- "Show me the motion style catalog"
- "Make a 25-second 9:16 manga short about my business, with Hebrew narration and big titles"
- "Make a weekly 9:16 reel from this sheet of the five top news items"

## How it works
1. **Brief and style**: one round of questions, then a style from the catalog (or a new one).
2. **Storyboard stills**: 4-6 key frames and a timing sheet. You approve them.
3. **Head-to-head**: two models write the key scene from the same spec; both are rendered.
4. **Judge**: Gemini Helium scores both blind, the edit-director skill critiques them, you see them side by side and pick.
5. **Build the rest** with the winner. AI clips only where code can't draw them, price first.
6. **Finish**: narration, sound effects, music at −14 LUFS, a frame-sheet check, fixes, delivery.

## Which model writes the code
| Model | Role | Runs through | Cost |
|---|---|---|---|
| Claude Opus 5.6 | everyday coder and the director: plans, checks, fixes | this Claude Code session | your Claude plan |
| Claude Fable 5.2 | contender A in the head-to-head | `claude -p` (headless) | your Claude plan |
| GPT-6.3 Astra | contender B, when Codex is installed and logged in | `codex exec` | your ChatGPT plan, no API cost |

Without Codex, Fable writes the key scene alone (or Opus does). In our December 2026 test (a Hebrew Swiss-type scene)
both took about two minutes; Fable's render was cleaner and won. Run `node scripts/duel.mjs <film> --check` to see
which coders are ready. **All model ids live in one file, `references/models.json`** (`coders` block): when a new model
comes out, change one line there. Other models and prices are in the same file; video routes in `references/routes.md`.

## Rules
Original characters only: take inspiration from a style, never copy existing characters, logos or music. A real
person's likeness only with their consent. Every claim on screen needs a source.

**Credits:** fast capture and two-pass loudnorm adapted from [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)
(MIT, lemomo-ai); directing rules adapted from its DIRECTOR.md (CC BY 4.0). Everything else © Guy Aga, MIT licence.

---

Made by Guy Aga for **Sparta by Guyaga**, the Hebrew-first AI club at https://guyaga.club. Members get the step-by-step video for this skill, the courses, hourly AI news and the community.
