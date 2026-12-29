# The head-to-head: two models write the key scene, the better one builds the film

The strongest coding models now write noticeably better motion code than a year ago, and they differ scene by scene.
So for the scene that carries the piece, two of them write it from the same spec, both are rendered, judged and shown
side by side, and the winner builds the rest.

## Which models (one settings block)
All coder ids live in `references/models.json` under `coders`; the defaults are in `defaults.coder`, `defaults.duel` and
`defaults.duel_without_codex`. A new model id is a one-line change there. Never write a model id into a task or a doc.

| Key | Default model | Runs through | Cost |
|---|---|---|---|
| `fable` | Claude Fable 5.2 (`claude-fable-5-2`) | `claude -p --model <id>` | your Claude plan |
| `astra` | GPT-6.3 Astra (`gpt-6.3-astra`) | `codex exec -m <id>` | your ChatGPT plan, no API cost |
| `opus` | Claude Opus 5.6 (`claude-opus-5-6`) | this session (the director) | your Claude plan |

- Default pair: Fable vs Astra when Codex is installed and logged in; otherwise Fable alone (or Opus).
- `node scripts/duel.mjs <film> --check` shows which coders are ready.
- If a ChatGPT login refuses the newest Codex id, the run retries once on `astra.fallback_id` and says so.
- Headless Claude runs load your global CLAUDE.md, skills list and tools, so even a small task starts with a large context
  (our test: ~0.75 API-equivalent dollars for a one-word reply). On a plan this only uses your allowance; with an API key it is billed.

## When to run it
- The key scene: the one with the signature move, or the hardest motion. One scene, 3-6 s.
- A short piece (under ~8 s) can go whole.
- Skip it for a fix or a small change: the everyday coder (Opus) does those.

## How
1. **The director builds the skeleton first** (index.html with `CONFIG`, the grid, shared helpers and one file per scene,
   e.g. `scenes/S2.js` registering `SCENES.S2 = { draw(ctx, t, lt, K) }`). Contenders then write only the scene file, so
   the two builds are comparable and the winner drops straight in.
2. **Write the task** (`task-S2.md`): the file to write, the exact timings, the copy, sizes, colours, what the motion
   must do and what not to touch. Point at the approved storyboard still. Same task for both, word for word.
3. **Run:**
   ```
   node scripts/duel.mjs my-film --task my-film/task-S2.md --style M-17 --from 2.2 --to 6.6
   ```
   Each coder gets its own copy (`my-film/duel/<key>/`, with `STYLE.md` and `CONTRACT.md` added) and the same prompt
   (`PROMPT.txt`). Both run at the same time; each is rendered for the scene's time range with a still sheet.
   Output: `duel/side-by-side.mp4` (A left, B right), `duel/sheets.jpg`, `duel/result.json` (seconds, tokens, cost).
   `--only b` re-runs one contender and keeps the other's result.
4. **Judge:**
   ```
   node scripts/judge.mjs my-film/duel --task my-film/task-S2.md
   ```
   Gemini Helium watches both renders blind (A / B) against the task and the style spec and scores spec, motion, type
   (including Hebrew RTL), composition and polish, then picks a winner or a merge. Writes `verdict.md`.
5. **Your own look + the critique.** Pull a strip of frames at each beat from both renders and look at them. Then run the
   `edit-director` skill in critique mode on both, graded against the task: a numbered fix list per beat, and which one to
   build on. AI vision QA was wrong on about half of its small claims in our tests: check every fault on the frames.
6. **Show the user** `side-by-side.mp4`, `sheets.jpg`, the verdict table and your critique, with time and cost per
   model. They pick A, B or a merge (take a named part from each). Wait for the pick.
7. **Build the rest with the winner:** copy the winning scene file into the film, then send the winner one task for the
   remaining scenes (and the fixes from the critique), using the same command line `duel.mjs` used (`PROMPT.txt` header +
   the task). If the winner is Astra, use `codex exec -m <astra id> -s workspace-write -C my-film - < task.txt`.
   Opus (you) reviews every file it writes, renders stills and fixes small things directly.

## What the test showed (December 2026, 14.5 s Hebrew M-17 piece, key scene 4.4 s)
- Fable 5.2: 127 s for the key scene; clean on the first pass (rules drew right to left on the beat, the red band knocked
  the type out).
- Astra 6.3: 135 s, same layout, but orphan rules drawn before their row and a one-frame red sliver at the band exit.
- Gemini Helium scored 44 vs 37 for Fable; the edit-director critique agreed. Both set the phrase smaller than asked:
  always check sizes against the task on a full-size still.
- Fable then wrote the other three scenes plus the critique fix in 279 s. Its two-line fallback for a long phrase drew both
  lines on top of each other; the director caught it on the still sheet and fixed it in one line. Never skip the sheet.
- Claude runs report an API-equivalent cost (about $2.70 for the scene, $3.70 for the rest) that is billed to the plan,
  not paid; Codex on a ChatGPT plan costs nothing extra.
- A bug fixed during the test: the words "does not exist" inside Codex's tool output were read as a refused model and
  triggered the fallback id. Read `result.json` for the id that actually ran.
