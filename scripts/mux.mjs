#!/usr/bin/env node
// Master a film: video + mix -> final MP4 at -14 LUFS (two-pass loudnorm, true peak -1.2), optional film grain.
// Grain belongs here, not in the page: grain drawn per frame makes capture slow and files huge.
// Two-pass loudnorm idea from lemo-opuscar core/render/mux.sh (MIT, lemomo-ai).
// Usage: node mux.mjs video.mp4 mix.wav out.mp4 [--fps 30] [--grain 0..6 (default 0)] [--mastered]
//        node mux.mjs video.mp4 out.mp4 --audio-from master.mp4 [--fps 30] [--grain 2]
//   --audio-from: the second format of a two-format film (references/formats.md). Copies the existing master's audio
//   stream bit-for-bit (no loudnorm pass, both formats carry the same audio) and cuts to the video's length with -t,
//   not -shortest (-shortest dropped the last frame: AAC priming makes the audio end a hair early).
//   --mastered: the WAV is already mastered (-14 LUFS, limited): skip loudnorm and encode it straight to AAC 192k.
//   A second loudnorm on a mastered mix added a +2.6 dBFS click in a lab film (references/audio.md §5).
import { execFileSync, spawnSync } from "node:child_process";
const args = process.argv.slice(2), VAL = new Set(["--fps", "--grain", "--audio-from"]), pos = [];
for (let i = 0; i < args.length; i++) { if (VAL.has(args[i])) { i++; continue; } if (!args[i].startsWith("--")) pos.push(args[i]); }
const opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };
const FPS = opt("fps", "30"), GR = +opt("grain", 0), FROM = opt("audio-from"), MASTERED = args.includes("--mastered");
if (FROM) {
  const [V, O] = pos;
  if (!V || !O) { console.error("usage: node mux.mjs video.mp4 out.mp4 --audio-from master.mp4 [--fps 30] [--grain 2]"); process.exit(1); }
  const probe = (f, sel, keys) => JSON.parse(execFileSync("ffprobe", ["-v", "error", "-select_streams", sel, "-count_packets", "-show_entries", `stream=${keys}`, "-of", "json", f]).toString()).streams[0];
  const a = probe(FROM, "a:0", "codec_name,duration"); if (!a) { console.error(`mux: ${FROM} has no audio stream`); process.exit(2); }
  const v = probe(V, "v:0", "duration,nb_read_packets"), dur = +v.duration;
  if (+a.duration < dur - 1 / +FPS) console.warn(`mux: the master's audio (${(+a.duration).toFixed(3)} s) is shorter than the video (${dur.toFixed(3)} s): the end will be silent`);
  const VF = GR > 0 ? `fps=${FPS},noise=c0s=${GR}:allf=t,format=yuv420p` : `fps=${FPS},format=yuv420p`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", V, "-i", FROM, "-map", "0:v:0", "-map", "1:a:0", "-vf", VF,
    "-c:v", "libx264", "-preset", "slow", "-crf", GR > 0 ? "21" : "19", ...(GR > 0 ? ["-tune", "grain"] : []), "-r", FPS,
    "-c:a", "copy", "-t", dur.toFixed(6), "-movflags", "+faststart", O], { stdio: "inherit" });
  const o = probe(O, "v:0", "duration,nb_read_packets");
  console.log(`wrote ${O}  video ${o.nb_read_packets}/${v.nb_read_packets} frames · audio copied from ${FROM} (${a.codec_name}, not re-normalised)`);
  if (+o.nb_read_packets !== +v.nb_read_packets) console.warn("mux: the frame count changed: check --fps against the render's fps");
  process.exit(0);
}
const [V, A, O] = pos;
if (!V || !A || !O) { console.error("usage: node mux.mjs video.mp4 mix.wav out.mp4 [--fps 30] [--grain 2]  |  node mux.mjs video.mp4 out.mp4 --audio-from master.mp4"); process.exit(1); }

// pre-check: a silent or NaN mix makes loudnorm fail deep inside ffmpeg ("Result too large", measured_I=-inf)
const vd = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", A, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" }).stderr || "";
const maxV = /max_volume:\s*(-?[\d.]+|-?inf|nan) dB/.exec(vd);
if (!maxV) { console.error(`mux: could not read audio from ${A} — is it a valid WAV? (check your audio generator's output)`); process.exit(2); }
if (!isFinite(+maxV[1]) || +maxV[1] < -70) { console.error(`mux: the mix ${A} is silent or broken (max ${maxV[1]} dB). Check the audio generator: NaN from an unclamped index, a gain of 0, or events placed after the end.`); process.exit(2); }
const VF = GR > 0 ? `fps=${FPS},noise=c0s=${GR}:allf=t,format=yuv420p` : `fps=${FPS},format=yuv420p`;
if (MASTERED) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", V, "-i", A, "-filter_complex", `[0:v]${VF}[v];[1:a]aresample=48000[a]`,
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "slow", "-crf", GR > 0 ? "21" : "19", ...(GR > 0 ? ["-tune", "grain"] : []),
    "-r", FPS, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", O], { stdio: "inherit" });
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", O, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr;
  console.log(`wrote ${O}  (mastered WAV, no loudnorm)  ${(r.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop() || ""}  true peak ${(r.match(/Peak:\s+(-?[\d.]+) dBFS/g) || []).pop() || "?"} (keep it under -1 dBTP)`);
  process.exit(0);
}
const pass1 = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", A, "-af", "loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
const json = JSON.parse(pass1.stderr.slice(pass1.stderr.lastIndexOf("{"), pass1.stderr.lastIndexOf("}") + 1));
if (!isFinite(+json.input_i)) { console.error(`mux: loudness of ${A} is ${json.input_i} — the mix is effectively silent. Fix the audio before mastering.`); process.exit(2); }
const LN = `loudnorm=I=-14:TP=-1.2:LRA=11:measured_I=${json.input_i}:measured_TP=${json.input_tp}:measured_LRA=${json.input_lra}:measured_thresh=${json.input_thresh}:offset=${json.target_offset}:linear=true`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", V, "-i", A, "-filter_complex", `[0:v]${VF}[v];[1:a]${LN},aresample=48000[a]`,
  "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "slow", "-crf", GR > 0 ? "21" : "19", ...(GR > 0 ? ["-tune", "grain"] : []),
  "-r", FPS, "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", O], { stdio: "inherit" });
const m = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", O, "-af", "ebur128", "-f", "null", "-"], { encoding: "utf8" }).stderr;
const I = (m.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop();
console.log(`wrote ${O}  ${I || ""}`);
