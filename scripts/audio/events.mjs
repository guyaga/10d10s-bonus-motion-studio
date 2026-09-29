#!/usr/bin/env node
// Export a page's sound events so the mixer uses exactly what the picture uses.
//   node events.mjs index.html [--w 1080 --h 1920] > events.json
// Reads window.DUR and window.EV (array of {t,type,...}) after window.READY === true.
// Pages driven by timeline.json can skip this: pass timeline.json straight to mix.mjs.
import puppeteer from "puppeteer"; import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const page = path.resolve(a[0] || "index.html"), root = path.dirname(page);
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split("?")[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.end(fs.readFileSync(p)); }).listen(0, "127.0.0.1");
await new Promise((r) => srv.on("listening", r));
const b = await puppeteer.launch({ headless: true }), p = await b.newPage();
await p.setViewport({ width: +opt("w", 1920), height: +opt("h", 1080) });
await p.goto(`http://127.0.0.1:${srv.address().port}/${path.basename(page)}`); await p.waitForFunction(() => window.READY === true, { timeout: 120000 });
const data = await p.evaluate(() => ({ total: window.DUR, ev: window.EV || [], vo: window.VO || [], music: window.MUSIC || null }));
await b.close(); srv.close();
process.stdout.write(JSON.stringify(data, null, 1) + "\n");
