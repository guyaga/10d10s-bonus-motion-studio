# Where the video models run

Clips go through the shared runner `scripts/video.mjs` (the same file the seedance, kling and happy-wan skills ship), on
three routes. `scripts/gen/clip.mjs` calls it for you and then trims, grades and re-encodes the clip for seeking.

```
node scripts/setup.mjs                    # what you have, and the next step in plain words (free)
node scripts/video.mjs models             # models, lengths, what each is good for
node scripts/video.mjs price --model kling-4.5 --duration 5 --resolution 480p --start kf/S03.png       # price on every route
node scripts/video.mjs run   --model kling-4.5 --duration 5 --resolution 480p --start kf/S03.png --prompt "..." --name S03 --out clips --yes
node scripts/video.mjs status --out clips # collect open jobs; never submits again
```
Without `--yes`, `run` prints the price and stops. It picks the cheapest connected route (`--provider fal|pika|higgsfield`
to choose). A `--name` already in `clips/jobs.json` is never submitted twice. Keys can sit in the environment or in a
`.env` next to the scripts (copy `scripts/.env.example`). `scripts/gen_video.mjs` still works for older commands and
for Happy Wan lip-sync to a voice track (`--audio`).

## 1. fal (the default)
- **CLI first:** install genmedia, then connect it once.
  - Windows (PowerShell): `irm https://genmedia.sh/install.ps1 | iex`
  - macOS / Linux: `curl https://genmedia.sh/install -fsS | bash`
  - `genmedia setup` and paste your key from https://fal.ai/dashboard/keys (add credit at https://fal.ai/dashboard/billing).
- **API fallback:** set `FAL_KEY` in your environment. The script then talks to fal's queue directly.
- Pay in dollars. Every model in models.json is on fal.

## 2. Pika API (often the cheapest Seedance)
- No CLI. Sign in at https://dev.pika.art/login, make a key at https://dev.pika.art/keys, add funds at
  https://dev.pika.art/billing, then set `PIKA_API_KEY`.
- Quotes are free; the script asks Pika for a quote before it submits.
- Seedance 2.6 at 720p is about $0.24 a second here against about $0.51 on fal (December 2026).
- Happy Wan reference-to-video on Pika takes `reference_audio_urls` like fal, so lip-sync jobs can run there too
  (not yet tested by us: run one short take first).

## 3. Higgsfield (pays with Higgsfield credits)
- `npm i -g @higgsfield/cli`, then `higgsfield auth login` (opens the browser) and pick a workspace:
  `higgsfield workspace list`, `higgsfield workspace set <id>`.
- The script asks the CLI for the credit cost first (`higgsfield generate cost ...`), then runs
  `higgsfield generate create <model> ... --wait`.
- Models: `seedance_2_6`, `seedance_2_6_flash`, `seedance_2_5`, `happy_wan`, `kling_4_5_preview`.
- Credits are not dollars: compare only with your plan's price per credit.
- Inside Claude Code you can also use the Higgsfield connector instead of the CLI (upload, estimate cost, generate, wait).

## kie.ai
Not used by these skills any more. fal, Pika and Higgsfield cover every model they need.

## Which model
| Job | Model | Why |
|---|---|---|
| A clean plate for titles or a product film | `seedance-2.6` (draft with `seedance-2.6-flash`) | best one-take plates, native sound |
| The plate the catalog samples were made on | `seedance-2.5` | proven, 480p draft mode |
| A person talking to a recording, Hebrew included | `happy-wan` | lip-syncs your track, 2-45 s, cheapest |
| Strong motion from a keyframe, first-to-last frame | `kling-4.5` | camera moves, 480p draft at $0.066 a second |
