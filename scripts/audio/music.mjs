#!/usr/bin/env node
// motion-studio no-API music: a short original score from math, by genre preset. For catalog samples and drafts when
// there is no ElevenLabs key. Everything is generated (generic progressions, seeded patterns) — no melodies from
// existing songs. Honest limit: it reads as a good synth demo, not a band; real stems win for finished films.
//
//   node music.mjs --preset swing --bpm 150 --dur 9.5 --out audio/music.wav
//   node music.mjs --preset lofi --dur 8 --hits 2.0,4.1,6.9 --stops 4.0:0.6 --sections 0:0.6,1.5:1,7.4:0.4 --out m.wav
//   --preset  lofi | swing | synthwave | taiko | acoustic | piano | strings (3/4 waltz) | festive | noir (minor swing)
//   --key  root MIDI note (default per preset)
//   --hits    comma list of seconds: accent (drum hit + chord stab) on those frames, e.g. title slams
//   --stops   start:len pairs: stop-time silences (the band drops out; a hit usually follows)
//   --sections time:energy pairs (energy 0..1): intro/build/break/outro shaping; default ramps in and holds
//   --tail    seconds of natural decay after --dur (default 0.8)
//   import { score } from "./music.mjs" → { L, R } Float32Arrays at 48 kHz (then writeWav from sfx.mjs)
// Tip: read the same timeline your page uses and pass its event times as --hits so music lands on the picture.
import { SR, writeWav } from "./sfx.mjs";
import { fileURLToPath } from "node:url";

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const rngOf = (seed) => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };

// progressions as scale degrees in semitones from the root (triads/7ths), one chord per bar
const PRESETS = {
  lofi:      { bpm: 82,  key: 57, swing: 0.58, prog: [[0, 3, 7, 10], [5, 8, 12, 15], [-2, 2, 5, 9], [3, 7, 10, 14]], drums: "boom-bap", bass: "sub", pad: "epiano", lead: false, vinyl: true },
  swing:     { bpm: 150, key: 53, swing: 0.66, prog: [[0, 4, 7, 10], [5, 9, 12, 15], [2, 5, 9, 12], [7, 11, 14, 17]], drums: "swing", bass: "walking", pad: "brass", lead: false, vinyl: false },
  synthwave: { bpm: 104, key: 57, swing: 0.5,  prog: [[0, 3, 7], [-4, 0, 3], [-7, -3, 0], [-2, 2, 5]], drums: "gated", bass: "octave", pad: "saw", lead: true, vinyl: false },
  taiko:     { bpm: 96,  key: 45, swing: 0.5,  prog: [[0, 7, 12], [0, 7, 12], [-2, 5, 10], [-4, 3, 8]], drums: "taiko", bass: "drone", pad: "lowbrass", lead: false, vinyl: false },
  acoustic:  { bpm: 92,  key: 60, swing: 0.5,  prog: [[0, 4, 7], [-5, -1, 2], [-3, 0, 4], [-7, -3, 0]], drums: "shaker", bass: "pluck", pad: "marimba", lead: false, vinyl: false },
  // batch 2: styles named these and the library had nothing close
  piano:     { bpm: 76,  key: 60, swing: 0.5,  prog: [[0, 4, 7, 11], [-3, 0, 4, 7], [5, 9, 12, 16], [-5, -1, 2, 7]], drums: "none", bass: "none", pad: "piano", lead: false, vinyl: false },
  strings:   { bpm: 138, key: 62, swing: 0.5, meter: 3, prog: [[0, 4, 7], [5, 9, 12], [-5, -1, 2], [0, 4, 7]], drums: "none", bass: "pizz", pad: "strings", lead: false, vinyl: false }, // 3/4 waltz
  festive:   { bpm: 118, key: 62, swing: 0.5,  prog: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]], drums: "frame", bass: "pluck", pad: "pluckarp", lead: false, vinyl: false },
  noir:      { bpm: 108, key: 50, swing: 0.64, prog: [[2, 5, 8, 12], [7, 11, 14, 17], [0, 3, 7, 10], [0, 3, 7, 10]], walk: [0, 3, 7, 8], drums: "brushes", bass: "walking", pad: "epiano", lead: false, vinyl: false },
};

// ---------- voices ----------
function add(buf, i0, sig, pan = 0) { const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
  for (let k = 0; k < sig.length; k++) { const i = i0 + k; if (i < 0 || i >= buf.L.length) continue; buf.L[i] += sig[k] * gl; buf.R[i] += sig[k] * gr; } }
function env(n, a, d, s, r, len) { const e = new Float32Array(n), A = a * SR, D = d * SR, L = len * SR, R = r * SR;
  for (let i = 0; i < n; i++) e[i] = i < A ? i / A : i < A + D ? 1 - (1 - s) * (i - A) / D : i < L ? s : Math.max(0, s * (1 - (i - L) / R)); return e; }
function osc(type, f, dur, { a = 0.005, d = 0.1, s = 0.6, r = 0.15, detune = 0, cutoff = 0, amp = 0.2 } = {}) {
  const n = Math.floor((dur + r) * SR), out = new Float32Array(n), e = env(n, a, d, s, r, dur); let ph = 0, ph2 = 0, lp = 0;
  const k = cutoff ? 1 - Math.exp((-2 * Math.PI * cutoff) / SR) : 1;
  for (let i = 0; i < n; i++) { ph += f / SR; ph2 += (f * (1 + detune)) / SR; let v;
    if (type === "sine") v = Math.sin(2 * Math.PI * ph);
    else if (type === "tri") v = 4 * Math.abs((ph % 1) - 0.5) - 1;
    else if (type === "saw") v = ((ph % 1) * 2 - 1 + ((ph2 % 1) * 2 - 1)) * 0.5;
    else v = (ph % 1 < 0.5 ? 1 : -1) * 0.6;
    lp += k * (v - lp); out[i] = lp * e[i] * amp; }
  return out; }
function pluck(f, dur, amp = 0.3, damp = 0.996) { // Karplus–Strong
  const N = Math.max(2, Math.round(SR / f)), n = Math.floor(dur * SR), out = new Float32Array(n), line = new Float32Array(N), r = rngOf(Math.round(f * 97));
  for (let i = 0; i < N; i++) line[i] = r() * 2 - 1; let p = 0;
  for (let i = 0; i < n; i++) { const nx = (p + 1) % N, v = damp * 0.5 * (line[p] + line[nx]); out[i] = line[p] * amp; line[p] = v; p = nx; } return out; }
function fmBell(f, dur, amp = 0.2, ratio = 3.5, index = 2) { const n = Math.floor(dur * SR), out = new Float32Array(n);
  for (let i = 0; i < n; i++) { const t = i / SR, e = Math.exp(-t * 3.2); out[i] = Math.sin(2 * Math.PI * f * t + index * e * Math.sin(2 * Math.PI * f * ratio * t)) * e * amp; } return out; }
function noise(dur, amp, decay, hp = 0, seed = 1) { const n = Math.floor(dur * SR), out = new Float32Array(n), r = rngOf(seed); let lp = 0, prev = 0;
  for (let i = 0; i < n; i++) { const w = r() * 2 - 1; let v = w; if (hp) { lp += 0.2 * (w - lp); v = w - lp; } out[i] = v * Math.exp(-(i / SR) * decay) * amp; prev = v; } return out; }
function kick(amp = 0.9, deep = 1) { const n = Math.floor(0.45 * SR), out = new Float32Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, f = 45 * deep + 110 * Math.exp(-t * 28); ph += f / SR; out[i] = Math.sin(2 * Math.PI * ph) * Math.exp(-t * 7) * amp; } return out; }
// piano: inharmonic partials + a short hammer tick (batch 2, M-07)
function piano(f, dur, amp = 0.16) { const n = Math.floor((dur + 0.6) * SR), out = new Float32Array(n), B = 0.0004, r = rngOf(Math.round(f));
  for (let i = 0; i < n; i++) { const t = i / SR; let v = 0; for (let h = 1; h <= 6; h++) { const fh = f * h * Math.sqrt(1 + B * h * h); v += Math.sin(2 * Math.PI * fh * t) * Math.exp(-t * (1.2 + h * 0.9)) / h; }
    out[i] = (v + (t < 0.01 ? (r() * 2 - 1) * 0.3 * (1 - t / 0.01) : 0)) * amp * Math.min(1, i / 30); } return out; }
// bowed string pad: detuned saws, slow attack, gentle vibrato, low-passed (batch 2, M-10)
function bowed(f, dur, amp = 0.05) { const n = Math.floor((dur + 0.5) * SR), out = new Float32Array(n), e = env(n, 0.18, 0.2, 0.85, 0.45, dur), k = 1 - Math.exp((-2 * Math.PI * 1500) / SR); let ph = 0, ph2 = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, vib = 1 + 0.004 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, t / 0.4); ph += (f * vib) / SR; ph2 += (f * vib * 1.004) / SR;
    const v = ((ph % 1) * 2 - 1 + ((ph2 % 1) * 2 - 1)) * 0.5; lp += k * (v - lp); out[i] = lp * e[i] * amp; } return out; }
function frameDrum(amp = 0.6) { const n = Math.floor(0.4 * SR), out = new Float32Array(n), r = rngOf(17); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += (95 + 60 * Math.exp(-t * 30)) / SR; out[i] = (Math.sin(2 * Math.PI * ph) * 0.8 + (r() * 2 - 1) * 0.25 * Math.exp(-t * 40)) * Math.exp(-t * 9) * amp; } return out; }
function taikoHit(amp = 1) { const k = kick(amp, 0.8), s = noise(0.5, amp * 0.25, 9, 0, 7); for (let i = 0; i < s.length && i < k.length; i++) k[i] += s[i] * 0.6; return k; }

// ---------- score ----------
export function score({ preset = "lofi", bpm, key, dur = 8, hits = [], stops = [], sections = null, tail = 0.8, seed = 11 } = {}) {
  const P = PRESETS[preset]; if (!P) throw new Error("unknown preset " + preset + " (" + Object.keys(PRESETS).join(", ") + ")");
  bpm = bpm || P.bpm; key = key ?? P.key;
  const M = P.meter || 4, beat = 60 / bpm, bar = beat * M, total = dur + tail, n = Math.floor(total * SR), buf = { L: new Float32Array(n), R: new Float32Array(n) }, rnd = rngOf(seed);
  const secs = sections || [[0, 0.55], [Math.min(1.5, dur * 0.2), 1], [Math.max(0, dur - 1.2), 0.7]];
  const energy = (t) => { let e = secs[0][1]; for (const [st, en] of secs) if (t >= st) e = en; return e; };
  const stopped = (t) => stops.some(([s, l]) => t >= s && t < s + l);
  const sw = (b) => (b % 1 === 0.5 ? P.swing - 0.5 : 0) * beat; // swing the off-beat 8ths
  const at = (t, sig, pan = 0, g = 1) => { if (t >= dur || stopped(t)) return; const e = energy(t) * g; if (e <= 0) return; const s2 = e === 1 ? sig : sig.map((v) => v * e); add(buf, Math.floor(t * SR), s2, pan); };
  const bars = Math.ceil(dur / bar) + 1;
  for (let b = 0; b < bars; b++) {
    const t0 = b * bar, ch = P.prog[b % P.prog.length].map((d) => key + d);
    // pad / chords
    if (P.pad === "epiano") ch.forEach((m, j) => at(t0 + j * 0.012, fmBell(hz(m + 12), bar * 0.95, 0.07, 1, 1.2), (j - 1.5) * 0.3));
    if (P.pad === "saw") ch.forEach((m, j) => at(t0, osc("saw", hz(m + 12), bar * 0.98, { a: 0.25, s: 0.8, r: 0.4, detune: 0.006, cutoff: 1800, amp: 0.05 }), (j - 1) * 0.4));
    if (P.pad === "lowbrass") ch.forEach((m, j) => at(t0, osc("saw", hz(m), bar * 0.98, { a: 0.4, s: 0.9, r: 0.5, detune: 0.004, cutoff: 700, amp: 0.07 }), (j - 1) * 0.3));
    if (P.pad === "marimba") for (let q = 0; q < 8; q++) { const m = ch[(q * 2 + (q > 3 ? 1 : 0)) % ch.length] + 12; at(t0 + q * beat / 2 + sw(q / 2), fmBell(hz(m), 0.6, 0.12, 4, 1.4), (q % 2 ? 0.3 : -0.3)); }
    if (P.pad === "brass") for (const q of [0.5, 1.5, 2.5, 3.5]) ch.forEach((m, j) => at(t0 + q * beat + sw(q % 1 ? q : 0), osc("saw", hz(m + 12), beat * 0.35, { a: 0.01, d: 0.08, s: 0.5, r: 0.08, detune: 0.008, cutoff: 2400, amp: 0.045 }), (j - 1.5) * 0.35));
    if (P.pad === "piano") { // sparse broken chord: bass note, then the chord tones rolled up
      at(t0, piano(hz(ch[0] - 12), bar * 0.9, 0.2), -0.2);
      ch.forEach((m, j) => at(t0 + beat * (1 + j * 0.5), piano(hz(m + (j === ch.length - 1 ? 12 : 0)), bar * 0.7, 0.12), (j - 1.5) * 0.25)); }
    if (P.pad === "strings") ch.forEach((m, j) => at(t0, bowed(hz(m + (j ? 0 : 12)), bar * 0.98, 0.045), (j - 1) * 0.4));
    if (P.pad === "pluckarp") for (let e8 = 0; e8 < M * 2; e8++) at(t0 + e8 * beat / 2, pluck(hz(ch[e8 % ch.length] + 12 + (e8 % 4 === 3 ? 12 : 0)), beat, 0.14, 0.993), e8 % 2 ? 0.35 : -0.35);
    // bass
    for (let q = 0; q < M; q++) {
      const t = t0 + q * beat, root = ch[0] - 12;
      if (P.bass === "walking") at(t, pluck(hz(root - 12 + (P.walk || [0, 4, 7, 9])[q % 4]), beat * 0.95, 0.35, 0.994), -0.1);
      if (P.bass === "pizz") { if (q === 0) at(t, pluck(hz(root - 12), beat * 1.4, 0.35, 0.99)); else ch.slice(1).forEach((m, j) => at(t, pluck(hz(m), beat * 0.6, 0.12, 0.985), (j - 0.5) * 0.5)); }
      if (P.bass === "sub" && (q === 0 || q === 2)) at(t, osc("sine", hz(root - 12), beat * 1.6, { a: 0.01, s: 0.8, r: 0.2, amp: 0.3 }));
      if (P.bass === "octave") for (const h of [0, 0.5]) at(t + h * beat, osc("saw", hz(root - 12 + (h ? 12 : 0)), beat * 0.4, { a: 0.005, s: 0.7, r: 0.05, cutoff: 900, amp: 0.12 }));
      if (P.bass === "pluck" && q % 2 === 0) at(t, pluck(hz(root - 12), beat * 1.8, 0.3, 0.995));
      if (P.bass === "drone" && q === 0) at(t, osc("saw", hz(root - 12), bar, { a: 0.6, s: 1, r: 0.6, cutoff: 260, amp: 0.2 }));
    }
    // drums
    for (let s16 = 0; s16 < M * 4; s16++) {
      if (P.drums === "frame") { const t = t0 + (s16 / 4) * beat; if (s16 === 0 || s16 === 6 || s16 === 8) at(t, frameDrum(s16 === 0 ? 0.7 : 0.5)); if (s16 % 2 === 1) at(t, noise(0.05, 0.05, 45, 1, s16 + 3), 0.3); continue; }
      if (P.drums === "brushes") { const t = t0 + (s16 / 4) * beat + (s16 % 4 === 2 ? sw(0.5) : 0); if (s16 % 4 === 0) at(t, noise(0.22, 0.05, 9, 1, s16 + 21), -0.2); if (s16 % 8 === 4) at(t, noise(0.12, 0.09, 20, 1, s16), 0.2); if (s16 % 16 === 0) at(t, kick(0.35)); continue; }
      if (P.drums === "none") break;
      const q = s16 / 4, t = t0 + q * beat + (s16 % 2 ? sw(0.5) * 0 : 0) + (s16 % 4 === 2 ? sw(0.5) : 0);
      if (P.drums === "boom-bap") { if (s16 === 0 || s16 === 10) at(t, kick(0.7)); if (s16 === 4 || s16 === 12) at(t, noise(0.18, 0.35, 18, 1, s16)); if (s16 % 2 === 0) at(t, noise(0.05, 0.06, 60, 1, s16 + 5), 0.3); }
      if (P.drums === "swing") { if (s16 % 8 === 0) at(t, kick(0.45)); if (s16 === 4 || s16 === 12) at(t, noise(0.12, 0.18, 22, 1, s16)); if (s16 % 4 === 0 || s16 % 4 === 2) at(t, noise(0.09, 0.07, 28, 1, s16 + 9), 0.35); }
      if (P.drums === "gated") { if (s16 % 4 === 0) at(t, kick(0.8)); if (s16 === 4 || s16 === 12) at(t, noise(0.22, 0.35, 10, 1, s16)); if (s16 % 2 === 1) at(t, noise(0.04, 0.05, 80, 1, s16), -0.3); }
      if (P.drums === "taiko") { if (s16 === 0 || s16 === 6 || s16 === 8) at(t, taikoHit(s16 === 0 ? 1 : 0.7)); if (s16 === 12 || s16 === 14) at(t, taikoHit(0.5), 0.2); }
      if (P.drums === "shaker") { if (s16 % 2 === 0) at(t, noise(0.06, 0.05 + (s16 % 4 === 0 ? 0.02 : 0), 40, 1, s16), 0.25); }
    }
    // lead (synthwave): a seeded arpeggio, not a borrowed melody
    if (P.lead) for (let e8 = 0; e8 < 8; e8++) { const m = ch[Math.floor(rnd() * ch.length)] + 24; if (rnd() < 0.7) at(t0 + e8 * beat / 2, osc("square", hz(m), beat * 0.4, { a: 0.005, s: 0.4, r: 0.1, cutoff: 3000, amp: 0.035 }), 0.2); }
  }
  // stop-time: the whole band drops out (ringing pads and plucks too) with 20 ms fades; accents below still land
  for (const [s, l] of stops) { const a = Math.floor(s * SR), b = Math.floor((s + l) * SR), f = Math.floor(0.02 * SR);
    for (let i = Math.max(0, a - f); i < Math.min(n, b + f); i++) { const g = i < a ? (a - i) / f : i >= b ? (i - b) / f : 0; buf.L[i] *= g; buf.R[i] *= g; } }
  // accents on the picture's events: drum hit + chord stab (these ignore energy shaping)
  for (const h of hits) { const ch = P.prog[Math.floor(h / bar) % P.prog.length].map((d) => key + d);
    add(buf, Math.floor(h * SR), P.drums === "taiko" ? taikoHit(1) : kick(0.8));
    ch.forEach((m, j) => add(buf, Math.floor(h * SR), osc("saw", hz(m + 12), 0.35, { a: 0.004, d: 0.15, s: 0.3, r: 0.25, detune: 0.01, cutoff: 3000, amp: 0.06 }), (j - 1) * 0.4)); }
  // vinyl crackle for lo-fi
  if (P.vinyl) { const c = noise(total, 0.012, 0, 1, 99); const r = rngOf(3); for (let i = 0; i < c.length; i += 1) if (r() < 0.0004) c[i] += (r() - 0.5) * 0.3; add(buf, 0, c); }
  // fade the tail, soft-clip, normalise to about -1 dBFS peak (mux.mjs sets the final loudness)
  const fadeN = Math.floor(Math.min(1.2, total * 0.2) * SR);
  for (let i = 0; i < n; i++) { const f = i > n - fadeN ? (n - i) / fadeN : 1; buf.L[i] = Math.tanh(buf.L[i] * 1.2) * f; buf.R[i] = Math.tanh(buf.R[i] * 1.2) * f; }
  let pk = 1e-6; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(buf.L[i]), Math.abs(buf.R[i]));
  const g = 0.89 / pk; for (let i = 0; i < n; i++) { buf.L[i] *= g; buf.R[i] *= g; }
  return buf;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
  if (a.includes("--list")) { console.log(Object.entries(PRESETS).map(([k, p]) => `${k.padEnd(10)} ${p.bpm} bpm`).join("\n")); process.exit(0); }
  const nums = (s) => (s ? s.split(",").map(Number).filter((x) => !isNaN(x)) : []);
  const pairs = (s) => (s ? s.split(",").map((x) => x.split(":").map(Number)) : null);
  const b = score({ preset: opt("preset", "lofi"), bpm: opt("bpm") ? +opt("bpm") : undefined, key: opt("key") ? +opt("key") : undefined, dur: +opt("dur", 8),
    hits: nums(opt("hits")), stops: pairs(opt("stops")) || [], sections: pairs(opt("sections")), tail: +opt("tail", 0.8), seed: +opt("seed", 11) });
  const out = opt("out", "music.wav"); writeWav(out, b.L, b.R); console.log("wrote", out, (b.L.length / SR).toFixed(2) + " s");
}
