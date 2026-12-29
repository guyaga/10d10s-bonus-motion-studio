#!/usr/bin/env node
// Head-to-head: two coding models write the same scene from the same spec, then both are rendered side by side.
//   node duel.mjs <film-dir> --task task.md --from 2 --to 6.5 [--style M-17] [--a fable --b astra] [--only a|b] [--timeout 20]
//   node duel.mjs <film-dir> --check          which contenders are ready on this machine (free)
// Contenders are keys of the coders block in references/models.json (default: defaults.duel). Each one works in its own
// copy of the film: <film>/duel/<key>/. Claude models run headless (claude -p, your Claude plan), GPT models through the
// Codex CLI (codex exec, your ChatGPT plan). The film itself is never touched.
// Output in <film>/duel/: <key>/out/scene.mp4 and sheet, side-by-side.mp4 (A left, B right), sheets.jpg, result.json
// (time, tokens, cost per contender). Then judge it: node judge.mjs <film>/duel --task task.md
import fs from "node:fs"; import path from "node:path"; import { spawn, spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { M, coder, coderKeys } from "./models.mjs";
import { findCli } from "./lib/connect.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), SKILL = path.join(HERE, "..");
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 && a[i + 1] !== undefined ? a[i + 1] : d; }, flag = (k) => a.includes("--" + k);
const die = (m) => { console.error(`Stopped: ${m}`); process.exit(1); };

// ---------- which contenders can run here ----------
const CLIS = { claude: () => findCli("claude"), codex: () => findCli("codex") };
function ready(key) {
  const c = coder(key), cli = CLIS[c.cli]?.();
  if (!cli) return { ok: false, why: c.cli === "codex" ? "Codex CLI not found (npm i -g @openai/codex, then codex login)" : "claude CLI not found" };
  if (c.cli === "codex") {
    const s = spawnSync(cli.cmd, [...cli.pre, "login", "status"], { encoding: "utf8", timeout: 30000 });
    if (!/logged in/i.test(`${s.stdout}${s.stderr}`) || /not logged/i.test(`${s.stdout}${s.stderr}`)) return { ok: false, why: "Codex is installed but not logged in (run: codex login)" };
  }
  return { ok: true, cli };
}
function pickPair() {
  const want = [opt("a"), opt("b")].filter(Boolean);
  const pair = want.length ? want : M.defaults.duel;
  const st = Object.fromEntries(pair.map((k) => [k, ready(k)]));
  const ok = pair.filter((k) => st[k].ok);
  if (ok.length === pair.length) return { pair, st };
  // Without Codex: one Claude contender (defaults.duel_without_codex), or the everyday coder.
  const solo = (M.defaults.duel_without_codex || [M.defaults.coder]).filter((k) => ready(k).ok);
  for (const k of pair) if (!st[k].ok) console.log(`- ${coder(k).label}: ${st[k].why}`);
  if (!solo.length) die("no coding model is ready (install Claude Code or the Codex CLI)");
  console.log(`Running a single build with ${coder(solo[0]).label} instead.`);
  return { pair: solo.slice(0, 1), st };
}

if (flag("check")) {
  for (const k of coderKeys()) { const r = ready(k), c = coder(k); console.log(`${r.ok ? "OK  " : "--  "}${c.label.padEnd(18)} ${c.id.padEnd(18)} ${r.ok ? `via ${c.cli}` : r.why}`); }
  console.log(`\nDefault head-to-head: ${M.defaults.duel.map((k) => coder(k).label).join(" vs ")}. Model ids live in references/models.json (coders).`);
  process.exit(0);
}

const film = path.resolve(a[0] || die("give the film folder"));
if (!fs.existsSync(path.join(film, "index.html"))) die(`${film} has no index.html`);
const taskFile = opt("task") || die("give --task task.md (what to build, which file to write, the exact timings)");
const task = fs.readFileSync(path.resolve(taskFile), "utf8");
const from = +opt("from", 0), to = opt("to") ? +opt("to") : null;
const minutes = +opt("timeout", 20);
const duelDir = path.join(film, "duel"); fs.mkdirSync(duelDir, { recursive: true });

const styleId = opt("style");
const styleFile = styleId ? fs.readdirSync(path.join(SKILL, "references", "styles")).find((f) => f.startsWith(styleId + "-")) : null;
if (styleId && !styleFile) die(`no style spec for ${styleId} in references/styles`);

const HEADER = `You are writing motion-design code for one scene of a film that is rendered frame by frame in headless Chrome.
Work only inside this folder. Write only the files the task names. Do not render, do not install packages, do not edit other files.
The page contract (if it breaks, the render breaks):
- The picture is a pure function of time t. No Date.now, performance.now, requestAnimationFrame loops, CSS animations or transitions, setTimeout, and no state carried from one frame to the next.
- Randomness only from a seeded generator (SM.rng(seed)); step it by time if something should boil.
- Every font face you draw is listed in SM.film({ fonts }) so it loads before READY. Hebrew reads right to left; numbers, dates and prices stay fixed left-to-right runs.
- lib/motion.js (global SM) has easing, springs, noise, text and layout helpers. Read it before writing your own.${styleFile ? "\n- STYLE.md is the style spec. Follow its Look, Motion and Numbers exactly." : ""}
- CONTRACT.md has the full page contract.
When you finish, reply with one short paragraph: what you built and the one thing you are least sure about.
--- TASK ---
`;

function prepare(key) {
  const dir = path.join(duelDir, key);
  fs.rmSync(dir, { recursive: true, force: true });
  const skip = new Set(["out", "duel", "node_modules", ".git"]);
  fs.mkdirSync(dir, { recursive: true });
  for (const e of fs.readdirSync(film)) if (!skip.has(e)) fs.cpSync(path.join(film, e), path.join(dir, e), { recursive: true });
  if (styleFile) fs.copyFileSync(path.join(SKILL, "references", "styles", styleFile), path.join(dir, "STYLE.md"));
  fs.copyFileSync(path.join(SKILL, "references", "contract.md"), path.join(dir, "CONTRACT.md"));
  fs.writeFileSync(path.join(dir, "PROMPT.txt"), HEADER + task);
  return dir;
}

function run(key, cli, dir, id) {
  const c = coder(key), prompt = HEADER + task, t0 = Date.now();
  const args = c.cli === "claude"
    ? ["-p", "--model", id, "--permission-mode", "acceptEdits", "--allowedTools", "Read,Edit,Write,Glob,Grep", "--output-format", "json"]
    : ["exec", "-m", id, "--skip-git-repo-check", "-s", "workspace-write", "-C", dir, "-o", path.join(dir, "codex_last.txt"), "--json", "-"];
  return new Promise((resolve) => {
    const p = spawn(cli.cmd, [...cli.pre, ...args], { cwd: dir, env: process.env });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d));
    const timer = setTimeout(() => { p.kill(); err += `\n(stopped after ${minutes} min)`; }, minutes * 60000);
    p.on("close", (code) => {
      clearTimeout(timer);
      fs.writeFileSync(path.join(dir, `${c.cli}.log`), out + "\n--- stderr ---\n" + err);
      const r = { key, label: c.label, id, cli: c.cli, code, seconds: Math.round((Date.now() - t0) / 1000), cost: c.cost };
      if (c.cli === "claude") {
        try { const j = JSON.parse(out.trim().split("\n").pop()); Object.assign(r, { ok: !j.is_error, api_equivalent_usd: j.total_cost_usd, turns: j.num_turns, tokens: j.usage ? (j.usage.input_tokens || 0) + (j.usage.output_tokens || 0) + (j.usage.cache_read_input_tokens || 0) + (j.usage.cache_creation_input_tokens || 0) : null, summary: String(j.result || "").slice(0, 600) }); }
        catch { r.ok = false; r.summary = (err || out).slice(-400); }
      } else {
        let tok = 0; for (const l of out.split("\n")) { try { const e = JSON.parse(l); const u = e.usage || e.msg?.usage || e.info?.total_token_usage; if (u) tok = Math.max(tok, (u.input_tokens || 0) + (u.output_tokens || 0) + (u.cached_input_tokens || 0) + (u.total_tokens && !u.input_tokens ? u.total_tokens : 0)); } catch {} }
        const last = fs.existsSync(path.join(dir, "codex_last.txt")) ? fs.readFileSync(path.join(dir, "codex_last.txt"), "utf8") : "";
        r.ok = code === 0; r.tokens = tok || null; r.summary = last.slice(0, 600) || err.slice(-400);
        // Only a failed run counts as a refused model; tool output can contain the same words.
        const fails = out.split("\n").filter((l) => /"type":"(error|turn\.failed)"/.test(l) && !/"severity":"warning"/.test(l)).join("\n");
        r.refused = code !== 0 && /not supported|unknown model|does not exist|model_not_found|invalid model/i.test(fails + err);
      }
      resolve(r);
    });
    p.stdin.end(prompt);
  });
}

function renderScene(dir) {
  const page = path.join(dir, "index.html"), outMp4 = path.join(dir, "out", "scene.mp4");
  const range = [...(opt("from") ? ["--from", String(from)] : []), ...(to != null ? ["--to", String(to)] : [])];
  const r = spawnSync(process.execPath, [path.join(HERE, "render.mjs"), page, ...range, "--out", outMp4, "--workers", "2"], { encoding: "utf8", maxBuffer: 1 << 26 });
  const log = (r.stdout || "") + (r.stderr || ""); fs.writeFileSync(path.join(dir, "render.log"), log);
  const end = to ?? from + 4, n = 6, times = Array.from({ length: n }, (_, i) => +(from + ((end - from) * (i + 0.5)) / n).toFixed(2));
  spawnSync(process.execPath, [path.join(HERE, "render.mjs"), page, "--stills", times.join(",")], { encoding: "utf8", maxBuffer: 1 << 26 });
  const errors = (log.match(/(error|exception|FONT NOT LOADED)[^\n]*/gi) || []).slice(0, 5);
  return { ok: r.status === 0 && fs.existsSync(outMp4), mp4: outMp4, sheet: path.join(dir, "out", "sheet-stills.jpg"), errors };
}

function fontFile() {
  for (const f of ["C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Helvetica.ttc", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]) if (fs.existsSync(f)) return f.replace(":", "\\:");
  return null;
}
function sideBySide(rs) {
  const ok = rs.filter((r) => r.render?.ok); if (ok.length < 2) return null;
  const out = path.join(duelDir, "side-by-side.mp4"), ff = fontFile();
  const label = (i, t) => (ff ? `,drawtext=fontfile='${ff}':text='${t}':x=24:y=24:fontsize=40:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=12` : "");
  const fc = `[0:v]scale=-2:960${label(0, "A  " + ok[0].label)}[l];[1:v]scale=-2:960${label(1, "B  " + ok[1].label)}[r];[l][r]hstack=inputs=2,format=yuv420p[v]`;
  let r = spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-i", ok[0].render.mp4, "-i", ok[1].render.mp4, "-filter_complex", fc, "-map", "[v]", "-c:v", "libx264", "-crf", "20", out], { encoding: "utf8" });
  if (r.status !== 0 && ff) r = spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-i", ok[0].render.mp4, "-i", ok[1].render.mp4, "-filter_complex", "[0:v]scale=-2:960[l];[1:v]scale=-2:960[r];[l][r]hstack=inputs=2,format=yuv420p[v]", "-map", "[v]", "-c:v", "libx264", "-crf", "20", out], { encoding: "utf8" });
  const sheets = path.join(duelDir, "sheets.jpg");
  if (ok.every((x) => fs.existsSync(x.render.sheet))) spawnSync("ffmpeg", ["-loglevel", "error", "-y", "-i", ok[0].render.sheet, "-i", ok[1].render.sheet, "-filter_complex", "[0:v]scale=1600:-2[a];[1:v]scale=1600:-2[b];[a][b]vstack", sheets]);
  return r.status === 0 ? out : null;
}

const { pair } = pickPair();
const only = opt("only");
const keys = only ? [pair[only === "b" ? 1 : 0]] : pair;
console.log(`Head-to-head on ${path.basename(film)}: ${keys.map((k) => `${coder(k).label} (${coder(k).id})`).join(" vs ")}. Each works in duel/<key>/ ...`);
const jobs = keys.map((k) => { const dir = prepare(k), c = coder(k), cli = CLIS[c.cli](); return { k, dir, cli, c }; });
let results = await Promise.all(jobs.map(({ k, dir, cli, c }) => run(k, cli, dir, c.id)));
// A ChatGPT login that refuses the newest id gets one retry on the fallback id.
results = await Promise.all(results.map(async (r, i) => (r.refused && jobs[i].c.fallback_id ? { ...(await run(r.key, jobs[i].cli, jobs[i].dir, jobs[i].c.fallback_id)), note: `retried with ${jobs[i].c.fallback_id}` } : r)));
for (const [i, r] of results.entries()) {
  console.log(`${r.ok ? "done " : "FAIL "} ${r.label.padEnd(18)} ${String(r.seconds).padStart(4)} s  ${r.tokens ? `${r.tokens} tokens` : ""}${r.api_equivalent_usd != null ? `  (API-equivalent $${r.api_equivalent_usd.toFixed(2)}; billed to your plan)` : ""}`);
  r.render = r.ok ? renderScene(jobs[i].dir) : null;
  if (r.render) console.log(`      render ${r.render.ok ? "ok" : "FAILED"} -> ${path.relative(film, r.render.mp4)}${r.render.errors.length ? "  " + r.render.errors.join(" | ") : ""}`);
}
if (only && fs.existsSync(path.join(duelDir, "result.json"))) { // re-ran one contender: keep the other one's result
  const prev = JSON.parse(fs.readFileSync(path.join(duelDir, "result.json"), "utf8")).contenders || [];
  results = pair.map((k) => results.find((r) => r.key === k) || prev.find((r) => r.key === k)).filter(Boolean);
}
const sbs = sideBySide(results);
fs.writeFileSync(path.join(duelDir, "result.json"), JSON.stringify({ film, task: path.resolve(taskFile), style: styleId || null, from, to, at: new Date().toISOString(), contenders: results, side_by_side: sbs }, null, 2));
console.log(`\n${sbs ? `Side by side: ${sbs}\n` : ""}Saved ${path.join(duelDir, "result.json")}. Next: node ${path.relative(process.cwd(), path.join(HERE, "judge.mjs"))} "${duelDir}" --task "${taskFile}"`);
