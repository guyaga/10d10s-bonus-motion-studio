#!/usr/bin/env node
// Transcribe-back checks: every VO line, AND the final mix (SFX can mask words only there).
//   node check.mjs lines.json [--dir vo] [--only L03] [--write-words timeline.json]      per-line check
//   node check.mjs --mix film.mp4 --script lines.json [--from 17 --to 25]                   final-mix check (whole film or a window)
//   options: --engine gemini|whisper (default gemini if GEMINI_API_KEY is set)  --lang he|en  --model small|large-v3 (whisper)
// Gemini (gemini-helium) needs no download and was reliable for match/mismatch in every lab short; its word onsets are
// loose (±0.2 s). faster-whisper (pip install faster-whisper; large-v3 ≈ 3 GB for Hebrew) gives tighter word timings.
// Exit code 2 if anything mismatches, so it can gate a delivery. Numbers and the last line (the CTA) are called out
// separately: a masked "עשרים" turned the price 129 into 189 in a lab short's final mix.
import { model } from "../models.mjs";
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { execFileSync, spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const here = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = opt("engine", process.env.GEMINI_API_KEY ? "gemini" : "whisper"), LANG = opt("lang", "he");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
// Transcribers write brand names in Latin ("ב-Claude Code") where the script has Hebrew ("בקלוד קוד"); both are the
// same spoken words, so map Latin brand names to their Hebrew spelling and re-attach one-letter Hebrew prefixes.
import { loadLexicon, aliasPairs } from "./lexicon.mjs";
const LEX = loadLexicon(opt("script") || (a[0] && !a[0].startsWith("--") ? a[0] : null), opt("lexicon"));
// Latin brand phrases (from references/pronounce.json) -> the Hebrew spelling a transcriber may use instead, longest first.
const PHRASES = [...aliasPairs(LEX), ["chatgpt", "צאט גיפיטי"], ["sparta", "ספרטה"]].sort((x, y) => y[0].length - x[0].length);
const escRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const norm = (s) => { let t = String(s).replace(/<[^>]+>/g, "").replace(/[֑-ׇ]/g, "").toLowerCase();
  for (const [k, v] of PHRASES) t = t.replace(new RegExp(`(^|[^a-z])${escRe(k)}(?![a-z])`, "g"), `$1 ${v} `);
  return t.replace(/[.,!?;:"'״׳()\[\]–—\-…]/g, " ").replace(/\s+/g, " ").trim()
    .replace(/(^| )([בלמהושכ]) (?=\S)/g, "$1$2"); };
// transliterated brand names come back in slightly different Hebrew spellings (פליירייט / פלייררייט): treat two words as
// equal when they match after dropping the vowel letters א/ו/י and apostrophes, or differ by one letter (words of 5+ letters)
const skel = (w) => w.replace(/[אוי'"]/g, "");
const lev1 = (x, y) => { if (Math.abs(x.length - y.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < x.length && j < y.length) { if (x[i] === y[j]) { i++; j++; continue; } if (++d > 1) return false; if (x.length > y.length) i++; else if (y.length > x.length) j++; else { i++; j++; } } return d + (x.length - i) + (y.length - j) <= 1; };
const same = (x, y) => x === y || (skel(x) === skel(y) && skel(x).length >= 2) || (x.length >= 5 && y.length >= 5 && lev1(x, y));
const nums = (s) => (String(s).match(/\d[\d,.]*/g) || []).map((x) => x.replace(/[,.]$/, "").replace(/,/g, ""));
const wantNums = (l) => [...[].concat(l.num ?? []).map(String), ...nums(l.text)];   // lines.json: "num": "129" when the number is written in words
function toWav(src, from, to) { const o = path.join(tmp, `a${Math.random().toString(36).slice(2)}.wav`); execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...(from != null ? ["-ss", String(from)] : []), ...(to != null ? ["-to", String(to)] : []), "-i", src, "-ac", "1", "-ar", "16000", o]); return o; }
let ai = null;
async function transcribe(file, expected) {
  if (ENGINE === "whisper") {
    const py = process.platform === "win32" ? "python" : "python3";
    const r = spawnSync(py, [path.join(here, "..", "footage", "transcribe.py"), file, "--model", opt("model", LANG === "he" ? "large-v3" : "small"), "--lang", LANG], { encoding: "utf8", maxBuffer: 1 << 26, env: { ...process.env, PYTHONIOENCODING: "utf-8" } });
    if (r.status) throw new Error("faster-whisper failed: " + (r.stderr || "").slice(-400));
    const j = JSON.parse(r.stdout); return { heard: j.text, numbers: nums(j.text), words: j.words.map((w) => ({ w: w.w, t0: w.start, t1: w.end })) };
  }
  if (!ai) { const { GoogleGenAI } = await import("@google/genai"); ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }); }
  const r = await ai.models.generateContent({ model: opt("gemini-model", model("vision")), contents: [{ role: "user", parts: [
    { inlineData: { mimeType: "audio/wav", data: fs.readFileSync(file).toString("base64") } },
    { text: `Transcribe this ${LANG === "he" ? "Hebrew" : "English"} narration EXACTLY as spoken (${LANG === "he" ? "Hebrew script; keep Latin words like AI, ChatGPT, Claude in Latin" : "plain text"}). Keep numbers exactly as SPOKEN in "heard" (words, not digits), and ALSO list every spoken number as digits in "numbers" (e.g. heard "מאה עשרים ותשע" -> numbers ["129"]). Ignore music and sound effects. Reply JSON: {"heard":"...","numbers":["..."],"words":[{"w":"...","t0":0.0,"t1":0.3}]}` + (expected ? ` For reference only (do not copy it; report what you HEAR), the script is: "${expected}"` : "") },
  ] }], config: { responseMimeType: "application/json" } });
  return JSON.parse(r.text);
}
function compare(expected, heard) { // word-level LCS diff on normalised text
  const A = norm(expected).split(" ").filter(Boolean), B = norm(heard).split(" ").filter(Boolean);
  const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = same(A[i], B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const miss = [], extra = []; let i = 0, j = 0;
  while (i < A.length && j < B.length) { if (same(A[i], B[j])) { i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) miss.push(A[i++]); else extra.push(B[j++]); }
  miss.push(...A.slice(i)); extra.push(...B.slice(j));
  const score = A.length ? L[0][0] / A.length : 1; return { score, miss, extra };
}
let bad = 0;
if (opt("mix")) {
  const S = JSON.parse(fs.readFileSync(opt("script"), "utf8")), L = Array.isArray(S) ? S : S.lines;
  const expected = L.map((l) => l.text).join(" "), wav = toWav(opt("mix"), opt("from"), opt("to"));
  const r = await transcribe(wav, opt("from") || opt("to") ? null : expected);
  console.log(`heard (final mix${opt("from") ? ` ${opt("from")}–${opt("to") ?? "end"} s` : ""}):\n  ${r.heard}`);
  const want = L.flatMap(wantNums), got = [...(r.numbers || []).map((x) => String(x).replace(/,/g, "")), ...nums(r.heard)];
  const numMiss = want.filter((n) => !got.includes(n));
  if (!opt("from") && !opt("to")) { const c = compare(expected, r.heard); console.log(`match ${(c.score * 100).toFixed(0)}%${c.miss.length ? `  missing: ${c.miss.join(" ")}` : ""}${c.extra.length ? `  extra: ${c.extra.join(" ")}` : ""}`); if (c.score < 0.9) bad++; }
  if (want.length) { console.log(`numbers expected ${want.join(", ") || "-"}  heard ${got.join(", ") || "-"}${numMiss.length ? "  <-- MISMATCH: a number is masked or misread" : "  OK"}`); if (numMiss.length) bad++; }
  const cta = norm(L[L.length - 1].text), heardN = norm(r.heard); const ctaOk = cta.split(" ").filter((w) => w.length > 1).every((w) => heardN.includes(w));
  console.log(`last line (CTA) "${L[L.length - 1].text}": ${ctaOk ? "OK" : "NOT FULLY HEARD"}`); if (!ctaOk) bad++;
} else {
  const lf = a[0]; if (!lf || lf.startsWith("--")) { console.error("usage: node check.mjs lines.json [--dir vo]  |  node check.mjs --mix film.mp4 --script lines.json"); process.exit(1); }
  const S = JSON.parse(fs.readFileSync(lf, "utf8")), L = Array.isArray(S) ? S : S.lines, dir = path.resolve(path.dirname(path.resolve(lf)), opt("dir", "vo"));
  const only = opt("only") ? opt("only").split(",") : null, res = {};
  await Promise.all(L.filter((l) => !only || only.includes(l.id)).map(async (l) => {
    const f = path.join(dir, `${l.id}.wav`); if (!fs.existsSync(f)) { console.log(`${l.id}  MISSING ${f}`); bad++; return; }
    const r = await transcribe(toWav(f), l.text), c = compare(l.text, r.heard); res[l.id] = r.words || [];
    const gotN = [...(r.numbers || []).map((x) => String(x).replace(/,/g, "")), ...nums(r.heard)], ok = c.score >= 0.9 && wantNums(l).every((n) => gotN.includes(n)); if (!ok) bad++;
    console.log(`${l.id}  ${ok ? "MATCH" : "DIFF "} ${(c.score * 100).toFixed(0)}%  heard: ${r.heard}${c.miss.length ? `\n      missing: ${c.miss.join(" ")}` : ""}${c.extra.length ? `\n      extra: ${c.extra.join(" ")}` : ""}`);
  }));
  if (opt("write-words")) {
    const tf = path.resolve(opt("write-words")), T = JSON.parse(fs.readFileSync(tf, "utf8")); let n = 0;
    for (const v of T.vo || []) { const id = path.basename(v.file || "", ".wav"); if (res[id]) { v.words = res[id]; n++; } }
    fs.writeFileSync(tf, JSON.stringify(T, null, 1)); console.log(`timeline: wrote word timings into ${n} vo entr${n === 1 ? "y" : "ies"} (mix.mjs uses them for its masking warning)`);
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(bad ? `\n${bad} problem(s): re-take the line / move the SFX, then check again.` : "\nall checks passed");
process.exit(bad ? 2 : 0);
