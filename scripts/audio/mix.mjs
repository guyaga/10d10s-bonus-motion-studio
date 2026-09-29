#!/usr/bin/env node
// Mix a film's soundtrack from ONE timeline: narration + music ducked under the voice + SFX at event times.
//   node mix.mjs <timeline.json> [out.wav]            (default out: audio/mix.wav next to the timeline)
//   options: --music audio/music.mp3  --music-db -10  --duck 0.36  --sfx-db -4  --sfx-dir audio/sfx
//            --silence 90.4-92.1,101-102.7  --no-synth  --dur 25  --out audio/mix.wav
// Everything the options set can live in the timeline instead (the timeline wins over nothing, the CLI wins over the timeline):
//   total                         film length (s)
//   vo:    [{file, t0, gain_db?, words?:[{w,t0,t1}]}]     narration clips (words optional, relative to the clip)
//   ev:    [{t, type, gain?, pitch?, dur?, pre?}]           SFX events (also "events"/"EV"); type "none" = silent marker
//   music: "path" | {file, db?, style?, sections?:[...]}   the same object eleven.mjs reads to COMPOSE the score
//   silence: [[from, to], ...] or ["from-to", ...]          designed silences: music + SFX muted, voice kept
//   mix:   {musicDb: -10, duck: 0.36, sfxDb: -4}
// Gain staging is voice-first (lab lesson: peak-normalising the whole mix let big hits bury the voice):
//   every VO clip is levelled to the same speech loudness; music sits musicDb below the voice; each SFX is peak-levelled
//   then scaled by its own gain; a soft limiter catches peaks. Master afterwards with mux.mjs (loudnorm -14 LUFS).
// It WARNS when a loud SFX (gain >= 0.6) lands on speech, because that masks words: a hit on "עשרים" turned
// "129" into "189" in the final mix of a lab short while every VO line had passed its own check.
// SFX lookup per event type: audio/sfx/<type>.wav|mp3|ogg (real sounds, e.g. ElevenLabs) -> procedural sfx.mjs -> skip.
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";
import { SR, synth, writeWav } from "./sfx.mjs";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; }, flag = (k) => a.includes("--" + k);
if (!a[0] || a[0].startsWith("--")) { console.error("usage: node mix.mjs timeline.json [out.wav] [--music-db -10 --duck 0.36 --sfx-db -4]"); process.exit(1); }
const base = path.dirname(path.resolve(a[0])), J = JSON.parse(fs.readFileSync(a[0], "utf8")), MX = J.mix || {};
const DUR = +opt("dur", J.total ?? J.dur), EV = J.ev || J.events || J.EV || [], VO = J.vo || [];
const N = Math.ceil((DUR + 0.3) * SR), rel = (p) => (path.isAbsolute(p) ? p : path.join(base, p));
const db = (x) => Math.pow(10, x / 20);
const out = { vo: [new Float32Array(N), new Float32Array(N)], mu: [new Float32Array(N), new Float32Array(N)], fx: [new Float32Array(N), new Float32Array(N)] };

function load(file) { // decode anything ffmpeg reads -> stereo float32 @48k
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
  if (r.status) throw new Error("ffmpeg could not read " + file);
  const f = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4), n = f.length / 2, L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) { L[i] = f[2 * i]; R[i] = f[2 * i + 1]; } return { L, R };
}
function add(bus, b, t, g = 1) { const s = Math.round(t * SR); for (let i = 0; i < b.L.length; i++) { const j = s + i; if (j < 0 || j >= N) continue; bus[0][j] += b.L[i] * g; bus[1][j] += b.R[i] * g; } }
// loudness of the ACTIVE part (gated at -45 dBFS) so pauses don't drag the level down
function activeRms(b) { let s = 0, n = 0; for (let i = 0; i < b.L.length; i++) { const v = (Math.abs(b.L[i]) + Math.abs(b.R[i])) / 2; if (v > 0.0056) { s += v * v; n++; } } return n ? Math.sqrt(s / n) : 1e-4; }
function peak(b) { let p = 1e-6; for (let i = 0; i < b.L.length; i++) p = Math.max(p, Math.abs(b.L[i]), Math.abs(b.R[i])); return p; }
const SPEECH = db(-20);                      // every VO clip levelled to this active RMS

// ---------- narration ----------
const voSpans = [];
for (const v of VO) {
  const b = load(rel(v.file)), g = (SPEECH / activeRms(b)) * db(v.gain_db ?? 0);
  add(out.vo, b, v.t0, g); voSpans.push({ ...v, t1: v.t0 + b.L.length / SR });
}

// ---------- SFX ----------
const sfxDir = rel(opt("sfx-dir", "audio/sfx")), sfxDb = +opt("sfx-db", MX.sfxDb ?? -4), cache = {}, missing = new Set();
for (const e of EV) {
  if (!e.type || e.type === "none") continue;
  let b = cache[e.type];
  if (b === undefined) { const f = ["wav", "mp3", "ogg"].map((x) => path.join(sfxDir, `${e.type}.${x}`)).find((p) => fs.existsSync(p)); b = cache[e.type] = f ? load(f) : null; }
  const buf = b || (flag("no-synth") ? null : synth(e.type, { pitch: e.pitch, dur: e.dur, seed: Math.round(e.t * 100) }));
  if (!buf) { missing.add(e.type); continue; }
  add(out.fx, buf, e.t - (e.pre || 0), (0.7 / peak(buf)) * (e.gain ?? 1) * db(sfxDb));
}

// ---------- music + ducking ----------
const mcfg = typeof J.music === "string" ? { file: J.music } : Array.isArray(J.music) ? {} : J.music || {};
let mfile = opt("music", mcfg.file || (fs.existsSync(rel("audio/music.mp3")) ? "audio/music.mp3" : null));
if (mfile && !fs.existsSync(rel(mfile))) { console.warn(`[mix] music file ${mfile} not found, mixing without music`); mfile = null; }
if (mfile) {
  const m = load(rel(mfile)), mdb = +opt("music-db", mcfg.db ?? MX.musicDb ?? -10);
  const ref = VO.length ? SPEECH : db(-18);
  add(out.mu, m, 0, (ref / activeRms(m)) * db(VO.length ? mdb : 0));
  if (m.L.length / SR < DUR - 0.5) console.warn(`[mix] music is ${(m.L.length / SR).toFixed(1)} s but the film is ${DUR} s: the end will be quiet (generate +2 s, eleven.mjs does)`);
  const duck = +opt("duck", MX.duck ?? 0.36), g = new Float32Array(N).fill(1);
  for (const v of voSpans) {
    for (let i = Math.max(0, Math.round((v.t0 - 0.18) * SR)); i < Math.min(N, Math.round((v.t1 + 0.55) * SR)); i++) { const t = i / SR; const k = t < v.t0 - 0.02 ? 1 - (1 - duck) * ((t - (v.t0 - 0.18)) / 0.16) : t > v.t1 + 0.15 ? duck + (1 - duck) * ((t - v.t1 - 0.15) / 0.4) : duck; g[i] = Math.min(g[i], Math.max(duck, Math.min(1, k))); } }
  const fade = Math.round(0.6 * SR), end = Math.round(DUR * SR);   // gentle tail fade so the score doesn't cut at the last frame
  for (let i = 0; i < N; i++) { const f = i > end - fade ? Math.max(0, (end - i) / fade) : 1; out.mu[0][i] *= g[i] * f; out.mu[1][i] *= g[i] * f; }
}

// ---------- designed silences (music + SFX muted; voice kept) ----------
const sil = [...(J.silence || []), ...(opt("silence", "") || "").split(",").filter(Boolean)]
  .map((s) => (Array.isArray(s) ? s : String(s).split("-").map(Number)));
for (const [x, y] of sil) {
  for (let i = Math.round((x - 0.25) * SR); i < Math.round(y * SR) && i < N; i++) { if (i < 0) continue; const k = Math.max(0, Math.min(1, ((x - i / SR) / 0.25))); for (const bus of [out.mu, out.fx]) { bus[0][i] *= k; bus[1][i] *= k; } }
}

// ---------- masking check: loud SFX on speech ----------
const warn = [];
const speechAt = (t) => { // active voice energy in a 60 ms window
  const i0 = Math.max(0, Math.round((t - 0.03) * SR)), i1 = Math.min(N, Math.round((t + 0.03) * SR)); let s = 0;
  for (let i = i0; i < i1; i++) s += out.vo[0][i] * out.vo[0][i]; return Math.sqrt(s / Math.max(1, i1 - i0)) > SPEECH * 0.25; };
for (const e of EV) {
  if (!e.type || e.type === "none" || (e.gain ?? 1) < 0.6) continue;
  const inSil = sil.some(([x, y]) => e.t >= x - 0.25 && e.t < y); if (inSil) continue;
  const hit = [-0.15, -0.05, 0, 0.05, 0.1, 0.15].some((d) => speechAt(e.t + d)); if (!hit) continue;
  const v = voSpans.find((s) => e.t >= s.t0 - 0.15 && e.t <= s.t1 + 0.15);
  const w = v?.words?.find((x) => e.t >= v.t0 + (x.t0 ?? x.start) - 0.15 && e.t <= v.t0 + (x.t1 ?? x.end) + 0.15);
  warn.push(`  ${e.type} at ${e.t.toFixed(2)} s (gain ${e.gain ?? 1}) lands on speech${v ? ` in ${path.basename(v.file)}` : ""}${w ? ` — word "${w.w}"` : ""}: move it off the word or set gain < 0.6`);
}

// ---------- sum + soft limiter ----------
const L = new Float32Array(N), R = new Float32Array(N); let pk = 0;
const lim = (x) => (Math.abs(x) < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((Math.abs(x) - 0.7) / 0.28)));
for (let i = 0; i < N; i++) { L[i] = lim(out.vo[0][i] + out.mu[0][i] + out.fx[0][i]); R[i] = lim(out.vo[1][i] + out.mu[1][i] + out.fx[1][i]); pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); }
const posOut = a[1] && !a[1].startsWith("--") ? a[1] : null;
const o = path.resolve(posOut || rel(opt("out", "audio/mix.wav"))); fs.mkdirSync(path.dirname(o), { recursive: true }); writeWav(o, L, R);
console.log(`wrote ${o}  ${DUR}s  voice ${VO.length}  events ${EV.length}  music ${mfile ? path.basename(mfile) : "none"}  silences ${sil.length}  peak ${(20 * Math.log10(pk)).toFixed(1)} dBFS${missing.size ? "\n  no sound for: " + [...missing].join(", ") : ""}`);
if (warn.length) console.warn("[mix] WARNING — loud SFX on speech (masks words; transcribe the final mix to confirm):\n" + warn.join("\n"));
