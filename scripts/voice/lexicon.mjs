// Pronunciation lexicon shared by tts.mjs (what the voice SAYS) and check.mjs (how transcripts are compared).
// Sources, merged in order (later wins): <skill>/references/pronounce.json, then ./pronounce.json next to lines.json,
// then --lexicon <file>. A line's own "say" field overrides the lexicon entirely for that line.
// Why: Gemini TTS reads unpointed Hebrew by guessing (מותקן, ספרטה were fine; rare words and brand names were not),
// and reads Latin brand names with Hebrew-ish or English letters at random. Spelling them phonetically in Hebrew
// letters with nikud gives the same pronunciation every take. Titles and subtitles keep the normal spelling.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const NIKUD = /[֑-ׇ]/g;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function loadLexicon(linesFile, extra) {
  const files = [path.join(here, "..", "..", "references", "pronounce.json")];
  if (linesFile) files.push(path.join(path.dirname(path.resolve(linesFile)), "pronounce.json"));
  if (extra) files.push(path.resolve(extra));
  const lex = { latin: {}, hebrew: {} };
  for (const f of files) if (fs.existsSync(f)) { const j = JSON.parse(fs.readFileSync(f, "utf8")); Object.assign(lex.latin, j.latin || {}); Object.assign(lex.hebrew, j.hebrew || {}); }
  // longest keys first so "Claude Code" wins over "Claude"
  lex.latinKeys = Object.keys(lex.latin).sort((a, b) => b.length - a.length);
  lex.hebrewKeys = Object.keys(lex.hebrew).sort((a, b) => b.length - a.length);
  return lex;
}

/** text the TTS should read */
export function toSpoken(text, lex, line = {}) {
  if (line.say) return line.say;
  let s = String(text);
  for (const k of lex.latinKeys) {
    // Latin: not inside a longer Latin word; a Hebrew prefix written with a hyphen (ב-Claude) keeps the letter
    s = s.replace(new RegExp(`(^|[^A-Za-z])(${esc(k)})(?![A-Za-z])`, "gi"), (m, pre) => pre + lex.latin[k]);
  }
  s = s.replace(/([בלמהושכ])-(?=[א-ת])/g, "$1"); // "ב-קְלוֹד" -> "בקְלוֹד" (the hyphen is a writing convention only)
  for (const k of lex.hebrewKeys) {
    // whole Hebrew word, optionally with one prefix letter (ו/ה/ב/ל/מ/ש/כ), not followed by more Hebrew letters
    s = s.replace(new RegExp(`(^|[^\\u05D0-\\u05EA\\u0591-\\u05C7])([ובלמהשכ]?)${esc(k)}(?![\\u05D0-\\u05EA])`, "g"), (m, pre, pfx) => pre + pfx + lex.hebrew[k]);
  }
  return s;
}

/** alias table for check.mjs: Latin words/phrases -> the Hebrew spelling a transcriber may write instead (no nikud) */
export function aliasPairs(lex) {
  return lex.latinKeys.map((k) => [k.toLowerCase(), lex.latin[k].replace(NIKUD, "").replace(/-/g, " ")]);
}
