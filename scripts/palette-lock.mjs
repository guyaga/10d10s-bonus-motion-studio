#!/usr/bin/env node
// Lock AI-generated images to an exact palette (default: manga crimson / ink / cream) so every keyframe matches.
//   node palette-lock.mjs kf/raw/*.png --out kf              (writes kf/<name>.png, max 1920 on the long side)
//   node palette-lock.mjs --lut clips/manga.cube             (writes a 3D LUT with the same mapping, for grading clips:
//                                                              ffmpeg -i clip.mp4 -vf lut3d=clips/manga.cube ... ; clip.mjs --lut does it)
//   options: --red "#B31317" --ink "#0C0B0B" --cream "#F1ECE3"  --sat 28 (red threshold)  --max 1920
//            --flat 0 (disable the flat-ground snap)  --ref 170 (red brightness that maps to the exact accent; default: auto)
// Method: saturated-red pixels map onto ink->red keeping their shading; everything else maps onto ink->cream by luminance.
// Two fixes from the lab shorts:
//   * auto red reference: the typical (median) red of THIS image maps exactly onto the accent, so a model that drew its
//     flat ground as (142,34,36) still lands on #B31317 instead of a darker red with a visible seam;
//   * flat snap: low-texture regions (flat grounds, sky, paper) snap exactly to the nearest palette colour.
// Runs in headless Chrome (puppeteer), so no Python/PIL needed.
import puppeteer from "puppeteer"; import fs from "node:fs"; import path from "node:path";
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf("--" + k); return i >= 0 ? a[i + 1] : d; };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const P = { red: hex(opt("red", "#B31317")), ink: hex(opt("ink", "#0C0B0B")), cream: hex(opt("cream", "#F1ECE3")), sat: +opt("sat", 28), max: +opt("max", opt("width", 1920)), flat: +opt("flat", 1), ref: opt("ref") ? +opt("ref") : null };
const cl = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
// the per-pixel mapping, shared by images (in the browser) and the LUT (here). ref = red brightness that maps to the accent.
const MAP = `(r,g,b,P,ref)=>{const cl=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));const sat=cl((r-Math.max(g,b)-P.sat)/80),lum=(0.299*r+0.587*g+0.114*b)/255,k=cl((lum-0.04)/0.86),kr=cl(Math.max(r,1)/ref,0,1.15);const o=[0,0,0];for(let c=0;c<3;c++){const n=P.ink[c]+(P.cream[c]-P.ink[c])*k,rd=cl(P.ink[c]+(P.red[c]-P.ink[c])*kr,0,255);o[c]=n*(1-sat)+rd*sat;}return o;}`;

if (opt("lut")) { // 33-point .cube LUT (spatial snap can't live in a LUT; the auto reference defaults to 170)
  const f = eval(MAP), N = 33, ref = P.ref || 170, lines = [`TITLE "motion-studio palette lock"`, `LUT_3D_SIZE ${N}`];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) { const o = f((r / (N - 1)) * 255, (g / (N - 1)) * 255, (b / (N - 1)) * 255, P, ref); lines.push(o.map((v) => (cl(v, 0, 255) / 255).toFixed(5)).join(" ")); }
  fs.mkdirSync(path.dirname(path.resolve(opt("lut"))), { recursive: true }); fs.writeFileSync(opt("lut"), lines.join("\n") + "\n"); console.log("wrote LUT", opt("lut"));
  process.exit(0);
}
const vals = new Set(a.flatMap((x, i) => (x.startsWith("--") ? [a[i + 1]] : [])));
const files = a.filter((x) => !x.startsWith("--") && !vals.has(x) && fs.existsSync(x));
if (!files.length) { console.error("usage: node palette-lock.mjs img1.png img2.jpg ... --out kf   |   node palette-lock.mjs --lut clips/manga.cube"); process.exit(1); }
const out = opt("out", "kf"); fs.mkdirSync(out, { recursive: true });
const b = await puppeteer.launch({ headless: true }), page = await b.newPage();
for (const f of files) {
  const dataUrl = `data:image/${path.extname(f).slice(1).toLowerCase().replace("jpg", "jpeg")};base64,` + fs.readFileSync(f).toString("base64");
  const [png, info] = await page.evaluate(async (src, P, MAPs) => {
    const map = eval(MAPs), cl = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
    const im = new Image(); im.src = src; await im.decode();
    const s = Math.min(1, P.max / Math.max(im.width, im.height)), w = Math.round(im.width * s), h = Math.round(im.height * s);
    const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.drawImage(im, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h), px = d.data;
    // auto reference: median red channel of clearly saturated red pixels
    let ref = P.ref; if (!ref) { const hs = new Uint32Array(256); let n = 0; for (let i = 0; i < px.length; i += 16) { const r = px[i], g = px[i + 1], bb = px[i + 2]; if (r - Math.max(g, bb) > 70) { hs[r]++; n++; } }
      if (n > 200) { let acc = 0; for (let v = 0; v < 256; v++) { acc += hs[v]; if (acc >= n / 2) { ref = Math.max(60, v); break; } } } else ref = 170; }
    // luminance + local std (5x5 box via integral images) for the flat snap
    const L = new Float32Array(w * h); for (let i = 0, j = 0; i < px.length; i += 4, j++) L[j] = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
    const I = new Float64Array((w + 1) * (h + 1)), I2 = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let s1 = 0, s2 = 0; for (let x2 = 0; x2 < w; x2++) { const v = L[y * w + x2]; s1 += v; s2 += v * v; I[(y + 1) * (w + 1) + x2 + 1] = I[y * (w + 1) + x2 + 1] + s1; I2[(y + 1) * (w + 1) + x2 + 1] = I2[y * (w + 1) + x2 + 1] + s2; } }
    const R = 2; let snapped = 0;
    const pal = [P.ink, P.cream, P.red];
    for (let y = 0; y < h; y++) for (let x2 = 0; x2 < w; x2++) {
      const i = (y * w + x2) * 4, o = map(px[i], px[i + 1], px[i + 2], P, ref);
      if (P.flat) {
        const x0 = Math.max(0, x2 - R), x1 = Math.min(w, x2 + R + 1), y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1), n = (x1 - x0) * (y1 - y0);
        const s1 = I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0], s2 = I2[y1 * (w + 1) + x1] - I2[y0 * (w + 1) + x1] - I2[y1 * (w + 1) + x0] + I2[y0 * (w + 1) + x0];
        const sd = Math.sqrt(Math.max(0, s2 / n - (s1 / n) ** 2));
        if (sd < 3.5) { let best = 0, bd = 1e9; pal.forEach((p, k) => { const dd = (p[0] - o[0]) ** 2 + (p[1] - o[1]) ** 2 + (p[2] - o[2]) ** 2; if (dd < bd) { bd = dd; best = k; } }); if (bd < 2600) { o[0] = pal[best][0]; o[1] = pal[best][1]; o[2] = pal[best][2]; snapped++; } }
      }
      px[i] = o[0]; px[i + 1] = o[1]; px[i + 2] = o[2];
    }
    x.putImageData(d, 0, 0); return [c.toDataURL("image/png").split(",")[1], { ref: Math.round(ref), snapped: Math.round((100 * snapped) / (w * h)), w, h }];
  }, dataUrl, P, MAP);
  const o = path.join(out, path.basename(f).replace(/\.\w+$/, ".png")); fs.writeFileSync(o, Buffer.from(png, "base64"));
  console.log(`locked ${o}  ${info.w}x${info.h}  red ref ${info.ref}  flat-snapped ${info.snapped}%`);
}
await b.close();
