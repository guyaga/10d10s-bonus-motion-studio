#!/usr/bin/env node
// motion-studio fast renderer.
// Captures a deterministic page frame by frame: GPU Chrome, JPEG screenshots piped straight into ffmpeg,
// one browser per worker, segments joined losslessly. Measured ~0.04 s/frame at 1080p with 3 workers
// (vs ~1.7 s/frame for PNG + software GL). Approach adapted from lemo-opuscar core/render (MIT, lemomo-ai).
//
// Page contract (see references/contract.md):
//   window.DUR = seconds; window.render = (t) => { draw frame t }  (may return a Promise)
//   window.READY = true once fonts/images/video are loaded
//
// Usage:
//   node render.mjs <page.html> [--out out/video.mp4] [--fps 30] [--workers 3]   (size comes from the page: window.W/H; --w/--h override)
//   node render.mjs <page.html> --stills 0,1.5,3        -> out/stills/*.jpg + out/sheet-stills.jpg (times in seconds)
//   node render.mjs <page.html> --every 1.5             -> a still every 1.5 s + out/sheet.jpg (--sheet name.jpg to keep versions)
//   node render.mjs <page.html> --fps 60 --beats 60,120 -> beat strips: frames F-2..F+2 around each beat, one row per beat, out/sheet-beats.jpg
//   add --safe ig  to draw the Instagram Reels / TikTok / Shorts UI zones on 9:16 stills (debug only; a 16:9 page gets title-safe)
//   options: --from 3 --to 9 (seconds, sample renders)  --q "k=v" (query string)  --cpu (disable GPU flags)
// Two formats (references/formats.md): the page reads ?ar= via SM.format() and sets window.W/H, so the size follows it.
//   --ar 9x16           same as --q "ar=9x16", and suffixes the default outputs: out/video-9x16.mp4, out/stills-9x16/, sheet-9x16.jpg
//   --compare <dir>     with --stills/--every: PSNR per still vs the same-named files in <dir> (native no-regression check).
//                       GPU canvas is not bit-exact run to run (62-99 dB on an untouched page): >= 70 dB = same picture,
//                       or render both sides with --cpu to expect inf.
import puppeteer from "puppeteer";
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { spawn, spawnSync, execFileSync } from "node:child_process";

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf("--" + k); return i >= 0 ? argv[i + 1] : d; };
const flag = (k) => argv.includes("--" + k);
const pageFile = path.resolve(argv[0] || "index.html");
if (!fs.existsSync(pageFile)) { console.error("page not found:", pageFile); process.exit(1); }
const root = path.dirname(pageFile);
const AR = opt("ar") ? String(opt("ar")).toLowerCase().replace(/[:/]/g, "x") : null;
if (AR && !["16x9", "9x16"].includes(AR)) { console.error(`--ar must be 16x9 or 9x16 (got ${opt("ar")})`); process.exit(1); }
const SFX = AR ? "-" + AR : "", QUERY = [opt("q"), AR ? "ar=" + AR : null].filter(Boolean).join("&");
let W = +opt("w", 1920), H = +opt("h", 1080); const FPS = +opt("fps", 30), WK = Math.max(1, +opt("workers", 3));
const out = path.resolve(opt("out", path.join(root, "out", `video${SFX}.mp4`)));
const outDir = path.dirname(out); fs.mkdirSync(outDir, { recursive: true });

// --- tiny static server (ES modules, fetch and video need http, not file://) ---
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif",
  ".mp4": "video/mp4", ".webm": "video/webm", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf" };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  const stat = fs.statSync(p), type = MIME[path.extname(p).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range; // video seeking needs byte ranges
  if (range) {
    const [a, b] = range.replace("bytes=", "").split("-"); const start = +a, end = b ? +b : stat.size - 1;
    res.writeHead(206, { "Content-Range": `bytes ${start}-${end}/${stat.size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1, "Content-Type": type });
    return fs.createReadStream(p, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": stat.size, "Accept-Ranges": "bytes" }); fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/${path.basename(pageFile)}${QUERY ? "?" + QUERY : ""}`;
if (flag("serve")) { // live preview in your own browser: add ?play to loop in real time, ?t=4.2 to freeze a moment
  const j = QUERY ? "&" : "?";
  console.log(`preview: ${url}\n  play:  ${url}${j}play\n  freeze: ${url}${j}t=0\n(Ctrl+C to stop)`);
  await new Promise(() => {});
}

// GPU flags per platform. Measured on Windows: --use-angle=gl gives intermittent WHITE frames; d3d11 is clean and fastest.
const ANGLE = { win32: ["--use-angle=d3d11"], darwin: ["--use-angle=metal"] }[process.platform] || [];
const GPU = [...ANGLE, "--enable-gpu", "--ignore-gpu-blocklist"];
const ARGS = ["--autoplay-policy=no-user-gesture-required", "--font-render-hinting=none", "--force-color-profile=srgb", "--hide-scrollbars", ...(flag("cpu") ? [] : GPU)];

// two animation frames after drawing so canvas/WebGL/video layers are composited before the screenshot
const draw = (page, t) => page.evaluate(async (t) => { await window.render(t); await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); }, t);
async function open() {
  let browser;
  try { browser = await puppeteer.launch({ headless: true, args: ARGS, protocolTimeout: 600000 }); }
  catch (e) { // some machines refuse the GPU flags: fall back to software rendering rather than failing
    if (!GPU.length || !ARGS.includes(GPU[GPU.length - 1])) throw e;
    console.warn("[render] GPU launch failed, falling back to CPU flags:", String(e.message).split(/\r?\n/)[0]);
    GPU.forEach((g) => { const i = ARGS.indexOf(g); if (i >= 0) ARGS.splice(i, 1); });
    browser = await puppeteer.launch({ headless: true, args: ARGS, protocolTimeout: 600000 });
  }
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => { console.error("[pageerror]", e.message); process.exit(1); }); // stop instead of rendering a broken film
  page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("404")) console.error("[page]", m.text().slice(0, 300)); });
  await page.goto(url, { waitUntil: "load", timeout: 180000 });
  await page.waitForFunction(() => window.READY === true && typeof (window.render || window.seek) === "function", { timeout: 180000 });
  await page.evaluate(async () => { await document.fonts.ready; if (!window.render && window.seek) window.render = window.seek; });
  // warm-up: the first screenshot of a fresh page can be stale (blank/white) until the compositor has presented once
  await draw(page, 0); await page.screenshot({ type: "jpeg", quality: 10 });
  return { browser, page };
}

const t0 = Date.now();
const probe = await open();
const DUR = await probe.page.evaluate(() => window.DUR);
if (!(DUR > 0)) { console.error("window.DUR must be a positive number of seconds"); process.exit(1); }
// frame size: the page decides (SM.film({w,h}) sets window.W/H) unless --w/--h were given explicitly
{ const pw = await probe.page.evaluate(() => [window.W, window.H]);
  if (!opt("w") && !opt("h") && pw[0] > 0 && pw[1] > 0 && (pw[0] !== W || pw[1] !== H)) {
    W = pw[0]; H = pw[1]; await probe.page.setViewport({ width: W, height: H, deviceScaleFactor: 1 }); await draw(probe.page, 0);
  }
  if ((opt("w") || opt("h")) && pw[0] > 0 && (pw[0] !== W || pw[1] !== H)) console.warn(`[render] warning: --w/--h ${W}x${H} differ from the page's ${pw[0]}x${pw[1]}`);
  console.log(`[render] ${W}x${H} @ ${FPS} fps, ${DUR}s`); }

// ---------- stills / contact sheet mode ----------
if (opt("stills") || opt("every") || opt("beats")) {
  // --beats F1,F2,... (frame numbers at --fps): 5 frames around each beat (F-2..F+2), one row per beat -> out/sheet-beats.jpg.
  // Frames wrap around the end, so a loop's last beat shows its seam (references/directing.md, "Beat strips").
  const NF = Math.round(DUR * FPS), BEATS = opt("beats") ? opt("beats").split(",").map(Number) : null;
  const times = BEATS ? BEATS.flatMap((F) => [-2, -1, 0, 1, 2].map((d) => +((((F + d) % NF) + NF) % NF / FPS).toFixed(5)))
    : opt("stills") ? opt("stills").split(",").map(Number)
    : [...Array(Math.floor(DUR / +opt("every")) + 1).keys()].map((i) => +(i * +opt("every")).toFixed(3));
  const dir = path.join(outDir, `stills${SFX}`); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  // --safe ig: draw the Instagram Reels / TikTok / Shorts UI zones over each still (debug sheets only, never in renders).
  // At 1080x1920: top 250 px (account/audio bar), bottom 420 px (caption, username, audio, controls), right 120 px
  // (like/comment/share column); the dashed box is the safe area x 60..960, y 250..1500.
  // A landscape page gets the 16:9 title-safe box instead (5 %: x 96..1824, y 54..1026).
  if (opt("safe") && W > H) await probe.page.evaluate(() => {
    const k = innerWidth / 1920, d = document.createElement("div");
    d.innerHTML = `<div style="position:absolute;left:${96 * k}px;width:${1728 * k}px;top:${54 * k}px;height:${972 * k}px;border:4px dashed #00a0ff"></div>`;
    d.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none"; document.body.appendChild(d);
  });
  else if (opt("safe") === "ig") await probe.page.evaluate(() => {
    const W = innerWidth, H = innerHeight, k = W / 1080, d = document.createElement("div");
    const z = (css) => `<div style="position:absolute;background:rgba(0,160,255,.28);${css}"></div>`;
    d.innerHTML = z(`left:0;right:0;top:0;height:${250 * k}px`) + z(`left:0;right:0;bottom:0;height:${420 * k}px`) +
      z(`right:0;width:${120 * k}px;top:${250 * k}px;bottom:${420 * k}px`) +
      `<div style="position:absolute;left:${60 * k}px;width:${900 * k}px;top:${250 * k}px;height:${1250 * k}px;border:4px dashed #00a0ff"></div>`;
    d.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none"; document.body.appendChild(d);
  });
  for (const [i, t] of times.entries()) {
    await draw(probe.page, Math.min(t, DUR - 1 / FPS));
    await probe.page.screenshot({ path: path.join(dir, `s_${String(i).padStart(3, "0")}_${t.toFixed(2)}s.jpg`), type: "jpeg", quality: 90 });
  }
  await probe.browser.close();
  // tile by aspect: landscape 4 x 640 px, portrait 8 x 300 px (keeps a 9:16 sheet viewable in one image)
  const portrait = H > W, cols = BEATS ? 5 : Math.min(portrait ? 8 : 4, times.length), rows = Math.ceil(times.length / cols), tw = BEATS ? (portrait ? 216 : 384) : portrait ? 300 : 640;
  // ffmpeg can't glob on Windows: tile via a concat list instead
  const list = path.join(dir, "list.txt");
  fs.writeFileSync(list, fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort().map((f) => `file '${f}'\nduration 1`).join("\n"));
  // --every writes out/sheet.jpg (the contact sheet); --stills writes out/sheet-stills.jpg so a key-action strip never
  // overwrites the contact sheet. --sheet <name> picks any name (e.g. --sheet sheet-v2.jpg).
  const sheet = path.join(outDir, opt("sheet") || (BEATS ? `sheet-beats${SFX}.jpg` : opt("stills") ? `sheet-stills${SFX}.jpg` : `sheet${SFX}.jpg`));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-vf", `scale=${tw}:-1,tile=${cols}x${rows}:padding=6:color=black`, "-frames:v", "1", "-q:v", "3", sheet]);
  console.log(`stills: ${dir}\nsheet: ${sheet}\ntimes: ${times.join(", ")}`);
  if (opt("compare")) { // no-regression check: PSNR of each still vs the same-named still in a baseline folder
    const base = path.resolve(opt("compare")); let worst = Infinity, missing = 0;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).sort()) {
      const b = path.join(base, f); if (!fs.existsSync(b)) { console.log(`  ${f}: no baseline`); missing++; continue; }
      const r = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", path.join(dir, f), "-i", b, "-lavfi", "psnr", "-f", "null", "-"], { encoding: "utf8" }).stderr || "";
      const m = /average:(inf|[\d.]+)/.exec(r), v = m ? (m[1] === "inf" ? Infinity : +m[1]) : NaN; if (!isNaN(v)) worst = Math.min(worst, v);
      console.log(`  ${f}: ${m ? m[1] : "?"} dB${v < 70 ? "  <-- differs" : ""}`);
    }
    console.log(`compare vs ${base}: worst ${worst === Infinity ? "inf" : worst.toFixed(1) + " dB"}${missing ? ` (${missing} without baseline)` : ""} · >= 70 dB = same picture (GPU noise); lower = look at it`);
  }
  server.close(); process.exit(0);
}

// ---------- video mode ----------
await probe.browser.close();
const from = Math.round(+opt("from", 0) * FPS), to = Math.round(Math.min(+opt("to", DUR), DUR) * FPS), TOTAL = to - from;
const per = Math.ceil(TOTAL / WK);
await Promise.all([...Array(WK)].map(async (_, w) => {
  const a = from + w * per, b = Math.min(to, a + per); if (a >= b) return;
  const { browser, page } = await open();
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p", path.join(outDir, `seg_${w}.mp4`)]);
  for (let f = a; f < b; f++) {
    await draw(page, f / FPS);
    const buf = await page.screenshot({ type: "jpeg", quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if ((f - a) % 90 === 0) console.log(`w${w} ${f - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await browser.close();
}));
const segs = [...Array(WK).keys()].filter((w) => from + w * per < to);
const list = path.join(outDir, "segs.txt");
fs.writeFileSync(list, segs.map((w) => `file 'seg_${w}.mp4'`).join("\n"));
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", out]);
segs.forEach((w) => fs.rmSync(path.join(outDir, `seg_${w}.mp4`), { force: true })); fs.rmSync(list, { force: true });
const secs = (Date.now() - t0) / 1000;
console.log(`done ${out}  ${TOTAL} frames  ${secs.toFixed(0)}s  (${(secs / TOTAL).toFixed(3)} s/frame)`);
server.close();
