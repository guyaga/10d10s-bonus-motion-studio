#!/usr/bin/env node
// Storyboard sheet: the key frames side by side with the timing sheet under each one, as one image for the user to approve.
//   node board.mjs board.json [--out board.jpg] [--cols 3]
// board.json: { "title": "...", "dur": 13, "frames": [ { "id": "S1", "img": "kf/S1.png", "t0": 0, "t1": 2, "beat": "one huge word", "vo": "line read here", "sfx": "click" } ] }
// Hebrew in beat/vo is fine (rendered by Chrome, right to left). Paths are relative to board.json.
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
if (!a[0]) { console.error("usage: node board.mjs board.json [--out board.jpg] [--cols 3]"); process.exit(1); }
const file = path.resolve(a[0]), base = path.dirname(file), B = JSON.parse(fs.readFileSync(file, "utf8"));
const cols = +opt("cols", B.frames.length > 4 ? 3 : B.frames.length), out = path.resolve(base, opt("out", "board.jpg"));
const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
const he = (s) => /[\u0590-\u05FF]/.test(s || "");
const cell = (f) => `<figure><img src="${pathToFileURL(path.resolve(base, f.img)).href}"><figcaption>
  <b>${esc(f.id)}</b> <span class="t">${(+f.t0).toFixed(1)}–${(+f.t1).toFixed(1)} s · ${(f.t1 - f.t0).toFixed(1)} s</span>
  <p dir="${he(f.beat) ? "rtl" : "ltr"}">${esc(f.beat)}</p>${f.vo ? `<p class="vo" dir="${he(f.vo) ? "rtl" : "ltr"}">VO: ${esc(f.vo)}</p>` : ""}${f.sfx ? `<p class="sfx">SFX: ${esc(f.sfx)}</p>` : ""}</figcaption></figure>`;
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;700&display=swap">
<style>body{margin:0;padding:32px;background:#111;color:#eee;font:22px Heebo,Arial,sans-serif;width:${cols * 460}px}
h1{font-size:30px;margin:0 0 20px}.g{display:grid;grid-template-columns:repeat(${cols},1fr);gap:20px}
figure{margin:0;background:#1c1c1c;border-radius:10px;overflow:hidden}img{width:100%;display:block;background:#000}
figcaption{padding:12px 14px}.t{color:#9ad;font-size:18px}p{margin:6px 0;font-size:19px;line-height:1.35}.vo{color:#fc6}.sfx{color:#8c8;font-size:16px}</style>
<h1 dir="auto">${esc(B.title || "Storyboard")} · ${B.dur ? `${B.dur} s` : ""} · ${B.frames.length} frames</h1><div class="g">${B.frames.map(cell).join("")}</div>`;
const tmp = path.join(base, ".board.html"); fs.writeFileSync(tmp, html);
const br = await puppeteer.launch({ args: ["--allow-file-access-from-files"] });
const pg = await br.newPage(); await pg.setViewport({ width: cols * 460 + 64, height: 800 });
await pg.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle0" }); await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: out, fullPage: true, type: "jpeg", quality: 88 }); await br.close(); fs.rmSync(tmp);
console.log(`saved ${out}. Show it to the user with the timing and wait for a yes before building.`);
