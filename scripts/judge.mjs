#!/usr/bin/env node
// Judge a head-to-head: Gemini Helium watches both renders against the spec and scores them blind (A / B, no model names).
//   node judge.mjs <film>/duel --task task.md [--style M-17] [--model <vision model id>]
// Needs GEMINI_API_KEY (model: references/models.json defaults.judge). Costs a few cents.
// Writes <duel>/verdict.json and verdict.md. This is one opinion: Claude also looks at the sheets itself and runs the
// edit-director skill's critique mode on both renders before the user picks. AI vision QA has been wrong about half the
// time on small details in our tests, so treat a claim as a lead and check it on the frames.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { model } from "./models.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 && a[i + 1] !== undefined ? a[i + 1] : d; };
const die = (m) => { console.error(`Stopped: ${m}`); process.exit(1); };
const dir = path.resolve(a[0] || die("give the duel folder (<film>/duel)"));
const R = JSON.parse(fs.readFileSync(path.join(dir, "result.json"), "utf8"));
const KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY; if (!KEY) die("set GEMINI_API_KEY (free key at https://aistudio.google.com/apikey)");
const task = fs.readFileSync(path.resolve(opt("task", R.task)), "utf8");
const styleId = opt("style", R.style);
const styleFile = styleId ? fs.readdirSync(path.join(HERE, "..", "references", "styles")).find((f) => f.startsWith(styleId + "-")) : null;
const style = styleFile ? fs.readFileSync(path.join(HERE, "..", "references", "styles", styleFile), "utf8") : "";
const C = R.contenders.filter((c) => c.render?.ok);
if (C.length < 2) die("need two finished renders in result.json");

const { GoogleGenAI } = await import("@google/genai");
const ai = new GoogleGenAI({ apiKey: KEY });
async function up(file) {
  let f = await ai.files.upload({ file, config: { mimeType: "video/mp4" } });
  for (let i = 0; i < 60 && f.state !== "ACTIVE"; i++) { if (f.state === "FAILED") die(`upload failed: ${file}`); await new Promise((r) => setTimeout(r, 2000)); f = await ai.files.get({ name: f.name }); }
  return f;
}
const [fa, fb] = [await up(C[0].render.mp4), await up(C[1].render.mp4)];
const ask = `You are a senior motion designer judging two renders of the SAME scene, made from the same spec by two different coders.
Video 1 is A. Video 2 is B. Judge only what you see and hear, frame by frame. Be concrete: give times in seconds.
Score each from 1 to 10 on:
- spec: does it do what the task and the style spec ask (beats, timings, layout, colours, type)?
- motion: easing, timing, spacing, anticipation and settle; does it feel designed or mechanical?
- type: legibility, hierarchy, Hebrew right-to-left correctness (words not reversed, numbers as left-to-right runs), nothing clipped.
- composition: grid, balance, safe margins, nothing important cut off.
- polish: no glitches, popping, flicker, overlaps, empty frames, stray debug marks.
Then pick a winner, or "merge" if each wins on something clearly worth combining (say what to take from each).
Reply JSON only: {"a":{"spec":0,"motion":0,"type":0,"composition":0,"polish":0,"total":0,"best":"...","faults":["t=1.2s ..."]},"b":{...},"winner":"a|b|merge","why":"two or three sentences","merge_plan":"... or empty"}
--- TASK ---
${task}
${style ? `--- STYLE SPEC ---\n${style}` : ""}`;
const t0 = Date.now();
const r = await ai.models.generateContent({
  model: opt("model", model("judge")),
  contents: [{ role: "user", parts: [{ fileData: { fileUri: fa.uri, mimeType: "video/mp4" } }, { fileData: { fileUri: fb.uri, mimeType: "video/mp4" } }, { text: ask }] }],
  config: { responseMimeType: "application/json" },
});
const v = JSON.parse(r.text);
const name = { a: C[0].label, b: C[1].label, merge: "merge" };
const u = r.usageMetadata || {};
const out = { judge: opt("model", model("judge")), seconds: Math.round((Date.now() - t0) / 1000), tokens: u.totalTokenCount || null, A: C[0].label, B: C[1].label, ...v, winner_label: name[v.winner] || v.winner };
fs.writeFileSync(path.join(dir, "verdict.json"), JSON.stringify(out, null, 2));
const row = (k) => { const s = v[k] || {}; return `| ${k.toUpperCase()} · ${name[k]} | ${s.spec} | ${s.motion} | ${s.type} | ${s.composition} | ${s.polish} | **${s.total}** |`; };
const md = `# Head-to-head verdict (${out.judge})

| | spec | motion | type | composition | polish | total |
|---|---|---|---|---|---|---|
${row("a")}
${row("b")}

**Winner:** ${out.winner_label}. ${v.why || ""}
${v.merge_plan ? `\n**Merge plan:** ${v.merge_plan}\n` : ""}
**A best:** ${v.a?.best || ""}
**A faults:** ${(v.a?.faults || []).join("; ")}

**B best:** ${v.b?.best || ""}
**B faults:** ${(v.b?.faults || []).join("; ")}

Time and tokens per coder: ${C.map((c) => `${c.label} ${c.seconds} s${c.tokens ? `, ${c.tokens} tokens` : ""}`).join(" · ")}.
`;
fs.writeFileSync(path.join(dir, "verdict.md"), md);
console.log(md);
console.log(`Saved ${path.join(dir, "verdict.md")}. Check the faults on the frames yourself before you trust them.`);
