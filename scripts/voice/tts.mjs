#!/usr/bin/env node
// Narration: one WAV per line, trimmed, measured, and (optionally) fitted to a target length.
//   node tts.mjs lines.json [--engine eleven|gemini] [--voice Charon] [--voice-id <id>] [--lang he] [--out vo] [--takes 2] [--fit 22] [--max-pause 0.35] [--timeline timeline.json] [--only L03,L05]
// Engines (model ids from references/models.json):
//   eleven  Eleven v4 (defaults.voice). The default when ELEVENLABS_API_KEY (or the old ELEVEN_API_KEY) is set. Voice: --voice-id,
//           else ELEVENLABS_VOICE_ID, else the stock voice in models.json audio.eleven_v4.default_voice. About $0.10 per 1,000 characters
//           on pay-as-you-go (plans use credits). Hebrew works on v4. A line's "tag" (e.g. "[confident]") is put in front of its text.
//   gemini  Gemini 3.8 Flash TTS (defaults.tts_free, or GEMINI_TTS_MODEL). Needs GEMINI_API_KEY; free tier, cents on paid.
// lines.json: [{ "id": "L01", "text": "…", "style": "epic manga trailer, low, confident" }, ...]  (or {"voice": "Charon", "lines": [...]})
// Output: <out>/<id>.wav (trimmed, 24 kHz mono), <out>/dur.json, and "dur" written back into lines.json.
// --fit <s>  TTS runs long (lab: +40% on a 25 s short). Recipe, in order: (1) re-take every line with a brisker delivery
//            ("brisk trailer pace, minimal pauses") and keep the shortest clean take; (2) cap internal pauses (--max-pause);
//            (3) speed up with atempo, at most 1.1x (transparent on Charon). If still long: shorten the script, don't go faster.
// --timeline writes each clip's duration into matching vo[] entries ({file:"vo/L01.wav"}), so the timeline knows real lengths.
// Hebrew voices that worked: Charon (epic, warm; won a 4-voice listening test), Sulafat (warm storyteller).
// Pronunciation: references/pronounce.json maps brand names and ambiguous Hebrew to phonetic/nikud spelling; the
// spoken form is written back as "spoken" in lines.json. A line's own "say" overrides it. --lexicon adds a file.
// After generating, run check.mjs to transcribe every line back and compare it with the script.
import { model } from "../models.mjs";
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync, spawnSync } from "node:child_process";
import { loadLexicon, toSpoken } from "./lexicon.mjs";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
if (!a[0]) { console.error("usage: node tts.mjs lines.json [--voice Charon] [--fit 22] [--timeline timeline.json]"); process.exit(1); }
import { M } from "../models.mjs";
const EKEY = process.env.ELEVENLABS_API_KEY || process.env.ELEVEN_API_KEY;
const ENGINE = opt("engine", EKEY ? "eleven" : "gemini");
const KEY = ENGINE === "eleven" ? EKEY : process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!KEY) { console.error(ENGINE === "eleven" ? "set ELEVENLABS_API_KEY (or use --engine gemini with GEMINI_API_KEY)" : "set GEMINI_API_KEY (free key at https://aistudio.google.com/apikey), or ELEVENLABS_API_KEY for Eleven v4"); process.exit(1); }
const MODEL = ENGINE === "eleven" ? model("voice") : process.env.GEMINI_TTS_MODEL || model("tts_free");
const VOICE_ID = opt("voice-id", process.env.ELEVENLABS_VOICE_ID || M.audio?.[M.defaults.voice]?.default_voice);
const lfile = path.resolve(a[0]), base = path.dirname(lfile), J = JSON.parse(fs.readFileSync(lfile, "utf8"));
const LINES = Array.isArray(J) ? J : J.lines, VOICE = opt("voice", (!Array.isArray(J) && J.voice) || "Charon");
const outDir = path.resolve(base, opt("out", "vo")); fs.mkdirSync(outDir, { recursive: true });
const LEX = loadLexicon(lfile, opt("lexicon")); // references/pronounce.json (+ ./pronounce.json, --lexicon): spoken text only
for (const l of LINES) { l.spoken = toSpoken(l.text, LEX, l); }
const only = opt("only") ? opt("only").split(",") : null, TAKES = +opt("takes", 1), FIT = opt("fit") ? +opt("fit") : null, MAXP = opt("max-pause");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tts-"));

function extract(res) {
  if (res.output_audio?.data) return res.output_audio.data;
  const blocks = [...(res.outputs || res.output || []), ...(res.steps || []).flatMap((s) => s.content || [])];
  const b = blocks.find((x) => x && x.data && (!x.type || x.type === "audio" || String(x.mime_type || "").startsWith("audio"))); return b?.data;
}
async function speakEleven(text, tag) {
  const body = { text: tag ? `${tag} ${text}` : text, model_id: MODEL, voice_settings: { stability: +opt("stability", 0.5), similarity_boost: +opt("similarity", 0.8) }, ...(opt("lang") ? { language_code: opt("lang") } : {}) };
  for (let tr = 0; tr < 4; tr++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`, { method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    if (![429, 500, 502, 503, 504].includes(r.status)) throw new Error(`Eleven TTS HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`);
    await new Promise((s) => setTimeout(s, 2000 * 2 ** tr));
  }
  throw new Error("Eleven TTS failed after retries");
}
async function speak(text, style, tag) {
  if (ENGINE === "eleven") return speakEleven(text, tag);
  const block = { type: "text", text }; if (style) block.annotations = [{ type: "speech_metadata", style }];
  const body = { model: MODEL, input: [{ type: "user_input", content: [block] }], response_format: { type: "audio", mime_type: "audio/wav", sample_rate: 24000 }, generation_config: { speech_config: [{ voice: VOICE }] } };
  for (let tr = 0; tr < 4; tr++) {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", { method: "POST", headers: { "x-goog-api-key": KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (r.ok) { const d = extract(await r.json()); if (d) return Buffer.from(d, "base64"); }
    else if (![429, 500, 502, 503, 504].includes(r.status)) throw new Error(`TTS HTTP ${r.status}: ${(await r.text()).slice(0, 300)}`);
    await new Promise((s) => setTimeout(s, 2000 * 2 ** tr));
  }
  throw new Error("TTS failed after retries");
}
const dur = (f) => +spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout.trim();
function clean(src, dst, tempo = 1) { // trim head/tail silence, optionally cap inner pauses, optionally speed up
  const f = ["silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04", "areverse", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08", "areverse"];
  if (MAXP) f.push(`silenceremove=stop_periods=-1:stop_duration=${MAXP}:stop_threshold=-45dB:stop_silence=${MAXP}`);
  if (tempo !== 1) f.push(`atempo=${tempo.toFixed(4)}`);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", src, "-af", f.join(","), "-ar", "24000", "-ac", "1", dst]);
}
async function takeLine(l, style, n) { // n takes, keep the shortest (fastest clean delivery)
  let best = null;
  for (let k = 0; k < n; k++) {
    const raw = path.join(tmp, `${l.id}_${k}.${ENGINE === "eleven" ? "mp3" : "wav"}`), cl = path.join(tmp, `${l.id}_${k}_c.wav`);
    fs.writeFileSync(raw, await speak(l.spoken, style, l.tag)); clean(raw, cl); const d = dur(cl);
    if (!best || d < best.d) best = { f: cl, raw, d };
  }
  return best;
}
const todo = LINES.filter((l) => !only || only.includes(l.id));
const got = {};
await Promise.all(todo.map(async (l) => { got[l.id] = await takeLine(l, l.style, TAKES); console.log(`${l.id}  ${got[l.id].d.toFixed(2)} s`); }));
const total = () => LINES.reduce((s, l) => s + (got[l.id]?.d ?? l.dur ?? 0), 0);
let tempo = 1;
if (FIT && total() > FIT) {
  console.log(`total ${total().toFixed(2)} s > fit ${FIT} s: re-taking with a brisker delivery (2 takes/line, keep shortest)`);
  await Promise.all(todo.map(async (l) => { const b = await takeLine(l, `${l.style ? l.style + ", " : ""}brisk trailer pace, minimal pauses between phrases`, 2); if (b.d < got[l.id].d) got[l.id] = b; }));
  console.log(`  now ${total().toFixed(2)} s`);
  if (total() > FIT) { tempo = Math.min(1.1, total() / FIT); console.log(`  atempo ${tempo.toFixed(3)}x (max 1.1)`); }
}
const D = fs.existsSync(path.join(outDir, "dur.json")) ? JSON.parse(fs.readFileSync(path.join(outDir, "dur.json"), "utf8")) : {};
for (const l of todo) { const o = path.join(outDir, `${l.id}.wav`); clean(got[l.id].raw, o, tempo); D[l.id] = +dur(o).toFixed(3); l.dur = D[l.id]; }
fs.writeFileSync(path.join(outDir, "dur.json"), JSON.stringify(D, null, 1));
fs.writeFileSync(lfile, JSON.stringify(J, null, 1));
const sum = Object.values(D).reduce((s, x) => s + x, 0);
console.log(`${ENGINE === "eleven" ? `Eleven ${MODEL}, voice ${VOICE_ID}` : `Gemini ${MODEL}, voice ${VOICE}`}: ${todo.length} line(s) -> ${outDir}  total ${sum.toFixed(2)} s${FIT ? `  (fit ${FIT} s: ${sum <= FIT + 0.05 ? "OK" : "STILL LONG — shorten the script"})` : ""}`);
if (opt("timeline")) {
  const tf = path.resolve(opt("timeline")), T = JSON.parse(fs.readFileSync(tf, "utf8")); let n = 0;
  for (const v of T.vo || []) { const id = path.basename(v.file || "", ".wav"); if (D[id] != null) { v.dur = D[id]; n++; } }
  fs.writeFileSync(tf, JSON.stringify(T, null, 1)); console.log(`timeline: wrote dur into ${n} vo entr${n === 1 ? "y" : "ies"} (place lines with t0; next line starts after t0+dur)`);
}
fs.rmSync(tmp, { recursive: true, force: true });
