#!/usr/bin/env node
// motion-studio procedural SFX library: every sound from math (node only, no samples, no deps).
// Consolidated from lab tests T1 (data reel), T3 (chiptune/paper) and T6 (manga): proven recipes.
//   node sfx.mjs --list
//   node sfx.mjs <name> out.wav [--dur 3] [--gain 1] [--pitch 1]      render one sound to a WAV
//   import { SFX, synth, writeWav } from "./sfx.mjs"                   use from mix.mjs / your own scripts
// Honest limit (T3/T6): math SFX read as retro/thin. For finished films prefer real SFX files
// (ElevenLabs sound generation, see eleven.mjs) dropped in audio/sfx/<name>.wav|mp3; mix.mjs uses those first.
import fs from "node:fs";
export const SR = 48000;

const rngOf = (seed) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1; };
const lpA = (fc) => 1 - Math.exp((-2 * Math.PI * fc) / SR);
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const sq = (ph) => (ph % 1 < 0.5 ? 1 : -1), tri = (ph) => 4 * Math.abs((ph % 1) - 0.5) - 1;

/** make a stereo buffer of `dur` seconds and fill it with fn(i, k=time, p=progress) -> value or [l,r] */
function buf(dur, fn) {
  const n = Math.max(1, Math.round(dur * SR)), L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) { const v = fn(i, i / SR, i / n); if (Array.isArray(v)) { L[i] = v[0]; R[i] = v[1]; } else { L[i] = R[i] = v; } }
  return { L, R };
}
const panned = (v, pan) => [v * (1 - Math.max(0, pan)), v * (1 + Math.min(0, pan))];

/* Each entry: (opts) => {L,R}. opts: { dur, pitch, seed } */
export const SFX = {
  // --- impacts ---
  impact: ({ pitch = 1, seed = 3 } = {}) => { const r = rngOf(seed); let ph = 0, n = 0; return buf(0.7, (i, k) => { const f = (52 + 58 * Math.exp(-k * 18)) * pitch; ph += (2 * Math.PI * f) / SR; n += lpA(900) * (r() - n); const click = k < 0.02 ? r() * (1 - k / 0.02) * 0.5 : 0; return (Math.sin(ph) * 0.95 + n * 0.35 * Math.exp(-k * 25) + click) * Math.exp(-k * 6) * Math.min(1, i / 60); }); },
  taiko: ({ pitch = 1, seed = 5 } = {}) => { const a = SFX.impact({ pitch: 0.8 * pitch, seed }), b = SFX.impact({ pitch: 1.8 * pitch, seed: seed + 1 }); const L = a.L.map((v, i) => v * 1.2 + (b.L[i] || 0) * 0.35); return { L, R: L.slice() }; },
  hit: (o) => SFX.impact(o),
  final_hit: ({ seed = 9 } = {}) => { const a = SFX.taiko({ pitch: 0.7, seed }); const d = SFX.drone({ dur: 3, seed }); const n = Math.max(a.L.length, d.L.length), L = new Float32Array(n); for (let i = 0; i < n; i++) L[i] = (a.L[i] || 0) * 1.3 + (d.L[i] || 0) * 0.5 * Math.exp(-i / SR / 1.2); return { L, R: L.slice() }; },
  thud: ({ seed = 7 } = {}) => { const r = rngOf(seed); let lp = 0, ph = 0; return buf(0.22, (i, k, p) => { lp += (r() - lp) * 0.05; ph += (110 - 60 * p) / SR; return (lp * 0.8 + Math.sin(ph * 6.283) * 0.6) * Math.pow(1 - p, 3) * 0.6; }); },
  footstep: ({ seed = 11 } = {}) => { const a = SFX.impact({ pitch: 0.7, seed }); return { L: a.L.map((v) => v * 0.7), R: a.R.map((v) => v * 0.7) }; },
  stamp: ({ seed = 13 } = {}) => SFX.impact({ pitch: 2.2, seed }),
  // --- air / motion ---
  whoosh: ({ dur = 0.42, seed = 17, pitch = 1 } = {}) => { const r = rngOf(seed); let y = 0, y2 = 0; return buf(dur, (i, k, p) => { const env = Math.sin(Math.PI * Math.pow(p, 0.7)) ** 2, fc = (300 + 4200 * Math.sin(Math.PI * p)) * pitch; y += lpA(fc) * (r() - y); y2 += lpA(fc * 1.3) * (y - y2); return panned((y - y2 * 0.6) * env * 2.2, (p * 2 - 1) * 0.8); }); },
  whoosh_low: ({ seed = 19 } = {}) => SFX.whoosh({ dur: 0.9, seed, pitch: 0.35 }),
  riser: ({ dur = 1.2, seed = 23 } = {}) => { const r = rngOf(seed); let y = 0, ph = 0; return buf(dur, (i, k, p) => { ph += (2 * Math.PI * (80 + 520 * p * p)) / SR; y += lpA(400 + 5000 * p) * (r() - y); return (Math.sin(ph) * 0.5 + y * 0.9) * Math.pow(p, 2.2) * (p > 0.97 ? (1 - p) / 0.03 : 1) * 0.6; }); },
  swell_hit: ({ seed = 29 } = {}) => { const a = SFX.riser({ dur: 0.9, seed }), b = SFX.impact({ seed }); const n = a.L.length + b.L.length, L = new Float32Array(n); L.set(a.L); for (let i = 0; i < b.L.length; i++) L[a.L.length + i] += b.L[i]; return { L, R: L.slice() }; },
  // --- blades / manga ---
  blade: ({ seed = 31 } = {}) => { const r = rngOf(seed), parts = [2960, 4410, 5870, 7390]; let hp = 0, prev = 0; return buf(1.1, (i, k) => { let v = 0; parts.forEach((f, j) => { v += (Math.sin(2 * Math.PI * f * (1 + 0.04 * Math.min(1, k * 8)) * k + j) * Math.exp(-k * (3 + j * 1.5))) / (j + 1.4); }); const x = r(); hp = 0.97 * (hp + x - prev); prev = x; v += hp * Math.exp(-k * 14) * 0.6 * Math.min(1, i / 200); return panned(v * 0.55, 0.3 * Math.sin(k * 20)); }); },
  slash: ({ seed = 37 } = {}) => { const w = SFX.whoosh({ dur: 0.25, seed, pitch: 1.6 }), b = SFX.blade({ seed }); const L = new Float32Array(Math.max(w.L.length, b.L.length)); for (let i = 0; i < L.length; i++) L[i] = (w.L[i] || 0) * 0.7 + (b.L[i] || 0) * 0.7; return { L, R: L.slice() }; },
  splat: ({ seed = 41 } = {}) => { const r = rngOf(seed); let y = 0; return buf(0.35, (i, k, p) => { y += lpA(1800 - 1500 * p) * (r() - y); return y * Math.exp(-k * 9) * 1.6 * (k < 0.01 ? k / 0.01 : 1); }); },
  gong: ({ seed = 43 } = {}) => buf(4, (i, k) => [97, 163, 229, 311, 427].reduce((s, f, j) => s + Math.sin(2 * Math.PI * f * k * (1 + 0.002 * Math.sin(k * 3))) * Math.exp(-k * (0.6 + j * 0.35)) / (j + 1), 0) * 0.45 * Math.min(1, i / 100)),
  // --- UI / data ---
  tick: ({ pitch = 1 } = {}) => buf(0.03, (i, k) => Math.sin(2 * Math.PI * 1900 * pitch * k) * Math.exp(-k * 220) * 0.5),
  clock: ({ seed = 47 } = {}) => { const r = rngOf(seed); return buf(0.02, (i) => r() * Math.exp(-i / 90) * 0.5); },
  pop: ({ pitch = 1 } = {}) => { let ph = 0; return buf(0.12, (i, k, p) => { ph += (2 * Math.PI * (520 + 900 * p) * pitch) / SR; return Math.sin(ph) * Math.exp(-k * 35) * 0.5; }); },
  ping: ({ pitch = 1 } = {}) => buf(0.18, (i, k) => Math.sin(2 * Math.PI * (k < 0.06 ? 1200 : 1600) * pitch * k) * Math.exp(-k * 22) * Math.min(1, i / 40) * 0.5),
  shimmer: ({ seed = 53 } = {}) => { const r = rngOf(seed), notes = [88, 91, 95, 100, 103]; return buf(1.6, (i, k) => notes.reduce((s, m, j) => { const t0 = j * 0.09; return k < t0 ? s : s + Math.sin(2 * Math.PI * hz(m) * (k - t0)) * Math.exp(-(k - t0) * 3.5) * 0.18; }, 0) + r() * 0.01 * Math.exp(-k * 3)); },
  // --- paper / wood ---
  paper: ({ dur = 0.6, seed = 59 } = {}) => { const r = rngOf(seed); let b1 = 0, b2 = 0; return buf(dur, (i, k, p) => { b1 += (r() - b1) * 0.35; b2 += (b1 - b2) * 0.35; const gate = Math.pow(Math.abs(Math.sin(k * 6.283 * 7.3)), 3); return (b1 - b2) * gate * Math.sin(Math.PI * p) * 1.4; }); },
  chest: ({ seed = 61 } = {}) => { const r = rngOf(seed); let ph = 0, y = 0; const creak = buf(1.2, (i, k, p) => { ph += (2 * Math.PI * (140 + 60 * Math.sin(p * 9) + 30 * r())) / SR; y += lpA(900) * (sq(ph / 6.283) - y); return y * Math.sin(Math.PI * p) * 0.35; }); const s = SFX.shimmer({ seed }); const L = new Float32Array(creak.L.length + s.L.length); L.set(creak.L); for (let i = 0; i < s.L.length; i++) L[Math.round(0.9 * SR) + i] = (L[Math.round(0.9 * SR) + i] || 0) + s.L[i]; return { L, R: L.slice() }; },
  // --- craft tools (batch 2: M-07, M-08, M-10, M-13, M-22) ---
  /** scissors: two damped metallic clicks (blade close) */
  snip: ({ seed = 71, pitch = 1 } = {}) => { const r = rngOf(seed); return buf(0.16, (i, k) => { const c = (t0) => (k >= t0 ? Math.exp(-(k - t0) * 180) * (Math.sin(2 * Math.PI * 3400 * pitch * (k - t0)) * 0.6 + r() * 0.4) : 0); return (c(0) + c(0.055) * 0.8) * 0.55; }); },
  /** palette knife dragged through paint: band-swept noise with grit */
  scrape: ({ dur = 0.5, seed = 73 } = {}) => { const r = rngOf(seed); let y = 0, y2 = 0; return buf(dur, (i, k, p) => { const fc = 900 + 2200 * p; y += lpA(fc) * (r() - y); y2 += lpA(fc * 0.5) * (y - y2); const grit = r() > 0.985 ? r() * 0.5 : 0; return ((y - y2) * 1.6 + grit) * Math.sin(Math.PI * p) * 0.8; }); },
  /** fountain-pen nib scratch; drive loudness from the real pen speed in your own mix (gain per event) */
  nib: ({ dur = 0.3, seed = 79 } = {}) => { const r = rngOf(seed); let hp = 0, prev = 0; return buf(dur, (i, k, p) => { const x = r(); hp = 0.9 * (hp + x - prev); prev = x; return hp * (0.5 + 0.5 * Math.abs(Math.sin(k * 6.283 * 23))) * Math.sin(Math.PI * p) * 0.35; }); },
  /** whiteboard marker rub + a short squeak at the end of a stroke */
  marker: ({ dur = 0.45, seed = 83 } = {}) => { const r = rngOf(seed); let y = 0, ph = 0; return buf(dur, (i, k, p) => { y += lpA(2600) * (r() - y); ph += (2 * Math.PI * (1250 + 200 * Math.sin(k * 40))) / SR; const sq2 = p > 0.8 ? Math.sin(ph) * (p - 0.8) * 2.5 : 0; return (y * 0.6 + sq2 * 0.25) * Math.sin(Math.PI * p); }); },
  cap_click: () => buf(0.05, (i, k) => (Math.sin(2 * Math.PI * 2600 * k) + Math.sin(2 * Math.PI * 4100 * k) * 0.5) * Math.exp(-k * 160) * 0.5),
  /** rubber stamp: a dull thud + a paper slap */
  stamp_thud: ({ seed = 89 } = {}) => { const a = SFX.thud({ seed }), b = SFX.paper({ dur: 0.12, seed }); const n = Math.max(a.L.length, b.L.length), L = new Float32Array(n); for (let i = 0; i < n; i++) L[i] = (a.L[i] || 0) * 1.1 + (b.L[i] || 0) * 0.5; return { L, R: L.slice() }; },
  // --- beds ---
  drone: ({ dur = 4 } = {}) => buf(dur, (i, k, p) => (Math.sin(2 * Math.PI * 55 * k) * 0.6 + Math.sin(2 * Math.PI * 82.5 * k) * 0.3 + Math.sin(2 * Math.PI * 110.3 * k) * 0.12) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 0.7 * k)) * Math.min(1, k / 0.8) * Math.min(1, (dur - k) / 1.2) * 0.5),
  storm_bed: ({ dur = 3.4, seed = 67 } = {}) => { // notification pings accelerating: "the noise" (T6)
    const r = rngOf(seed), n = Math.round(dur * SR), L = new Float32Array(n), R = new Float32Array(n); let t = 0.05;
    while (t < dur - 0.05) { const d = t / dur, pan = r() * 0.8, p = SFX.ping({ pitch: 0.75 + (r() + 1) * 0.6 }), s0 = Math.round(t * SR), g = 0.25 + 0.35 * d;
      for (let i = 0; i < p.L.length && s0 + i < n; i++) { L[s0 + i] += p.L[i] * g * (1 - Math.max(0, pan)); R[s0 + i] += p.R[i] * g * (1 + Math.min(0, pan)); } t += 0.32 - 0.26 * d + (r() + 1) * 0.04; }
    return { L, R };
  },
  // --- chiptune (T3) ---
  blip: () => { let ph = 0; return buf(0.16, (i, k, p) => { ph += (300 + 900 * p) / SR; return sq(ph) * (1 - p) * 0.3; }); },
  coin: () => buf(0.32, (i, k) => (k < 0.07 ? sq(k * hz(83)) : sq(k * hz(88))) * Math.pow(1 - k / 0.32, 1.5) * 0.2),
  boing: () => { let ph = 0; return buf(0.35, (i, k, p) => { ph += (220 + 260 * Math.sin(p * 3)) / SR; return Math.sin(ph * 6.283) * Math.min(1, p / 0.03) * Math.pow(1 - p, 2) * 0.6; }); },
};
export const NAMES = Object.keys(SFX);

export function synth(name, opts = {}) { const f = SFX[name]; if (!f) return null; const b = f(opts), g = opts.gain ?? 1; if (g !== 1) { for (let i = 0; i < b.L.length; i++) { b.L[i] *= g; b.R[i] *= g; } } return b; }

export function writeWav(path, L, R = L, sr = SR) {
  const n = L.length, out = Buffer.alloc(44 + n * 4);
  out.write("RIFF", 0); out.writeUInt32LE(36 + n * 4, 4); out.write("WAVEfmt ", 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22);
  out.writeUInt32LE(sr, 24); out.writeUInt32LE(sr * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write("data", 36); out.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), 44 + i * 4); out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), 46 + i * 4); }
  fs.writeFileSync(path, out);
}

// CLI
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? +a[i + 1] : d; };
  if (!a[0] || a[0] === "--list") { console.log("sounds: " + NAMES.join(", ")); process.exit(0); }
  const b = synth(a[0], { dur: opt("dur"), gain: opt("gain", 1), pitch: opt("pitch", 1) });
  if (!b) { console.error(`unknown sound "${a[0]}". ${NAMES.join(", ")}`); process.exit(1); }
  writeWav(a[1] || `${a[0]}.wav`, b.L, b.R); console.log("wrote", a[1] || `${a[0]}.wav`);
}
