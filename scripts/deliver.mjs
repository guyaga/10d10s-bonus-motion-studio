#!/usr/bin/env node
// Catalog / web delivery for a finished master: a bitrate-capped master, a ≤2 MB muted web loop, a poster and a black check.
// Why: per-frame grain/halftone made one 8 s master 44 MB at CRF 19, and plain CRF loops blew past 2 MB.
//   node deliver.mjs my-film/M-21.mp4 --id M-21 [--out my-film/deliver] [--loop-mb 1.9] [--height 720] [--cap 14M] [--poster 0.85] [--ar 9x16]
//   --cap      re-encode the master with this video bitrate cap only if it's bigger than --cap-mb (default 20 MB)
//   --poster   poster time: a fraction of the duration (0.85) or seconds ("7.2s") — pick a frame with the practical layer on screen
//   --height   the loop's SHORT side (720 → 1280x720 for 16:9, 720x1280 for 9:16)
//   --check    only run the black check on any mp4 (no encodes): node deliver.mjs film.mp4 --check
// Output: <id>.mp4 (master, possibly capped), <id>-loop.mp4 (720p, two-pass, light denoise, muted, faststart), <id>.jpg, and a black check:
//   blackdetect (runs ≥ 0.1 s) + a per-frame luma scan that flags SINGLE black/collapsed frames (a NaN pixel under bloom
//   blacked out one frame; blackdetect never saw it) + the first frame's luma (a black loop start or poster).
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync, spawnSync } from "node:child_process";

const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const src = a[0]; if (!src || !fs.existsSync(src)) { console.error("usage: node deliver.mjs <master.mp4> --id M-xx [--out dir]"); process.exit(1); }
// --ar 9x16 (or 16x9) suffixes the id for the second format of a two-format film: --id M-28 --ar 16x9 → M-28-16x9.*
const arS = opt("ar") ? "-" + String(opt("ar")).toLowerCase().replace(/[:/]/g, "x") : "";
const id = opt("id", path.basename(src, path.extname(src))) + arS, out = path.resolve(opt("out", path.dirname(src)));
fs.mkdirSync(out, { recursive: true });
const probe = (f) => JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration,size", "-of", "json", f]).toString()).format;
const info = probe(src), dur = +info.duration, sizeMB = +info.size / 1048576;

// black check: runs via blackdetect, single frames via per-frame mean luma (YAVG, limited range: black ≈ 16)
function blackCheck(file) {
  const bd = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vf", "blackdetect=d=0.1:pix_th=0.06", "-an", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  const runs = [...bd.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => `${(+m[1]).toFixed(2)}–${(+m[2]).toFixed(2)}s`);
  const sc = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vf", "scale=160:-2,signalstats,metadata=mode=print:key=lavfi.signalstats.YAVG:file=-", "-an", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).stdout || "";
  const fr = [...sc.matchAll(/pts_time:([\d.eE+-]+)\s+lavfi\.signalstats\.YAVG=([\d.]+)/g)].map((m) => ({ t: +m[1], y: +m[2] }));
  const singles = [];
  for (let i = 0; i < fr.length; i++) {
    const nb = [fr[i - 1], fr[i + 1]].filter(Boolean).map((f) => f.y); if (!nb.length) continue;
    const ref = nb.reduce((s, v) => s + v, 0) / nb.length, y = fr[i].y;
    // flag a frame that is near black while its neighbours are not, or whose brightness collapses by > 90 %
    if (ref > 30 && (y < 20 || y - 16 < 0.1 * (ref - 16))) singles.push(`${fr[i].t.toFixed(3)}s (Y ${y.toFixed(0)} vs ${ref.toFixed(0)})`);
  }
  const first = fr[0] ? fr[0].y : NaN;
  return { runs, singles, first, frames: fr.length };
}
function reportBlack(file, label) {
  const b = blackCheck(file);
  console.log(`${label}: black runs >0.1 s: ${b.runs.length ? b.runs.join(", ") : "none"} · single dark/collapsed frames: ${b.singles.length ? b.singles.join(", ") : "none"} (${b.frames} frames scanned) · first-frame luma ${isNaN(b.first) ? "?" : b.first.toFixed(0)}`);
  if (b.first < 20) console.warn("first frame is black: the loop starts on black and a 0 s poster would be black (fine only if designed)");
  if (b.singles.length) console.warn("single dark frames: look at each one (NaN + bloom, a missing asset, a blank transition frame). A designed hard cut is fine.");
  return b;
}
if (a.includes("--check")) { reportBlack(src, path.basename(src)); process.exit(0); }

// 1) master: keep as is unless it's heavy
const master = path.join(out, `${id}.mp4`), capMB = +opt("cap-mb", 20);
if (sizeMB > capMB) {
  const cap = opt("cap", "14M");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-c:v", "libx264", "-preset", "slow", "-b:v", cap, "-maxrate", cap, "-bufsize", "28M", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", master]);
  console.log(`master capped: ${sizeMB.toFixed(1)} MB -> ${(probe(master).size / 1048576).toFixed(1)} MB`);
} else if (path.resolve(src) !== master) fs.copyFileSync(src, master);

// 2) loop: two-pass to a size budget, light denoise (grain/halftone is what eats bits), muted, faststart
const loopMB = +opt("loop-mb", 1.9), H = +opt("height", 720);
const kbps = Math.max(300, Math.floor((loopMB * 8 * 1024 * 0.96) / dur));
const loop = path.join(out, `${id}-loop.mp4`), passlog = path.join(os.tmpdir(), `deliver-${id}-${process.pid}`);
// H is the short side: a 9:16 master becomes 720x1280, not 406x720
const vf = `scale='if(gt(iw,ih),-2,${H})':'if(gt(iw,ih),${H},-2)':flags=lanczos,hqdn3d=1.5:1.5:4:4,format=yuv420p`;
const common = ["-vf", vf, "-c:v", "libx264", "-preset", "slow", "-b:v", `${kbps}k`, "-maxrate", `${Math.floor(kbps * 1.5)}k`, "-bufsize", `${kbps * 2}k`, "-passlogfile", passlog, "-an"];
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", master, ...common, "-pass", "1", "-f", "mp4", os.devNull]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", master, ...common, "-pass", "2", "-movflags", "+faststart", loop]);
for (const f of fs.readdirSync(os.tmpdir())) if (f.startsWith(path.basename(passlog))) fs.rmSync(path.join(os.tmpdir(), f), { force: true });

// 3) poster
const pa = opt("poster", "0.85"), at = /s$/.test(pa) ? parseFloat(pa) : dur * parseFloat(pa);
const poster = path.join(out, `${id}.jpg`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.min(at, dur - 0.05)), "-i", master, "-frames:v", "1", "-q:v", "3", poster]);

// 4) black check (designed dips are fine; anything > 0.1 s, and any single collapsed frame, should be intentional)
const lsz = probe(loop).size / 1048576;
console.log(`${id}: master ${(probe(master).size / 1048576).toFixed(1)} MB · loop ${lsz.toFixed(2)} MB (${kbps} kbps, short side ${H}p) · poster @${at.toFixed(2)}s`);
reportBlack(master, id);
if (lsz > loopMB * 1.05) console.warn("loop over budget — lower --loop-mb or --height");
