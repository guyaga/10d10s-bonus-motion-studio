#!/usr/bin/env node
// Cut dead air (and optional filler words) out of a talking-head recording, then remap word timings.
//   node cut.mjs raw.mp4 [--words tx.json] [--out .] [--noise -32] [--min 0.35] [--pad 0.12] [--drop "um,uh,אממ"] [--gap 0.3]
// Writes: cut.mp4 (video, all-intra so the page can seek any frame), cut.wav (48 kHz), edl.json (dur, keep, words on
// the cut timeline). tx.json = {"words":[{"w","start","end"}]} from transcribe.py (or any ASR with word times).
// Lessons from lab test T2: pad cuts 100-200 ms so words aren't clipped; 12 ms audio fades at every join kill clicks;
// drop junk tokens the ASR hears in noise (they show up as 1-2 letter "words" with no energy).
import { spawnSync, execFileSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const RAW = a[0]; if (!RAW || !fs.existsSync(RAW)) { console.error("usage: node cut.mjs raw.mp4 [--words tx.json] [--out dir]"); process.exit(1); }
const OUT = path.resolve(opt("out", ".")), NOISE = +opt("noise", -32), MIN = +opt("min", 0.35), PAD = +opt("pad", 0.12);
const DROP = new Set((opt("drop", "") || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
fs.mkdirSync(OUT, { recursive: true });

const dur = +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", RAW], { encoding: "utf8" }).stdout.trim();
const sd = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", RAW, "-af", `silencedetect=noise=${NOISE}dB:d=${MIN}`, "-f", "null", "-"], { encoding: "utf8" }).stderr;
const sil = []; let s0 = null;
for (const l of sd.split("\n")) { const m1 = l.match(/silence_start: ([\d.]+)/), m2 = l.match(/silence_end: ([\d.]+)/); if (m1) s0 = +m1[1]; if (m2 && s0 != null) { sil.push([s0, +m2[1]]); s0 = null; } }
if (s0 != null) sil.push([s0, dur]);

// remove silences (shrunk by PAD on both sides) and dropped filler words
const cuts = sil.map(([x, y]) => [x + PAD, y - PAD]).filter(([x, y]) => y - x > 0.05);
const words = opt("words") ? JSON.parse(fs.readFileSync(opt("words"), "utf8")).words : [];
for (const w of words) if (DROP.has(w.w.replace(/[.,!?]/g, "").toLowerCase())) cuts.push([w.start - 0.02, w.end + 0.02]);
// word-gap cuts: silencedetect misses pauses under room tone / music beds; word timings don't. (--gap 0 disables)
const GAP = +opt("gap", words.length ? 0.3 : 0), spoken = words.filter((w) => !DROP.has(w.w.replace(/[.,!?]/g, "").toLowerCase()));
if (GAP > 0) for (let i = 0; i < spoken.length - 1; i++) { const x = spoken[i].end + PAD, y = spoken[i + 1].start - PAD; if (spoken[i + 1].start - spoken[i].end > GAP && y - x > 0.05) cuts.push([x, y]); }
if (GAP > 0 && spoken.length) { if (spoken[0].start - PAD > 0.05) cuts.push([0, spoken[0].start - PAD]); cuts.push([spoken[spoken.length - 1].end + PAD * 2, dur]); }
cuts.sort((p, q) => p[0] - q[0]);
const merged = []; for (const c of cuts) { const L = merged[merged.length - 1]; if (L && c[0] <= L[1]) L[1] = Math.max(L[1], c[1]); else merged.push([...c]); }
const keep = []; let t = 0; for (const [x, y] of merged) { if (x > t + 0.05) keep.push([+t.toFixed(3), +x.toFixed(3)]); t = Math.max(t, y); } if (dur > t + 0.05) keep.push([+t.toFixed(3), +dur.toFixed(3)]);

const fv = [], fa = [];
keep.forEach(([x, y], i) => { fv.push(`[0:v]trim=${x}:${y},setpts=PTS-STARTPTS[v${i}]`); fa.push(`[0:a]atrim=${x}:${y},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st=${(y - x - 0.012).toFixed(3)}:d=0.012[a${i}]`); });
const cat = keep.map((_, i) => `[v${i}][a${i}]`).join("") + `concat=n=${keep.length}:v=1:a=1[v][a]`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", RAW, "-filter_complex", [...fv, ...fa, cat].join(";"), "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "14", "-g", "1", "-pix_fmt", "yuv420p", path.join(OUT, "cut.mp4"),
  "-map", "[a]", "-ar", "48000", path.join(OUT, "cut.wav")]);

const remap = (x) => { let off = 0; for (const [p, q] of keep) { if (x >= p - 0.05 && x <= q + 0.05) return +(off + Math.min(Math.max(x, p), q) - p).toFixed(3); off += q - p; } return null; };
const cw = words.filter((w) => !DROP.has(w.w.replace(/[.,!?]/g, "").toLowerCase())).map((w) => ({ w: w.w, start: remap(w.start), end: remap(w.end) })).filter((w) => w.start != null && w.end != null);
const cutDur = +keep.reduce((s, [p, q]) => s + q - p, 0).toFixed(3);
const edlPath = path.join(OUT, "edl.json"), prev = fs.existsSync(edlPath) ? JSON.parse(fs.readFileSync(edlPath, "utf8")) : {};
fs.writeFileSync(edlPath, JSON.stringify({ ...prev, dur: cutDur, video: "cut.mp4", keep, removed_s: +(dur - cutDur).toFixed(2), words: cw, face: prev.face || { head: [760, 60, 1160, 520] } }, null, 1));
console.log(`raw ${dur.toFixed(2)}s -> cut ${cutDur}s (${keep.length} segments, ${(dur - cutDur).toFixed(2)}s removed)\nwrote cut.mp4 cut.wav edl.json in ${OUT}\nnext: set edl.json face.head to the real head box (look at a frame), then add cards.`);
