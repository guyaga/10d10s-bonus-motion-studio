#!/usr/bin/env node
// Face-safety check: steps the page every N frames and fails if any visible overlay touches the face box.
//   node verify.mjs index.html [--every 10] [--fps 30] [--pad 30] [--sel ".card,#cap span,[data-avoid]"]
// The page must set window.FACE = [x0,y0,x1,y1] (the talking-head template does, from edl.json).
// T2 lesson: this catches overlaps, but NOT stuck/ghosted/illegible elements. Still look at a contact sheet.
import puppeteer from "puppeteer"; import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const page = path.resolve(a[0] || "index.html"), root = path.dirname(page);
const EVERY = +opt("every", 10), FPS = +opt("fps", 30), PAD = +opt("pad", 30), SEL = opt("sel", ".card,#cap span,[data-avoid]");
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.end(fs.readFileSync(p)); }).listen(0, "127.0.0.1");
await new Promise((r) => srv.on("listening", r));
const b = await puppeteer.launch({ headless: true }); const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 });
await p.goto(`http://127.0.0.1:${srv.address().port}/${path.basename(page)}`); await p.waitForFunction(() => window.READY === true, { timeout: 120000 });
const [DUR, FACE] = await p.evaluate(() => [window.DUR, window.FACE]);
if (!FACE) { console.error("page does not expose window.FACE = [x0,y0,x1,y1]"); process.exit(1); }
const fails = []; let n = 0;
for (let f = 0; f < Math.round(DUR * FPS); f += EVERY) {
  await p.evaluate((t) => window.render(t), f / FPS); n++;
  const rects = await p.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => +getComputedStyle(e).opacity > 0.05 && getComputedStyle(e).visibility !== "hidden").map((e) => { const r = e.getBoundingClientRect(); return { id: (e.id || e.className || e.textContent).toString().slice(0, 30), r: [r.left, r.top, r.right, r.bottom] }; }), SEL);
  for (const { id, r } of rects) if (r[0] < FACE[2] + PAD && r[2] > FACE[0] - PAD && r[1] < FACE[3] + PAD && r[3] > FACE[1] - PAD) fails.push(`t=${(f / FPS).toFixed(2)}s "${id}" ${r.map(Math.round)}`);
}
await b.close(); srv.close();
console.log(`checked ${n} frames against face box ${FACE} (+${PAD}px): ${fails.length ? "FAIL\n" + fails.join("\n") : "PASS"}`);
process.exit(fails.length ? 2 : 0);
