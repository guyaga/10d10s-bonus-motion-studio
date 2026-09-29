/* motion-studio · motion.js — deterministic helpers for seekable films.
   Load as a classic script: <script src="lib/motion.js"></script>  → global SM.
   Everything here is a pure function of t (seconds) or of a seed, so any frame renders alone, in any order. */
(function (G) {
  const SM = {};

  /* ---------- math ---------- */
  SM.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  SM.lerp = (a, b, p) => a + (b - a) * p;
  SM.map = (x, a, b, c, d) => c + (d - c) * SM.clamp((x - a) / (b - a));
  /** progress of t through [start, start+dur], clamped 0..1, optionally eased */
  SM.seg = (t, start, dur, ease) => { const p = SM.clamp((t - start) / dur); return ease ? ease(p) : p; };
  /** in-hold-out envelope: 0→1 over inDur, hold, 1→0 over outDur ending at end */
  SM.env = (t, start, end, inDur = 0.3, outDur = 0.3, ease = SM.ease.outCubic) =>
    Math.min(SM.seg(t, start, inDur, ease), 1 - SM.seg(t, end - outDur, outDur, SM.ease.inCubic));

  /* ---------- easing ---------- */
  const E = SM.ease = {
    linear: (p) => p,
    inCubic: (p) => p * p * p, outCubic: (p) => 1 - Math.pow(1 - p, 3),
    inOutCubic: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    outQuart: (p) => 1 - Math.pow(1 - p, 4), inQuart: (p) => p * p * p * p,
    outExpo: (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)), inExpo: (p) => (p <= 0 ? 0 : Math.pow(2, 10 * p - 10)),
    inOutExpo: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? Math.pow(2, 20 * p - 10) / 2 : (2 - Math.pow(2, -20 * p + 10)) / 2),
    outBack: (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2),
    /** UI snap: fast start, long settle — cubic-bezier(.16,1,.3,1) look */
    snap: (p) => 1 - Math.pow(1 - p, 5),
  };
  /** damped spring from 0 to 1, closed form (no state): overshoot ≈ controlled by zeta */
  SM.spring = (p, zeta = 0.45, freq = 3.2) => {
    if (p <= 0) return 0; if (p >= 1.6) return 1;
    const w = freq * 2 * Math.PI, wd = w * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w * p) * (Math.cos(wd * p) + (zeta * w / wd) * Math.sin(wd * p));
  };

  /* ---------- seeded randomness ---------- */
  SM.rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  SM.hash = (...n) => { let h = 2166136261; for (const x of n) { h ^= Math.floor(x * 1000) | 0; h = Math.imul(h, 16777619); } return ((h >>> 0) % 100000) / 100000; };
  /** smooth 1D value noise, seeded */
  SM.noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return SM.lerp(SM.hash(i, seed), SM.hash(i + 1, seed), u) * 2 - 1; };

  /* ---------- time feel ---------- */
  /** quantise time to a lower frame rate (12 = on twos at 24) — use for characters, never for the camera */
  SM.step = (t, fps = 12) => Math.floor(t * fps) / fps;
  /** decaying camera shake offset {x,y,r} for an impact at t0 */
  SM.shake = (t, t0, dur = 0.35, amp = 18, seed = 7) => {
    const p = (t - t0) / dur; if (p < 0 || p > 1) return { x: 0, y: 0, r: 0 };
    const k = Math.pow(1 - p, 2) * amp, s = SM.step(t, 30) * 30;
    return { x: (SM.hash(s, seed) * 2 - 1) * k, y: (SM.hash(s, seed + 1) * 2 - 1) * k, r: (SM.hash(s, seed + 2) * 2 - 1) * k * 0.05 };
  };
  /** 1 on the exact frame(s) of a flash, else 0 */
  SM.flash = (t, t0, frames = 1, fps = 30) => (t >= t0 && t < t0 + frames / fps ? 1 : 0);
  /** hit-stop: returns the time the character should use (frozen for `hold` seconds at t0) */
  SM.hitstop = (t, t0, hold = 0.1) => (t < t0 ? t : t < t0 + hold ? t0 : t - hold);

  /* ---------- canvas effects ---------- */
  /** manga speed lines radiating from (cx,cy). density 0..1. Deterministic per seed + stepped time. */
  SM.speedLines = (ctx, cx, cy, { seed = 1, t = 0, count = 90, inner = 260, outer = 1400, color = "#0C0B0B", alpha = 1, width = 7, fps = 12 } = {}) => {
    const r = SM.rng(seed + Math.floor(t * fps) * 97);
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2, r0 = inner * (0.75 + r() * 0.5), w = width * (0.3 + r());
      const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, x1 = cx + Math.cos(a) * outer, y1 = cy + Math.sin(a) * outer;
      const nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 + nx, y1 + ny); ctx.lineTo(x1 - nx, y1 - ny); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };
  /** parallel action lines (horizontal motion streaks) */
  SM.actionLines = (ctx, W, H, { seed = 3, t = 0, count = 40, angle = 0, color = "#F1ECE3", alpha = 0.8, fps = 12 } = {}) => {
    const r = SM.rng(seed + Math.floor(t * fps) * 131);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(angle); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    for (let i = 0; i < count; i++) { const y = (r() - 0.5) * H * 1.4, len = W * (0.2 + r() * 0.6), x = (r() - 0.5) * W * 1.2, h = 1 + r() * 5; ctx.fillRect(x, y, len, h); }
    ctx.restore();
  };
  /** screentone / halftone dot field over a rect; amount 0..1 grows dots (use for dissolves and shading) */
  SM.halftone = (ctx, x, y, w, h, { cell = 14, amount = 0.5, color = "#0C0B0B", angle = Math.PI / 4 } = {}) => {
    if (amount <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.translate(x + w / 2, y + h / 2); ctx.rotate(angle); ctx.fillStyle = color;
    const R = Math.hypot(w, h) / 2 + cell, rad = (cell * 0.72) * SM.clamp(amount);
    for (let yy = -R; yy < R; yy += cell) for (let xx = -R; xx < R; xx += cell) { ctx.beginPath(); ctx.arc(xx, yy, rad, 0, 6.283); ctx.fill(); }
    ctx.restore();
  };
  /** ink splatter blob path (seeded) scaled by p 0..1 — fill it for splatter wipes */
  SM.splatPath = (ctx, cx, cy, radius, p, seed = 5) => {
    const r = SM.rng(seed), n = 28, R = radius * p; ctx.beginPath();
    for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, k = 0.7 + r() * 0.6 + (i % 5 === 0 ? r() * 0.7 : 0); const x = cx + Math.cos(a) * R * k, y = cy + Math.sin(a) * R * k; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.closePath();
    const d = SM.rng(seed + 9); for (let i = 0; i < 18; i++) { const a = d() * 6.283, dist = R * (1.1 + d() * 0.8), s = R * 0.05 * (0.4 + d()); ctx.moveTo(cx + Math.cos(a) * dist + s, cy + Math.sin(a) * dist); ctx.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, s, 0, 6.283); }
  };

  /* ---------- transitions (DOM or canvas friendly) ---------- */
  /** horizontal slice wipe: returns per-band x offsets (0..W) for n bands with stagger; p 0..1 */
  SM.sliceBands = (p, n = 14, seed = 11, stagger = 0.35) => {
    const r = SM.rng(seed); return [...Array(n)].map((_, i) => { const d = r() * stagger; const q = SM.ease.inOutExpo(SM.clamp((p - d) / (1 - stagger))); return { h: 0.4 + r() * 1.2, dir: i % 2 ? 1 : -1, q }; });
  };
  /** draw a slice wipe on canvas: bands of `color` sweep across; covered fraction = p (0→1 cover, then reveal next scene) */
  SM.drawSlice = (ctx, W, H, p, { n = 14, seed = 11, color = "#F1ECE3" } = {}) => {
    const bands = SM.sliceBands(p, n, seed); const tot = bands.reduce((s, b) => s + b.h, 0); let y = 0; ctx.save(); ctx.fillStyle = color;
    for (const b of bands) { const h = (b.h / tot) * H; const w = W * b.q; ctx.fillRect(b.dir > 0 ? 0 : W - w, y, w, h + 1); y += h; }
    ctx.restore();
  };
  /** diagonal blade cut: returns clip polygon for the revealed half at progress p */
  SM.bladeClip = (ctx, W, H, p, angle = -0.35) => {
    const off = SM.lerp(-W * 0.2, W * 1.2, SM.ease.inOutExpo(p)); const dx = Math.tan(angle) * H;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(off, 0); ctx.lineTo(off + dx, H); ctx.lineTo(0, H); ctx.closePath();
  };

  /* ---------- text ---------- */
  /** type slam transform for an element: scale from big, blur-free, with a hard landing; returns CSS transform + opacity */
  SM.slam = (t, t0, { dur = 0.22, from = 1.9, rot = -3 } = {}) => {
    const p = SM.seg(t, t0, dur); if (p <= 0) return { transform: `scale(${from})`, opacity: 0 };
    const e = SM.ease.outExpo(p), s = SM.lerp(from, 1, e) + (p >= 1 ? 0 : 0);
    return { transform: `scale(${s}) rotate(${SM.lerp(rot, 0, e)}deg)`, opacity: Math.min(1, p * 3) };
  };
  /** mask reveal amount (0..100 %) for clip-path inset reveals */
  SM.reveal = (t, t0, dur = 0.45, ease = SM.ease.outExpo) => 100 * SM.seg(t, t0, dur, ease);
  SM.apply = (el, style) => { for (const k in style) el.style[k] = style[k]; };

  /* ---------- media ---------- */
  /** seek a <video> to time s and wait until the frame is ready (use all-intra encodes: ffmpeg -g 1) */
  SM.seekVideo = (v, s) => new Promise((res) => {
    const target = Math.max(0, Math.min(s, (v.duration || s) - 0.001));
    if (Math.abs(v.currentTime - target) < 1e-4 && v.readyState >= 2) return res();
    const done = () => { v.removeEventListener("seeked", done); res(); }; v.addEventListener("seeked", done); v.currentTime = target;
  });
  const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("image failed: " + src)); i.src = src; });
  const loadVid = (src) => new Promise((res, rej) => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = src; v.onloadeddata = () => res(v); v.onerror = () => rej(new Error("video failed: " + src)); });

  /**
   * Register the film. Sets window.DUR, window.render, window.READY per the render contract.
   * SM.film({ dur, w, h, images:{key:src}, videos:{key:src}, fonts:["700 100px Karantina"], setup(assets), render(t, assets) })
   * w/h set window.W/H and the CSS vars --W/--H (use them for page size instead of hard-coded px).
   */
  SM.film = async ({ dur, w, h, images = {}, videos = {}, fonts = [], setup, render }) => {
    G.DUR = dur; G.READY = false;
    // frame size: the renderer reads window.W/H, so a forgotten --w/--h can't produce a wrong-size film
    if (w && h) { G.W = w; G.H = h; const r = document.documentElement.style; r.setProperty("--W", w + "px"); r.setProperty("--H", h + "px"); }
    const assets = { img: {}, vid: {} };
    for (const [k, s] of Object.entries(images)) assets.img[k] = await loadImg(s);
    for (const [k, s] of Object.entries(videos)) assets.vid[k] = await loadVid(s);
    for (const f of fonts) { await document.fonts.load(f, "אבג ABC abc 0123"); if (!document.fonts.check(f, "אבג ABC")) console.error("FONT NOT LOADED: " + f); }
    await document.fonts.ready;
    if (setup) await setup(assets);
    G.render = (t) => render(Math.max(0, Math.min(t, dur - 1e-6)), assets);
    await G.render(0);
    G.READY = true;
    // live preview: open the page in a browser and use ?t=12.5 to freeze, or ?play to loop in real time
    const q = new URLSearchParams(location.search);
    if (q.has("t")) G.render(+q.get("t"));
    else if (q.has("play")) { const t0 = performance.now(); const loop = async () => { await G.render(((performance.now() - t0) / 1000) % dur); requestAnimationFrame(loop); }; loop(); }
  };

  G.SM = SM;
})(window);
