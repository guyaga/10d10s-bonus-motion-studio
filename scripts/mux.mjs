#!/usr/bin/env node
// Master a film: video + mix -> final MP4 at -14 LUFS (two-pass loudnorm, true peak -1.2), optional film grain.
// Grain belongs here, not in the page: grain drawn per frame makes capture slow and files huge.
// Two-pass loudnorm idea from lemo-opuscar core/render/mux.sh (MIT, lemomo-ai).
// Usage: node mux.mjs video.mp4 mix.wav out.mp4 [--fps 30] [--grain 0..6 (default 0)]
import { execFileSync, spawnSync } from "node:child_process";
const [V, A, O, ...rest] = process.argv.slice(2);
if (!V || !A || !O) { console.error("usage: node mux.mjs video.mp4 mix.wav out.mp4 [--fps 30] [--grain 2]"); process.exit(1); }
const opt = (k, d) => { const i = rest.indexOf("--" + k); return i >= 0 ? rest[i + 1] : d; };
const FPS = opt("fps", "30"), GR = +opt("grain", 0);

const pass1 = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", A, "-af", "loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
const json = JSON.parse(pass1.stderr.slice(pass1.stderr.lastIndexOf("{"), pass1.stderr.lastIndexOf("}") + 1));
const LN = `loudnorm=I=-14:TP=-1.2:LRA=11:measured_I=${json.input_i}:measured_TP=${json.input_tp}:measured_LRA=${json.input_lra}:measured_thresh=${json.input_thresh}:offset=${json.target_offset}:linear=true`;
const VF = GR > 0 ? `fps=${FPS},noise=c0s=${GR}:allf=t,format=yuv420p` : `fps=${FPS},format=yuv420p`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", V, "-i", A, "-filter_complex", `[0:v]${VF}[v];[1:a]${LN},aresample=48000[a]`,
  "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "slow", "-crf", GR > 0 ? "21" : "19", ...(GR > 0 ? ["-tune", "grain"] : []),
  "-r", FPS, "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", O], { stdio: "inherit" });
const m = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", O, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const I = (m.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop();
console.log(`wrote ${O}  ${I || ""}`);
