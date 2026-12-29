#!/usr/bin/env node
// Burn-in subtitles that render Hebrew (and any RTL text) correctly, from the film's own timeline.
//   node subs.mjs <timeline.json> <lines.json> <in.mp4> <out.mp4> [--size 44] [--srt out.srt] [--font-dir fonts]
//   node subs.mjs --srt-in film.srt --w 1920 --h 1080 <in.mp4> <out.mp4>          (from an existing SRT)
// 9:16 defaults = Instagram Reels safe zone (1080x1920): subtitles 76 px bold, max 2 lines x ~22 Hebrew chars, box bottom at
// y≈1500 (clear of the ~420 px caption/username/audio zone), x inside 90..930 (clear of the right action column), solid box.
// Long lines are split into consecutive cues (timed by character share). Options: --size, --max-chars, --max-lines, --safe none.
// Why this exists (Sparta film, lab): libass lays a line out left-to-right unless told otherwise, so "ב-AI." became
// ".AI-ב…", commas and periods jumped sides and "ChatGPT" moved. The fix: Encoding -1 (auto base direction) AND an RLM
// (U+200F) at both ends of every visual line. Sizes are in real pixels (PlayResX/Y = the video size), not libass's
// default 288-line canvas (which made 44 px render at ~90 px).
// 9:16: the box is kept above the bottom 12% (platform UI); 16:9: it sits low and narrow so it clears most titles.
// Heebo (OFL) is downloaded once into --font-dir if it is missing.
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process";

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf("--" + k); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--")));
const RLM = "\u200f";
const probe = (f, e) => spawnSync("ffprobe", ["-v", "error", "-show_entries", e, "-of", "csv=p=0", f], { encoding: "utf8" }).stdout.trim();

let W, H, cues = [], inp, out;
if (opt("srt-in")) {
  [inp, out] = pos; W = +opt("w", 0); H = +opt("h", 0);
  const toS = (s) => { const [h, m, r] = s.trim().split(":"); return +h * 3600 + +m * 60 + +r.replace(",", "."); };
  for (const b of fs.readFileSync(opt("srt-in"), "utf8").replace(/\r/g, "").trim().split(/\n\n+/)) {
    const L = b.split("\n"); const [a, z] = L[1].split(" --> ");
    cues.push({ t0: toS(a), t1: toS(z), text: L.slice(2).join(" ").replace(/[\u202a-\u202e\u200e\u200f]/g, "") });
  }
} else {
  const [tl, ln] = pos; [inp, out] = pos.slice(2);
  const T = JSON.parse(fs.readFileSync(tl, "utf8")); W = T.w; H = T.h;
  const L = JSON.parse(fs.readFileSync(ln, "utf8")); const lines = Array.isArray(L) ? L : L.lines;
  const base = path.dirname(path.resolve(tl));
  for (const v of T.vo || []) {
    const id = path.basename(v.file).replace(/\.\w+$/, ""); const line = lines.find((l) => l.id === id); if (!line) continue;
    const dur = v.dur || +probe(path.join(base, v.file), "format=duration");
    cues.push({ t0: v.t0, t1: v.t0 + dur + 0.15, text: line.sub || line.text });
  }
}
if (!W || !H) { const [w, h] = probe(inp, "stream=width,height").split("\n")[0].split(","); W = +w; H = +h; }
const portrait = H > W;
const IG = portrait && opt("safe", "ig") !== "none";            // Instagram/TikTok/Shorts safe zone for vertical video
const size = +opt("size", portrait ? Math.round(76 * W / 1080) : 44);
const marginV = IG ? Math.round(H * 420 / 1920) : portrait ? Math.round(H * 0.13) : Math.round(H * 0.025);
const marginL = IG ? Math.round(W * 90 / 1080) : portrait ? Math.round(W * 0.08) : Math.round(W * 0.29);
const marginR = IG ? Math.round(W * 150 / 1080) : marginL;
const pad = portrait ? Math.round(size * 0.2) : 9;
// wrap: max chars per line, max lines per cue; overflow becomes the next cue (timed by its share of characters)
const MAXC = +opt("max-chars", portrait ? 22 : 60), MAXL = +opt("max-lines", 2);
function wrapLines(text) {
  // split on ordinary spaces only, so a no-break space (U+00A0) keeps a phrase like "THIS IS SPARTA" on one line
  const words = text.replace(/\\N|\n/g, " ").split(/[ \t\r\n]+/).filter(Boolean), out = []; let cur = "";
  for (const w of words) { if (cur && (cur + " " + w).length > MAXC) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur); return out;
}
{
  const split = [];
  for (const c of cues) {
    const ls = wrapLines(c.text); if (ls.length <= MAXL) { split.push({ ...c, text: ls.join("\\N") }); continue; }
    const groups = []; for (let i = 0; i < ls.length; i += MAXL) groups.push(ls.slice(i, i + MAXL));
    const total = groups.reduce((a, g) => a + g.join(" ").length, 0); let t0 = c.t0;
    for (const g of groups) { const d = (c.t1 - c.t0) * g.join(" ").length / total; split.push({ t0, t1: t0 + d, text: g.join("\\N") }); t0 += d; }
  }
  cues.length = 0; cues.push(...split);
}

const t = (s) => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = (s % 60).toFixed(2).padStart(5, "0"); return `${h}:${String(m).padStart(2, "0")}:${x}`; };
const ass = `[Script Info]
ScriptType: v4.00+
PlayResX: ${W}
PlayResY: ${H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Heebo,${size},&H00F5F3EE,&H00F5F3EE,&H1A000000,&H1A000000,-1,0,0,0,100,100,0,0,3,${pad},0,2,${marginL},${marginR},${marginV},-1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
${cues.map((c) => `Dialogue: 0,${t(c.t0)},${t(c.t1)},Sub,,0,0,0,,${c.text.split(/\\N|\n/).map((p) => RLM + p.trim() + RLM).join("\\N")}`).join("\n")}
`;
const assPath = out.replace(/\.mp4$/, "") + ".ass"; fs.writeFileSync(assPath, ass, "utf8");
if (opt("srt")) {
  const st = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, x = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
  fs.writeFileSync(opt("srt"), cues.map((c, i) => `${i + 1}\n${st(c.t0)} --> ${st(c.t1)}\n\u202b${c.text}\u202c\n`).join("\n"), "utf8");
}
// font
const fontDir = path.resolve(opt("font-dir", path.join(path.dirname(path.resolve(out)), "fonts")));
fs.mkdirSync(fontDir, { recursive: true });
const heebo = path.join(fontDir, "Heebo.ttf");
if (!fs.existsSync(heebo)) {
  const r = await fetch("https://github.com/google/fonts/raw/main/ofl/heebo/Heebo%5Bwght%5D.ttf");
  fs.writeFileSync(heebo, Buffer.from(await r.arrayBuffer()));
}
// ffmpeg filter paths: forward slashes, escaped drive colon, run from the ASS folder to keep the filter string simple
const esc = (p) => p.replace(/\\/g, "/").replace(/:/g, "\\:");
const vf = `ass='${esc(path.resolve(assPath))}':fontsdir='${esc(fontDir)}'`;
const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", inp, "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", "19",
  ...(opt("grain") ? ["-tune", "grain"] : []), "-c:a", "copy", "-movflags", "+faststart", out], { encoding: "utf8" });
if (r.status) { console.error(r.stderr); process.exit(2); }
console.log(`ok ${out}  ${cues.length} cues  ${W}x${H}  size ${size}px  marginV ${marginV}px  L/R ${marginL}/${marginR}  maxChars ${MAXC}${IG ? '  IG safe zone' : ''}  (ASS: ${assPath})`);
