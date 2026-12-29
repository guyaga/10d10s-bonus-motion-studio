#!/usr/bin/env node
// Keyframes with GPT Image 2.5 Sunburst or Nano Banana 3: one image per shot, shared style, reference images for identity.
//   node keyframes.mjs prompts.json [S01 S03 ...] [--out kf/raw] [--size 2K] [--takes 1] [--lock kf] [--engine gpt|nano]
// gpt (default): needs OPENAI_API_KEY and the gpt2-image skill. nano: needs GEMINI_API_KEY; also used when there is no OpenAI key.
// The number of images is logged to <out>/cost.log, with the cost for gpt.
// prompts.json:
//   {
//     "_style": "Black-and-white manga ink illustration ... no text, single panel, no panel borders",   // prepended to every shot
//     "_refs":  ["refs/spartan.png"],     // global reference images (character sheets) sent with every shot
//     "_ar":    "9:16",                    // default aspect: 16:9 | 9:16 | 1:1 | 4:5 | 3:4 ...
//     "S01": { "prompt": "...", "refs": ["kf/raw/S00.png"], "ar": "9:16" }
//   }
// Prompt pattern that worked across the film and four shorts: say WHERE the empty space for type is ("top third empty flat
// crimson for a headline"), what must NOT be in the scene yet (continuity), and lock brand marks ("the chevron points UP like ^").
// --lock <dir> runs palette-lock.mjs on the results into <dir> (recommended; models drift off-palette).
import { model } from "../models.mjs";
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync, execFile } from "node:child_process"; import { promisify } from "node:util"; import { fileURLToPath } from "node:url";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const pfile = a[0]; if (!pfile) { console.error("usage: node keyframes.mjs prompts.json [ids...] [--out kf/raw] [--lock kf]"); process.exit(1); }
const GPT = path.join(os.homedir(), ".claude", "skills", "gpt2-image", "generate.mjs");
const engine = opt("engine", process.env.OPENAI_API_KEY && fs.existsSync(GPT) ? "gpt" : "nano");
if (engine === "gpt" ? !(process.env.OPENAI_API_KEY && fs.existsSync(GPT)) : !process.env.GEMINI_API_KEY) { console.error(engine === "gpt" ? "the gpt engine needs OPENAI_API_KEY and the gpt2-image skill (or use --engine nano)" : "set GEMINI_API_KEY"); process.exit(1); }
const vals = new Set(["--out", "--size", "--takes", "--lock", "--engine"].flatMap((k) => { const i = a.indexOf(k); return i >= 0 ? [a[i + 1]] : []; }));
const want = a.slice(1).filter((x) => !x.startsWith("--") && !vals.has(x));
const base = path.dirname(path.resolve(pfile)), P = JSON.parse(fs.readFileSync(pfile, "utf8"));
const out = path.resolve(base, opt("out", "kf/raw")), SIZE = opt("size", "2K"), TAKES = +opt("takes", 1); fs.mkdirSync(out, { recursive: true });
const rel = (p) => (path.isAbsolute(p) ? p : path.join(base, p));
const b64 = (p) => ({ inlineData: { mimeType: /\.jpe?g$/i.test(p) ? "image/jpeg" : "image/png", data: fs.readFileSync(rel(p)).toString("base64") } });
const ai = engine === "nano" ? new (await import("@google/genai")).GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;
const gptSize = (ar) => { // about 2K (or 1K/4K) on the long side, both sides a multiple of 16
  const [w, h] = ar.split(":").map(Number), long = { "1K": 1280, "2K": 2048, "4K": 3840 }[SIZE] || 2048, k = long / Math.max(w, h), r = (n) => Math.round((n * k) / 16) * 16;
  return `${r(w)}x${r(h)}`;
};
let spent = 0;
const ids = want.length ? want : Object.keys(P).filter((k) => !k.startsWith("_"));
let made = 0;
async function one(id, take) {
  const e = P[id]; if (!e) return console.error(id, "not in prompts file");
  const refs = [...(P._refs || []), ...(e.refs || [])];
  const parts = [...refs.map(b64), { text: `${P._style || ""}\n${e.prompt}` }];
  const o = path.join(out, TAKES > 1 ? `${id}_t${take}.png` : `${id}.png`);
  if (engine === "gpt") {
    const args = [GPT, "--prompt", `${P._style || ""}\n${e.prompt}`, "--size", gptSize(e.ar || P._ar || "16:9"), "--quality", "high", "--output", o, ...refs.flatMap((r) => ["--ref", rel(r)])];
    try { const { stdout } = await promisify(execFile)(process.execPath, args, { maxBuffer: 1e8 }); spent += +(stdout.match(/cost: ~\$([\d.]+)/)?.[1] || 0); made++; console.log("saved", o); }
    catch (err) { console.log(id, "error", String(err.stderr || err.message).slice(-300)); }
    return;
  }
  for (let tr = 0; tr < 3; tr++) {
    try {
      const r = await ai.models.generateContent({ model: model("still"), contents: [{ role: "user", parts }],
        config: { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio: e.ar || P._ar || "16:9", imageSize: SIZE } } });
      const img = (r.candidates?.[0]?.content?.parts || []).filter((p) => p.inlineData && !p.thought).pop();
      if (!img) { console.log(id, "no image returned, retrying"); continue; }
      fs.writeFileSync(o, Buffer.from(img.inlineData.data, "base64")); made++; console.log("saved", o); return;
    } catch (err) { console.log(id, "error", String(err.message).slice(0, 200)); await new Promise((s) => setTimeout(s, 3000 * (tr + 1))); }
  }
}
const jobs = ids.flatMap((id) => [...Array(TAKES)].map((_, t) => () => one(id, t + 1)));
for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map((f) => f()));   // 4 at a time
fs.appendFileSync(path.join(out, "cost.log"), `${new Date().toISOString()} ${made} image(s) ${SIZE} ${engine}${spent ? ` ≈ $${spent.toFixed(2)}` : ""}\n`);
console.log(`${made} image(s) with ${engine}${spent ? `, ≈ $${spent.toFixed(2)}` : ""}. Look at every one at full size before using it.`);
if (opt("lock")) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const files = ids.flatMap((id) => (TAKES > 1 ? [...Array(TAKES)].map((_, t) => path.join(out, `${id}_t${t + 1}.png`)) : [path.join(out, `${id}.png`)])).filter((f) => fs.existsSync(f));
  execFileSync("node", [path.join(here, "..", "palette-lock.mjs"), ...files, "--out", path.resolve(base, opt("lock"))], { stdio: "inherit" });
}
