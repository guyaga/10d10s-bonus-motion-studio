#!/usr/bin/env node
// What motion-studio can use on this machine, and the next step in plain words. Free: makes no paid calls.
//   node doctor.mjs
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { detect, findCli, runCli, loadEnv } from "./lib/connect.mjs";
import { M, coder } from "./models.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url)), WIN = process.platform === "win32";
loadEnv();
const ok = (b) => (b ? "OK  " : "--  "), next = [];
const line = (b, txt, fix) => { console.log(ok(b) + txt); if (!b && fix) next.push(fix); };

console.log("Basics");
const major = +process.versions.node.split(".")[0];
line(major >= 20, `Node ${process.versions.node}`, "Install Node 20 or newer from https://nodejs.org");
line(spawnSync("ffmpeg", ["-version"]).status === 0, "ffmpeg", `Install ffmpeg (${WIN ? "winget install Gyan.FFmpeg" : "brew install ffmpeg / apt install ffmpeg"}), then open a new terminal`);
line(fs.existsSync(path.join(HERE, "node_modules", "puppeteer")), "renderer (puppeteer in scripts/node_modules)", `Install the renderer: cd "${HERE}" && npm install`);

console.log("\nCoding models (the head-to-head)");
const claude = findCli("claude");
line(!!claude, `Claude Code CLI: ${coder("fable").label} and ${coder("opus").label} run with claude -p on your Claude plan`, "Install Claude Code: https://claude.com/claude-code");
const codex = findCli("codex");
let codexIn = false;
if (codex) { const s = runCli(codex, ["login", "status"], { timeout: 30000 }); codexIn = /logged in/i.test(s.out + s.err) && !/not logged/i.test(s.out + s.err); }
line(codex && codexIn, `Codex CLI: ${coder("astra").label} on your ChatGPT plan${codex && !codexIn ? " (installed, not logged in)" : ""}`,
  codex ? "Optional: log in to Codex once: codex login  (a browser opens; a ChatGPT plan is enough)" : "Optional, for the head-to-head: npm i -g @openai/codex, then codex login (a ChatGPT plan is enough, no API cost)");
const ed = fs.existsSync(path.join(os.homedir(), ".claude", "skills", "edit-director", "SKILL.md"));
line(ed, "edit-director skill (critique of the two renders)", "Optional: install the edit-director skill from https://github.com/guyaga/edit-director into ~/.claude/skills/edit-director");
console.log(`     Head-to-head: ${codex && codexIn ? `${coder("fable").label} vs ${coder("astra").label}` : `${coder("fable").label} alone (no Codex)`}. Ids live in references/models.json (coders).`);

console.log("\nKeys (each one is optional and adds a step)");
line(!!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY), "GEMINI_API_KEY: Nano Banana 3 storyboard stills, Gemini TTS, Gemini Helium judge", "Optional: a free Gemini key at https://aistudio.google.com/apikey, saved as GEMINI_API_KEY (stills, judge, free narration)");
line(!!process.env.OPENAI_API_KEY, "OPENAI_API_KEY: GPT Image 2.5 stills (with the gpt2-image skill)", null);
const el = process.env.ELEVENLABS_API_KEY || process.env.ELEVEN_API_KEY;
const elCli = findCli("elevenlabs");
line(!!el, `ELEVENLABS_API_KEY: Eleven v4 narration, music, sound effects${!process.env.ELEVENLABS_API_KEY && process.env.ELEVEN_API_KEY ? " (old name ELEVEN_API_KEY found; it works)" : ""}${elCli ? ", CLI found" : ""}`,
  "Optional: ElevenLabs for narration and music. CLI: npm i -g @elevenlabs/cli, then elevenlabs auth login; or a key from https://elevenlabs.io/app/settings/api-keys saved as ELEVENLABS_API_KEY. Without it: Gemini TTS + the built-in synth.");

console.log("\nVideo clips (only where code can't draw)");
const c = await detect();
for (const [k, label] of [["fal", "fal (genmedia CLI or FAL_KEY)"], ["pika", "Pika (PIKA_API_KEY, no CLI)"], ["higgsfield", "Higgsfield (CLI, plan credits)"]]) console.log(ok(c[k].connected) + label);
if (!c.fal.connected && !c.pika.connected && !c.higgsfield.connected) next.push(`Optional, for AI clips: run node "${path.join(HERE, "setup.mjs")}" for the exact steps (fal: ${WIN ? "irm https://genmedia.sh/install.ps1 | iex" : "curl https://genmedia.sh/install -fsS | bash"} then genmedia setup)`);

console.log(`\n${next.length ? "Next steps:\n- " + next.join("\n- ") : "Everything is set up."}`);
console.log("\nA film made from code alone needs none of the keys: code visuals and synthesized sound cost nothing.");
