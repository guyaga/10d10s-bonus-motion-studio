# The Codex route

Moved into `references/head-to-head.md`: GPT-6.3 Astra (through the Codex CLI, on a ChatGPT plan) is now contender B
in the head-to-head, and builds the rest of the film when it wins.

Quick check that Codex is ready:
```
codex --version          # installed?   (install: npm i -g @openai/codex)
codex login status       # "Logged in ..."?   (if not: codex login)
node scripts/duel.mjs <film> --check
```
The model id lives in `references/models.json` (`coders.astra.id`, with `fallback_id` for logins that refuse it).
Run one task by hand:
```
codex exec -m <id> --skip-git-repo-check -s workspace-write -C <film folder> -o codex_last.txt - < task.txt
```
`-s workspace-write` lets it write only inside the film folder. Claude reads what it wrote, renders stills and checks
them before anything is accepted.
