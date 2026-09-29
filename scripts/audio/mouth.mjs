#!/usr/bin/env node
// Lip-sync envelope: loudness per frame (0..1) from narration clips placed on the film timeline.
//   node mouth.mjs vo/L01.wav@0.4 vo/L02.wav@9.1 [--dur 17] [--fps 30] > mouth.json
// Output: {"fps":30,"v":[...]}  -> the page opens the mouth by v[round(t*fps)].
// Method (T4): RMS per frame, noise gate, normalise to the 95th percentile, light smoothing, fully closed in pauses.
// Honest limit: loudness-only sync reads as a puppet up close; for close-ups add 5-8 mouth shapes from phoneme timings.
import { spawnSync } from "node:child_process";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? +a[i + 1] : d; };
const clips = a.filter((x) => x.includes("@")).map((x) => { const i = x.lastIndexOf("@"); return { file: x.slice(0, i), t0: +x.slice(i + 1) }; });
if (!clips.length) { console.error("usage: node mouth.mjs file.wav@startSeconds ... [--dur 17] [--fps 30] > mouth.json"); process.exit(1); }
const FPS = opt("fps", 30), SR = 16000;
const dec = (f) => { const r = spawnSync("ffmpeg", ["-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 }); return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4); };
const dur = opt("dur", Math.max(...clips.map((c) => c.t0 + dec(c.file).length / SR)) + 0.5);
const nF = Math.ceil(dur * FPS), rms = new Float32Array(nF), hop = SR / FPS;
for (const c of clips) { const x = dec(c.file); for (let f = 0; f * hop < x.length; f++) { let s = 0; const a0 = Math.floor(f * hop), a1 = Math.min(x.length, Math.floor((f + 1) * hop)); for (let i = a0; i < a1; i++) s += x[i] * x[i]; const F = Math.round(c.t0 * FPS) + f; if (F < nF) rms[F] = Math.max(rms[F], Math.sqrt(s / Math.max(1, a1 - a0))); } }
const sorted = [...rms].filter((v) => v > 0).sort((p, q) => p - q), ref = sorted[Math.floor(sorted.length * 0.95)] || 1, gate = ref * 0.12;
const v = [...rms].map((r) => (r < gate ? 0 : Math.min(1, (r - gate) / (ref - gate))));
const sm = v.map((x, i) => +((x * 0.6 + (v[i - 1] ?? x) * 0.2 + (v[i + 1] ?? x) * 0.2)).toFixed(3));
process.stdout.write(JSON.stringify({ fps: FPS, v: sm }) + "\n");
