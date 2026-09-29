#!/usr/bin/env node
// Motion clips from keyframes with Kling on fal.ai: image-to-video, or first->last frame.
//   node clip.mjs kf/S03.png --prompt "the Spartan completes the slash ..." --out clips/S03.mp4
//        [--last kf/S04.png]            first->last-frame transition (poses must be close; add a middle keyframe for big moves)
//        [--model v25|o3]               v25 = kling 2.5 turbo pro (default, ≈$0.35/5 s)  o3 = kling o3 standard (≈$0.70/5 s)
//        [--dur 5|10] [--from 0.4 --use 3.8]   trim: skip the first 0.4 s, keep 3.8 s (cut the bad tail: clips often dissolve at the end)
//        [--lut clips/manga.cube]       grade back to the palette (make one with: palette-lock.mjs --lut clips/manga.cube)
//        [--w 1080 --h 1920]            output size (default: the keyframe's size, capped at 1920 long side)
// Needs FAL_KEY. Output is re-encoded ALL-INTRA (-g 1) so pages can seek any frame; the raw download is kept as <out>_raw.mp4.
// Prompt the MOTION only, restate the style lock; the default negative prompt blocks the drift we saw (colour shift, morphing, text).
import fs from "node:fs"; import path from "node:path"; import { execFileSync, spawnSync } from "node:child_process";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const img = a[0], KEY = process.env.FAL_KEY;
if (!img || !fs.existsSync(img) || !opt("prompt") || !opt("out")) { console.error('usage: node clip.mjs first.png --prompt "..." --out clips/S01.mp4 [--last last.png] [--model v25|o3] [--use 4]'); process.exit(1); }
if (!KEY) { console.error("set FAL_KEY"); process.exit(1); }
const STYLE = opt("style", "Keep the exact flat manga ink style, the same three colours (crimson, ink black, cream), the same faces and designs, no new objects, no text.");
const NEG = opt("neg", "blur, colour shift, gold, brown, photorealistic, 3d render, text, letters, morphing face, extra limbs, flicker");
const model = opt("model", "v25"), EP = model === "o3" ? "fal-ai/kling-video/o3/standard/image-to-video" : "fal-ai/kling-video/v2.5-turbo/pro/image-to-video";
const out = path.resolve(opt("out")); fs.mkdirSync(path.dirname(out), { recursive: true });
const dataUri = (f) => { // shrink to ≤1600 px JPEG so the request stays small
  const tmp = out.replace(/\.mp4$/, `_${path.basename(f, path.extname(f))}_in.jpg`);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", f, "-vf", "scale='min(1600,iw)':-2", "-q:v", "3", tmp]);
  return "data:image/jpeg;base64," + fs.readFileSync(tmp).toString("base64");
};
const body = { image_url: dataUri(img), prompt: `${opt("prompt")} ${STYLE}`, duration: String(opt("dur", 5)) };
if (model === "o3") { if (opt("last")) body.end_image_url = dataUri(opt("last")); }
else { body.negative_prompt = NEG; if (opt("last")) body.tail_image_url = dataUri(opt("last")); }
const h = { Authorization: `Key ${KEY}`, "Content-Type": "application/json" };
const sub = await (await fetch(`https://queue.fal.run/${EP}`, { method: "POST", headers: h, body: JSON.stringify(body) })).json();
if (!sub.request_id) { console.error("submit failed:", JSON.stringify(sub).slice(0, 400)); process.exit(1); }
console.log(`queued ${EP} (${sub.request_id})`);
for (let i = 0; ; i++) {
  await new Promise((s) => setTimeout(s, 8000));
  const st = await (await fetch(sub.status_url, { headers: h })).json();
  if (st.status === "COMPLETED") break;
  if (st.status !== "IN_QUEUE" && st.status !== "IN_PROGRESS") { console.error("failed:", JSON.stringify(st).slice(0, 400)); process.exit(1); }
  if (i % 4 === 0) console.log(" ", st.status);
}
const res = await (await fetch(sub.response_url, { headers: h })).json();
const raw = out.replace(/\.mp4$/, "_raw.mp4");
fs.writeFileSync(raw, Buffer.from(await (await fetch(res.video.url)).arrayBuffer()));
// size: keyframe aspect, long side ≤ 1920, even numbers
const probe = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", img], { encoding: "utf8" }).stdout.trim().split(",").map(Number);
let W = +opt("w", 0), H = +opt("h", 0);
if (!W || !H) { const s = Math.min(1, 1920 / Math.max(probe[0], probe[1])); W = Math.round(probe[0] * s / 2) * 2; H = Math.round(probe[1] * s / 2) * 2; }
const vf = [`scale=${W}:${H}:force_original_aspect_ratio=increase`, `crop=${W}:${H}`]; if (opt("lut")) vf.push(`lut3d='${path.resolve(opt("lut")).replace(/\\/g, "/").replace(":", "\\:")}'`);
const trim = [...(opt("from") ? ["-ss", opt("from")] : []), ...(opt("use") ? ["-t", opt("use")] : [])];
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...trim, "-i", raw, "-vf", vf.join(","), "-an", "-c:v", "libx264", "-g", "1", "-crf", "17", "-pix_fmt", "yuv420p", out], { stdio: "inherit" });
const cost = (model === "o3" ? 0.14 : 0.07) * +opt("dur", 5);
fs.appendFileSync(path.join(path.dirname(out), "cost.log"), `${new Date().toISOString()} ${path.basename(out)} ${model} ${opt("dur", 5)}s ≈ $${cost.toFixed(2)}\n`);
console.log(`saved ${out} (${W}x${H}, all-intra) ≈ $${cost.toFixed(2)}. Review a frame sheet: ffmpeg -i ${path.basename(raw)} -vf fps=2,scale=320:-1,tile=5x2 sheet.jpg`);
