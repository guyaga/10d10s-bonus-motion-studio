#!/usr/bin/env node
// Motion clips from keyframes with Happy Wan, Kling 4.5 or Seedance 2.6 (fal, Pika or Higgsfield): image-to-video, or first->last frame.
//   node clip.mjs kf/S03.png --prompt "the hero completes the slash ..." --out clips/S03.mp4
//        [--last kf/S04.png]            first->last-frame transition (poses must be close; add a middle keyframe for big moves)
//        [--model happywan|kling|seedance]   happywan = Happy Wan (default), kling = Kling 4.5, seedance = Seedance 2.6; list: node ../video.mjs models
//        [--res 480p|720p|1080p]        kling makes 480p drafts or 1080p; seedance starts at 720p
//        [--dur 5] [--from 0.4 --use 3.8]   trim: skip the first 0.4 s, keep 3.8 s (cut the bad tail: clips often dissolve at the end)
//        [--lut clips/manga.cube]       grade back to the palette (make one with: palette-lock.mjs --lut clips/manga.cube)
//        [--w 1080 --h 1920]            output size (default: the keyframe's size, capped at 1920 long side)
//        [--provider auto|fal|pika|higgsfield]   where it runs (default: the cheapest connected route; see node ../setup.mjs)
//        [--yes]                        really submit. Without it the price per route is printed and nothing is spent.
// Generation goes through ../video.mjs, the shared runner (same file as the seedance, kling and happy-wan skills): price
// first, cheapest connected route, never submits a --name twice. fal (genmedia CLI or FAL_KEY), Pika (PIKA_API_KEY) or Higgsfield (CLI). Output is re-encoded ALL-INTRA (-g 1) so pages
// can seek any frame; the raw download is kept as <out>_raw.mp4.
// Prompt the MOTION only, restate the style lock; the default negative prompt blocks the drift we saw (colour shift, morphing, text).
import fs from "node:fs"; import path from "node:path"; import { execFileSync, spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const img = a[0];
if (!img || !fs.existsSync(img) || !opt("prompt") || !opt("out")) { console.error('usage: node clip.mjs first.png --prompt "..." --out clips/S01.mp4 [--last last.png] [--model happywan|kling|seedance] [--use 4] [--yes]'); process.exit(1); }
const STYLE = opt("style", "Keep the exact flat manga ink style, the same three colours (crimson, ink black, cream), the same faces and designs, no new objects, no text.");
const NEG = opt("neg", "blur, colour shift, gold, brown, photorealistic, 3d render, text, letters, morphing face, extra limbs, flicker");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const MJ = JSON.parse(fs.readFileSync(path.join(HERE, "..", "..", "references", "models.json"), "utf8"));
const asked = opt("model", "happywan");
const model = { happywan: "happy-wan", kling: "kling-4.5", v25: "kling-4.5", o3: "kling-4.5", seedance: "seedance-2.6" }[asked] || asked;
const MD = MJ.video[model];
if (!MD) { console.error(`--model must be happywan, kling, seedance or one of: ${Object.keys(MJ.video).join(", ")}`); process.exit(1); }
const RES = opt("res", model === "kling-4.5" ? "1080p" : "720p"), DUR = Math.round(+opt("dur", 5));
const out = path.resolve(opt("out")); fs.mkdirSync(path.dirname(out), { recursive: true });
const name = path.basename(out, ".mp4").replace(/[^A-Za-z0-9_-]/g, "_") + "_raw", raw = path.join(path.dirname(out), name + ".mp4");
// These models have no negative-prompt field, so what to avoid goes at the end of the prompt.
const args = [path.join(HERE, "..", "video.mjs"), "run", "--model", model, "--start", img, "--prompt", `${opt("prompt")} ${STYLE} No cuts. Avoid: ${NEG}.`,
  "--duration", String(DUR), "--resolution", RES, "--no-audio", "--name", name, "--out", path.dirname(out), "--provider", opt("provider", "auto")];
if (opt("last")) args.push("--end", opt("last"));
if (a.includes("--yes")) args.push("--yes");
const g = spawnSync(process.execPath, args, { stdio: "inherit" });
if (g.status === 2) { console.log("Nothing generated yet. Tell the user the price above, then run the same command with --yes."); process.exit(0); }
if (g.status !== 0 && !(g.status === 3 && fs.existsSync(raw))) process.exit(g.status || 1); // 3 = already submitted: reuse the download
if (!fs.existsSync(raw)) { console.log(`Still rendering. Collect it later (never resubmit): node "${path.join(HERE, "..", "video.mjs")}" status --out "${path.dirname(out)}", then run this command again.`); process.exit(0); }

// size: keyframe aspect, long side ≤ 1920, even numbers
const probe = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", img], { encoding: "utf8" }).stdout.trim().split(",").map(Number);
let W = +opt("w", 0), H = +opt("h", 0);
if (!W || !H) { const s = Math.min(1, 1920 / Math.max(probe[0], probe[1])); W = Math.round(probe[0] * s / 2) * 2; H = Math.round(probe[1] * s / 2) * 2; }
const vf = [`scale=${W}:${H}:force_original_aspect_ratio=increase`, `crop=${W}:${H}`]; if (opt("lut")) vf.push(`lut3d='${path.resolve(opt("lut")).replace(/\\/g, "/").replace(":", "\\:")}'`);
const trim = [...(opt("from") ? ["-ss", opt("from")] : []), ...(opt("use") ? ["-t", opt("use")] : [])];
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...trim, "-i", raw, "-vf", vf.join(","), "-an", "-c:v", "libx264", "-g", "1", "-crf", "17", "-pix_fmt", "yuv420p", out], { stdio: "inherit" });
console.log(`saved ${out} (${W}x${H}, all-intra); the job and its price are in ${path.join(path.dirname(out), "jobs.json")}. Review a frame sheet: ffmpeg -i ${path.basename(raw)} -vf fps=2,scale=320:-1,tile=5x2 sheet.jpg`);
