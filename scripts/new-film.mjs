#!/usr/bin/env node
// Start a film from a template: copies the template + lib/motion.js into a new project folder.
// Usage: node new-film.mjs <template> <dest-folder> [--aspect 16:9|9:16]
//        node new-film.mjs --list
// Templates live in ../assets/templates/. The copy is self-contained: it no longer depends on the skill folder,
// so it can be moved, zipped or committed on its own.
// --aspect 9:16 uses the template's vertical example (timeline-9x16.json) when it has one, else rewrites w/h.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const TPL = path.resolve(here, "../assets/templates"), LIB = path.resolve(here, "../assets/lib");
const args = process.argv.slice(2), ai = args.indexOf("--aspect"), aspect = ai >= 0 ? args.splice(ai, 2)[1] : "16:9";
const [name, dest] = args;
const list = fs.readdirSync(TPL).filter((d) => fs.existsSync(path.join(TPL, d, "index.html")));
if (!name || name === "--list" || !dest) {
  console.log("templates:\n" + list.map((d) => {
    const readme = path.join(TPL, d, "TEMPLATE.md");
    const first = fs.existsSync(readme) ? fs.readFileSync(readme, "utf8").split("\n").find((l) => l.startsWith(">")) || "" : "";
    return `  ${d.padEnd(18)} ${first.replace(/^>\s*/, "")}`;
  }).join("\n") + "\n\nusage: node new-film.mjs <template> <dest-folder> [--aspect 16:9|9:16]");
  process.exit(name && name !== "--list" ? 1 : 0);
}
if (!list.includes(name)) { console.error(`unknown template "${name}". Try: ${list.join(", ")}`); process.exit(1); }
if (!["16:9", "9:16"].includes(aspect)) { console.error("--aspect must be 16:9 or 9:16"); process.exit(1); }
const out = path.resolve(dest);
if (fs.existsSync(out) && fs.readdirSync(out).length) { console.error(`destination ${out} is not empty; pick a new folder`); process.exit(1); }
if (/[#%]/.test(out)) console.warn("warning: '#' or '%' in the path breaks ffmpeg; consider another folder name");
// TEMPLATE.md stays in the skill (read it there); asset folders (kf/, clips/, vo/) are created on demand by the gen/voice
// scripts, so code-only films don't ship empty folders.
const skip = new Set(["preview.jpg", "out", "node_modules", "TEMPLATE.md"]);
fs.cpSync(path.join(TPL, name), out, { recursive: true, filter: (src) => !skip.has(path.basename(src)) });
fs.cpSync(LIB, path.join(out, "lib"), { recursive: true });
for (const d of ["audio", "out"]) fs.mkdirSync(path.join(out, d), { recursive: true });
if (aspect === "9:16") {
  const v = path.join(out, "timeline-9x16.json"), t = path.join(out, "timeline.json");
  if (fs.existsSync(v)) fs.copyFileSync(v, t);
  else if (fs.existsSync(t)) { const T = JSON.parse(fs.readFileSync(t, "utf8")); [T.w, T.h] = [1080, 1920]; fs.writeFileSync(t, JSON.stringify(T, null, 1)); console.warn("note: this template has no vertical example; w/h set to 1080x1920 — recompose the layout"); }
  else { const ix = path.join(out, "index.html"), h = fs.readFileSync(ix, "utf8"), h2 = h.replace(/\bw:\s*1920,\s*h:\s*1080\b/, "w: 1080, h: 1920");
    if (h2 !== h) { fs.writeFileSync(ix, h2); console.warn("note: CONFIG set to 1080x1920 — recompose the layout for vertical"); } else console.warn("note: set w/h to 1080x1920 in this template's CONFIG yourself"); }
}
const q = (p) => `"${p.replace(/\\/g, "/")}"`;   // absolute, forward slashes: pastes into PowerShell, cmd and Git Bash
const R = q(path.join(here, "render.mjs")), I = q(path.join(out, "index.html"));
console.log(`created ${out.replace(/\\/g, "/")} from "${name}" (${aspect})
next:
  node ${R} ${I} --every 1        # contact sheet -> out/sheet.jpg
  node ${R} ${I} --serve          # live preview (?play, ?t=4.2)
  node ${R} ${I}                  # full render -> out/video.mp4 (size is read from the page)`);
