#!/usr/bin/env node
// Optional upgrade: real SFX + a scored music bed from ElevenLabs (needs ELEVENLABS_API_KEY; the old name ELEVEN_API_KEY still works).
// This is what lifted the Sparta manga film's sound above the math synth. Files land where mix.mjs looks first.
//   node eleven.mjs sfx  <name> "<description>" [--dur 1.5] [--dir audio/sfx]     -> audio/sfx/<name>.mp3
//   node eleven.mjs sfx-set sfx.json [--dir audio/sfx]                               {name: ["description", seconds]}
//   node eleven.mjs music timeline.json [--out <music.file or audio/music.mp3>] [--tail 2]
// Music reads timeline.music = {file, style, sections:[{name, from, to, style}]} — the SAME object mix.mjs reads,
// so one timeline both composes and mixes the score. (A bare array of sections is still accepted.)
// Sections are cut to the scene boundaries so builds and drops land on the edit. The API refuses sections under 3 s,
// so short ones are merged into their neighbour automatically. The last section gets --tail extra seconds (default 2)
// because generated scores tend to fade early; mix.mjs trims and fades the tail to the film length.
import { model } from "../models.mjs";
import fs from "node:fs"; import path from "node:path";
const KEY = process.env.ELEVENLABS_API_KEY || process.env.ELEVEN_API_KEY;
if (!KEY) { console.error("set ELEVENLABS_API_KEY (or use the procedural sfx.mjs, no key needed)"); process.exit(1); }
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
async function sfx(name, text, dur, dir) {
  const o = path.join(dir, `${name}.mp3`); if (fs.existsSync(o)) return console.log("exists", o);
  const r = await fetch("https://api.elevenlabs.io/v1/sound-generation", { method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json" }, body: JSON.stringify({ text, duration_seconds: dur, prompt_influence: 0.6, model_id: model("sfx") }) });
  if (!r.ok) return console.error(name, "ERR", r.status, (await r.text()).slice(0, 200));
  fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(o, Buffer.from(await r.arrayBuffer())); console.log("sfx", o);
}
/** merge sections shorter than `min` seconds into a neighbour (the API minimum is 3000 ms) */
export function mergeShort(sections, min = 3) {
  const s = sections.map((x) => ({ ...x }));
  for (let i = 0; i < s.length; i++) {
    if (s.length === 1 || s[i].to - s[i].from >= min) continue;
    const j = i === s.length - 1 ? i - 1 : (i > 0 && s[i - 1].to - s[i - 1].from < s[i + 1].to - s[i + 1].from ? i - 1 : i + 1);
    const lo = Math.min(i, j), hi = Math.max(i, j);
    s.splice(lo, 2, { name: `${s[lo].name}+${s[hi].name}`, from: s[lo].from, to: s[hi].to, style: `${s[lo].style}, then ${s[hi].style}` });
    i = -1; // re-scan
  }
  return s;
}
const dir = opt("dir", "audio/sfx");
if (a[0] === "sfx") await sfx(a[1], a[2], +opt("dur", 1.5), dir);
else if (a[0] === "sfx-set") { const S = Object.entries(JSON.parse(fs.readFileSync(a[1], "utf8"))); for (let i = 0; i < S.length; i += 3) await Promise.all(S.slice(i, i + 3).map(([n, [t, d]]) => sfx(n, t, d, dir))); }
else if (a[0] === "music") {
  const TL = JSON.parse(fs.readFileSync(a[1], "utf8")), M = Array.isArray(TL.music) ? { sections: TL.music } : TL.music || {};
  if (!M.sections?.length) { console.error('timeline.music.sections must be [{name, from, to, style}] (music: {file, style, sections})'); process.exit(1); }
  const secs = mergeShort(M.sections), tail = +opt("tail", 2); secs[secs.length - 1].to += tail;
  if (secs.length !== M.sections.length) console.log(`merged ${M.sections.length - secs.length} section(s) shorter than 3 s`);
  const style = M.style || TL.musicStyle || "epic cinematic anime trailer score, Japanese taiko drums, orchestral, instrumental, powerful low end";
  // music_v2 / music_v2_5 take a plan of chunks (each 3-120 s; the first chunk's styles set the genre). music_v1 is removed on 31.01.2027.
  const g = style.split(", ").filter(Boolean), neg = ["vocals", "lyrics", "singing", "fade out"];
  const body = { model_id: model("music"), composition_plan: { chunks: secs.map((m, i) => ({
    text: `[${m.name || `Part ${i + 1}`}]`, duration_ms: Math.round((m.to - m.from) * 1000),
    positive_styles: [...(i === 0 ? g : []), ...String(m.style || "").split(", ").filter(Boolean), "instrumental", ...(i === 0 ? ["great production quality"] : [])],
    negative_styles: neg })) } };
  const r = await fetch("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192", { method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) { console.error("ERR", r.status, (await r.text()).slice(0, 600)); process.exit(1); }
  const o = path.resolve(path.dirname(path.resolve(a[1])), opt("out", M.file || "audio/music.mp3"));
  fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, Buffer.from(await r.arrayBuffer())); console.log("music", o, `(${secs.length} sections, +${tail}s tail)`);
} else console.error("usage: node eleven.mjs sfx|sfx-set|music ...");
