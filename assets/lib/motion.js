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
  const EASES = {
    linear: (p) => p,
    inCubic: (p) => p * p * p, outCubic: (p) => 1 - Math.pow(1 - p, 3),
    inOutCubic: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    outQuart: (p) => 1 - Math.pow(1 - p, 4), inQuart: (p) => p * p * p * p,
    outExpo: (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)), inExpo: (p) => (p <= 0 ? 0 : Math.pow(2, 10 * p - 10)),
    inOutExpo: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? Math.pow(2, 20 * p - 10) / 2 : (2 - Math.pow(2, -20 * p + 10)) / 2),
    outBack: (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2),
    inSine: (p) => 1 - Math.cos((p * Math.PI) / 2), outSine: (p) => Math.sin((p * Math.PI) / 2),
    inOutSine: (p) => -(Math.cos(Math.PI * p) - 1) / 2,
    inQuad: (p) => p * p, outQuad: (p) => 1 - (1 - p) * (1 - p), inOutQuad: (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
    inOutQuart: (p) => (p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2),
    outQuint: (p) => 1 - Math.pow(1 - p, 5), inOutQuint: (p) => (p < 0.5 ? 16 * p * p * p * p * p : 1 - Math.pow(-2 * p + 2, 5) / 2),
    /** UI snap: fast start, long settle — cubic-bezier(.16,1,.3,1) look */
    snap: (p) => 1 - Math.pow(1 - p, 5),
  };
  // guard: a misspelt or missing ease (SM.ease.inOutQuartic) throws a clear error naming the valid ones,
  // instead of "E.x is not a function" deep inside a render. Adding eases (SM.ease.myEase = fn) still works.
  SM.ease = new Proxy(EASES, {
    get(o, k) {
      if (typeof k !== "string" || k in o || k === "then" || k === "toJSON") return o[k];
      throw new Error(`SM.ease.${k} does not exist. Valid eases: ${Object.keys(o).join(", ")}`);
    },
  });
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

  /* ---------- keying ---------- */
  /** key a flat-green (#00FF00) image to alpha; returns a canvas. Generate cels "isolated on a perfectly flat solid
   *  pure chroma green (#00FF00) background, no ground, no cast shadow" — the image scripts have no transparent option. */
  SM.chromaKey = (img, { tol = 0.28, soft = 0.12, despill = true } = {}) => {
    const c = document.createElement("canvas"); c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
    const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      const r = a[i] / 255, g = a[i + 1] / 255, b = a[i + 2] / 255, green = g - Math.max(r, b);
      const k = SM.clamp((green - (tol - soft)) / soft); // 0 = keep, 1 = key out
      a[i + 3] = Math.round(a[i + 3] * (1 - k));
      if (despill && green > 0) a[i + 1] = Math.round(Math.max(r, b) * 255 + (a[i + 1] - Math.max(r, b) * 255) * 0.15);
    }
    x.putImageData(d, 0, 0); return c;
  };

  /* ---------- media ---------- */
  /** seek a <video> to time s and wait until the frame is ready (use all-intra encodes: ffmpeg -g 1) */
  SM.seekVideo = (v, s) => new Promise((res) => {
    const target = Math.max(0, Math.min(s, (v.duration || s) - 0.001));
    if (Math.abs(v.currentTime - target) < 1e-4 && v.readyState >= 2) return res();
    const done = () => { v.removeEventListener("seeked", done); res(); }; v.addEventListener("seeked", done); v.currentTime = target;
  });
  const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("image failed: " + src)); i.src = src; });
  const loadVid = (src) => new Promise((res, rej) => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = src; v.onloadeddata = () => res(v); v.onerror = () => rej(new Error("video failed: " + src)); });

  /* ---------- formats: one page, two layouts (16:9 + 9:16), recomposed, never cropped (references/formats.md) ---------- */
  const AR_SIZE = { "16x9": [1920, 1080], "9x16": [1080, 1920] };
  const normAR = (s) => {
    const k = String(s == null ? "" : s).trim().toLowerCase().replace(/[:/_ -]/g, "x");
    return k === "16x9" || k === "wide" || k === "landscape" ? "16x9" : k === "9x16" || k === "tall" || k === "portrait" || k === "vertical" ? "9x16" : null;
  };
  // the current format: window.FORMAT when SM.format() ran, else derived from window.W/H (16:9 when nothing is set)
  const curFormat = () => G.FORMAT || (G.W > 0 && G.H > G.W ? { ar: "9x16", W: G.W, H: G.H, wide: false, tall: true } : { ar: "16x9", W: G.W || 1920, H: G.H || 1080, wide: true, tall: false });
  /**
   * Pick the frame format from the URL (?ar=16x9 | ?ar=9x16; default = the style's native one) and size the page for it.
   *   const F = SM.format({ native: "16x9", canvas: "#c" });   // call once, at load, before SM.film
   * Sets window.FORMAT = { ar, W, H, native, isNative, wide, tall, pick(), safe() }, window.W/H, the CSS vars --W/--H,
   * the class "ar16x9" / "ar9x16" on <html> (scope adapted-format CSS under it so the native render can't change),
   * and width/height of the canvases given in `canvas` (selector, element or array). SM.film then takes w/h from it.
   * Only layout may depend on the format: DUR, the schedule and the audio stay format-independent.
   */
  SM.format = ({ native = "16x9", canvas = null, sizes = {} } = {}) => {
    const nat = normAR(native) || "16x9";
    let raw = null; try { raw = new URLSearchParams(location.search).get("ar"); } catch (e) { /* no location (node) */ }
    const q = normAR(raw);
    if (raw && !q) console.error(`SM.format: unknown ?ar=${raw} (use 16x9 or 9x16); rendering the native ${nat}`);
    const ar = q || nat, [W, H] = sizes[ar] || AR_SIZE[ar];
    const F = { ar, W, H, native: nat, isNative: ar === nat, wide: ar === "16x9", tall: ar === "9x16" };
    F.pick = (v) => SM.pick(v, F); F.safe = (o) => SM.safe(o, F);
    G.FORMAT = F; G.W = W; G.H = H;
    if (typeof document !== "undefined") {
      const de = document.documentElement; de.classList.remove("ar16x9", "ar9x16"); de.classList.add("ar" + ar);
      de.style.setProperty("--W", W + "px"); de.style.setProperty("--H", H + "px");
      const list = canvas == null ? [] : Array.isArray(canvas) ? canvas : [canvas];
      for (const c of list) for (const el of typeof c === "string" ? document.querySelectorAll(c) : [c]) {
        if (!el) continue; el.width = W; el.height = H;
      }
    }
    return F;
  };
  /**
   * Per-format value: SM.pick({ wide: a, tall: b }) or SM.pick({ "16x9": a, "9x16": b }). Values can be anything
   * (numbers, layout objects, camera keys). Throws when the current format has no value, so a missing layout is loud.
   */
  SM.pick = (v, F = curFormat()) => {
    if (v && Object.prototype.hasOwnProperty.call(v, F.ar)) return v[F.ar];
    const k = F.tall ? "tall" : "wide";
    if (v && Object.prototype.hasOwnProperty.call(v, k)) return v[k];
    throw new Error(`SM.pick: no value for ${F.ar} (give "${F.ar}" or "${k}")`);
  };
  /**
   * The safe box for the current format, in frame pixels: { x0, y0, x1, y1, w, h, cx, cy }.
   *  9:16 → the Instagram Reels / TikTok / Shorts box x 60–960, y 250–1500, inset by default 28 px (sides/top) and
   *         20 px (bottom) for type: x 88–932, y 278–1480. Its centre x is 510, not 540 (the right UI column is wider).
   *  16:9 → title-safe (5 %): x 96–1824, y 54–1026.
   * { inset: 0 } gives the raw box; a number insets all sides; { x, top, bottom } per side. Scales with W (720x1280 etc.).
   */
  SM.safe = ({ inset } = {}, F = curFormat()) => {
    const W = F.W, H = F.H, k = F.tall ? W / 1080 : W / 1920;
    const box = F.tall ? [60, 250, 960, 1500] : [96, 54, 1824, 1026];
    let s = inset === undefined ? (F.tall ? { x: 28, top: 28, bottom: 20 } : 0) : inset;
    if (typeof s === "number") s = { x: s, top: s, bottom: s };
    const x0 = (box[0] + (s.x || 0)) * k, x1 = (box[2] - (s.x || 0)) * k, y0 = (box[1] + (s.top || 0)) * k, y1 = (box[3] - (s.bottom || 0)) * k;
    return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  };
  /**
   * Cover-crop source rect for an image/video of size sw x sh into a dw x dh frame: [sx, sy, sWidth, sHeight] for drawImage.
   * fx/fy (0..1) = the focus point to keep centred (a tracked crop: pass fx(t) from your own keys); zoom ≥ 1 crops tighter.
   */
  SM.coverSrc = (sw, sh, dw, dh, { fx = 0.5, fy = 0.5, zoom = 1 } = {}) => {
    const s = Math.max(dw / sw, dh / sh) * zoom, cw = dw / s, ch = dh / s;
    return [SM.clamp(fx * sw - cw / 2, 0, sw - cw), SM.clamp(fy * sh - ch / 2, 0, sh - ch), cw, ch];
  };
  let fitCtx = null;
  /**
   * Canvas type fit: the largest px size at which `text` (a string or an array of lines: fits the widest) set in `font`
   * stays ≤ maxW. `font` is a CSS font string; its px size is the default maximum ("800 160px 'Suez One'").
   * Returns { px, font, w } (font with the fitted size, measured width). Set letterSpacing if you draw with it.
   */
  SM.fitFont = (text, font, maxW, { max = null, min = 8, letterSpacing = "0px" } = {}) => {
    const m = /^(.*?)(\d+(?:\.\d+)?)px(.*)$/.exec(font); if (!m) throw new Error(`SM.fitFont: font needs a px size: ${font}`);
    fitCtx = fitCtx || document.createElement("canvas").getContext("2d");
    const lines = Array.isArray(text) ? text : [text], f = (px) => `${m[1]}${px}px${m[3]}`;
    const width = (px) => { fitCtx.font = f(px); fitCtx.letterSpacing = letterSpacing; return Math.max(...lines.map((l) => fitCtx.measureText(l).width)); };
    const top = max != null ? max : +m[2]; let px = top, w = width(px);
    if (w > maxW) { px = Math.max(min, Math.floor((top * maxW) / w)); w = width(px); while (w > maxW && px > min) { px--; w = width(px); } }
    return { px, font: f(px), w };
  };
  /**
   * DOM type fit for single-line (white-space:nowrap) titles: sets el's font-size to the largest px in [minPx, maxPx] whose
   * rendered text is ≤ maxW wide and returns it. Deterministic (measures laid-out text); call it in setup or per frame.
   * In RTL a nowrap line wider than its box spills to the LEFT and looks off-centre: fit it instead.
   */
  SM.fitText = (el, maxW, maxPx, minPx = 12) => {
    const r = document.createRange(), w = () => { r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    let px = maxPx; el.style.fontSize = px + "px"; let cw = w();
    if (cw > maxW) { px = Math.max(minPx, Math.floor((maxPx * maxW) / cw)); el.style.fontSize = px + "px"; cw = w();
      while (cw > maxW && px > minPx) { px--; el.style.fontSize = px + "px"; cw = w(); } }
    return px;
  };
  /** do items of these widths fit on one row of `width` with `gap` between them? (side-by-side pairs often don't in 9:16: stack them) */
  SM.fitsRow = (widths, width, gap = 0) => widths.reduce((s, x) => s + x, 0) + gap * Math.max(0, widths.length - 1) <= width;

  /**
   * Register the film. Sets window.DUR, window.render, window.READY per the render contract.
   * SM.film({ dur, w, h, images:{key:src}, videos:{key:src}, fonts:["400 100px 'Suez One'"], setup(assets), render(t, assets) })
   * w/h set window.W/H and the CSS vars --W/--H (use them for page size instead of hard-coded px).
   * Without w/h, the size comes from SM.format() (window.FORMAT) when the page called it.
   */
  SM.film = async ({ dur, w, h, images = {}, videos = {}, fonts = [], setup, render }) => {
    G.DUR = dur; G.READY = false;
    if (G.FORMAT) {
      if (!(w && h)) { w = G.FORMAT.W; h = G.FORMAT.H; }
      else if (w !== G.FORMAT.W || h !== G.FORMAT.H) console.warn(`SM.film: w/h ${w}x${h} differ from SM.format ${G.FORMAT.W}x${G.FORMAT.H} (${G.FORMAT.ar}); drop w/h and let the format size the film`);
    }
    // frame size: the renderer reads window.W/H, so a forgotten --w/--h can't produce a wrong-size film
    if (w && h) { G.W = w; G.H = h; const r = document.documentElement.style; r.setProperty("--W", w + "px"); r.setProperty("--H", h + "px"); }
    const assets = { img: {}, vid: {} };
    for (const [k, s] of Object.entries(images)) assets.img[k] = await loadImg(s);
    for (const [k, s] of Object.entries(videos)) assets.vid[k] = await loadVid(s);
    // fonts: "400 100px 'Secular One'" or { font: "400 100px 'Secular One'", he: true } (he: this face must have Hebrew glyphs)
    const probe = document.createElement("canvas").getContext("2d");
    const covers = (font, text) => { const m = /^(.*?\d+(?:\.\d+)?px)\s+(.+)$/.exec(font); if (!m) return true;
      // a face that lacks the glyphs renders them with the system fallback — the same width as a font that doesn't exist
      probe.font = `${m[1]} ${m[2]}`; const a = probe.measureText(text).width; probe.font = `${m[1]} "SM_no_such_font_zz"`; return Math.abs(a - probe.measureText(text).width) > 0.5; };
    for (const entry of fonts) {
      const f = typeof entry === "string" ? entry : entry.font, needHe = typeof entry === "object" && entry.he;
      await document.fonts.load(f, "אבג ABC abc 0123");
      if (!covers(f, "ABCabcWMiil 0123456789") && !covers(f, "אבגדה")) console.error("FONT NOT LOADED: " + f); // long mixed string: a real face can match the fallback width on a short one
      else if (!covers(f, "אבגדהוזחט")) (needHe ? console.error : console.warn)((needHe ? "FONT NOT LOADED (no Hebrew glyphs): " : "font has no Hebrew glyphs — don't set Hebrew in it: ") + f);
    }
    await document.fonts.ready;
    if (setup) await setup(assets);
    // guard: a page that declares its own global `function render(t)` and passes render: (t) => render(t) would recurse
    // forever once we assign window.render — re-entrant calls go to the page's original function instead.
    const prior = typeof G.render === "function" ? G.render : null; let depth = 0, warned = false;
    G.render = (t) => {
      const tt = Math.max(0, Math.min(t, dur - 1e-6));
      if (depth > 0) { if (!warned) { warned = true; console.warn("SM.film: a global named `render` shadows the film contract — name your function draw()"); } return prior ? prior(tt, assets) : undefined; }
      depth++; try { return render(tt, assets); } finally { depth--; }
    };
    await G.render(0);
    G.READY = true;
    // live preview: open the page in a browser and use ?t=12.5 to freeze, or ?play to loop in real time
    const q = new URLSearchParams(location.search);
    if (q.has("t")) G.render(+q.get("t"));
    else if (q.has("play")) { const t0 = performance.now(); const loop = async () => { await G.render(((performance.now() - t0) / 1000) % dur); requestAnimationFrame(loop); }; loop(); }
  };

  /* ---------- strokes: write-on (batch 2: M-07, M-08, M-19, M-20, M-03, M-09) ---------- */
  /** resample a polyline [[x,y],...] to ~uniform spacing; returns a path object {pts, cum, len, at(s), tangent(s)} */
  SM.path = (pts, step = 4) => {
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / step));
      for (let k = 1; k <= n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]); }
    const cum = [0]; for (let i = 1; i < out.length; i++) cum.push(cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    const len = cum[cum.length - 1] || 1, N = out.length;
    // clamp the fractional index to N-1 — an unclamped index returns NaN in the last frames (silent audio / missing tip)
    const idx = (s) => { s = SM.clamp(s, 0, len); let lo = 0, hi = N - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; cum[m] < s ? (lo = m) : (hi = m); } const f = cum[hi] > cum[lo] ? (s - cum[lo]) / (cum[hi] - cum[lo]) : 0; return Math.min(N - 1, lo + f); };
    const at = (s) => { const i = idx(s), a = Math.floor(i), b = Math.min(N - 1, a + 1), f = i - a; return [SM.lerp(out[a][0], out[b][0], f), SM.lerp(out[a][1], out[b][1], f)]; };
    const tangent = (s) => { const p = at(s - 2), q = at(s + 2); return Math.atan2(q[1] - p[1], q[0] - p[0]); };
    return { pts: out, cum, len, at, tangent, idx };
  };
  /** curvature-aware timing: returns p→s (arc length) so the pen runs fast on straights and slows into curves */
  SM.curveTime = (path, { slow = 3.5 } = {}) => {
    const P = path.pts, n = P.length, w = new Float32Array(n); let tot = 0;
    for (let i = 1; i < n - 1; i++) { const a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]), b = Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]);
      let d = Math.abs(b - a); if (d > Math.PI) d = 2 * Math.PI - d; w[i] = 1 + slow * d * 6; }
    w[0] = w[n - 1] = 1; const T = new Float32Array(n); for (let i = 1; i < n; i++) { tot += w[i] * (path.cum[i] - path.cum[i - 1]); T[i] = tot; }
    return (p) => { const tt = SM.clamp(p) * tot; let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; T[m] < tt ? (lo = m) : (hi = m); }
      const f = T[hi] > T[lo] ? (tt - T[lo]) / (T[hi] - T[lo]) : 0; return SM.lerp(path.cum[lo], path.cum[hi], f); };
  };
  /** draw a path up to fraction p (0..1) with an optional hand wobble; returns the tip [x,y].
   *  opts: {width, color, wobble px, seed, t (for boil), boilFps, timing: curveTime fn, from (fraction start), cap} */
  SM.writeOn = (ctx, path, p, { width = 4, color = "#111", wobble = 0, seed = 1, t = 0, boilFps = 0, timing = null, from = 0, cap = "round" } = {}) => {
    if (p <= from) return path.at(0);
    const s1 = timing ? timing(p) : p * path.len, s0 = timing ? timing(from) : from * path.len, bs = boilFps ? Math.floor(t * boilFps) : 0;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = cap; ctx.lineJoin = "round"; ctx.beginPath();
    const P = path.pts; let started = false;
    for (let i = 0; i < P.length; i++) { const s = path.cum[i]; if (s < s0) continue; if (s > s1) break;
      const wx = wobble ? SM.noise(s * 0.01, seed + bs) * wobble : 0, wy = wobble ? SM.noise(s * 0.01 + 50, seed + bs) * wobble : 0;
      started ? ctx.lineTo(P[i][0] + wx, P[i][1] + wy) : (ctx.moveTo(P[i][0] + wx, P[i][1] + wy), (started = true)); }
    const tip = path.at(s1); if (started) ctx.lineTo(tip[0], tip[1]); ctx.stroke(); ctx.restore(); return tip;
  };
  /** reveal text right-to-left (Hebrew) with a feathered edge; p 0..1. Position and width use the SAME eased value.
   *  opts: {font, color, align:'right'|'center'|'left', feather px, stroke (px outline in same colour — marker look)} */
  SM.revealRTL = (ctx, text, x, y, p, { font = "700 64px Heebo", color = "#111", align = "right", feather = 24, stroke = 0 } = {}) => {
    if (p <= 0) return; ctx.save(); ctx.font = font; const w = Math.ceil(ctx.measureText(text).width) + stroke * 2 + 4, m = /(\d+)px/.exec(font), fs = m ? +m[1] : 64;
    const c = document.createElement("canvas"); c.width = w + feather * 2; c.height = Math.ceil(fs * 1.6); const x2 = c.getContext("2d");
    x2.font = font; x2.fillStyle = color; x2.textBaseline = "middle"; x2.direction = "rtl"; x2.textAlign = "right";
    if (stroke) { x2.strokeStyle = color; x2.lineWidth = stroke; x2.lineJoin = "round"; x2.strokeText(text, feather + w - stroke, c.height / 2); }
    x2.fillText(text, feather + w - stroke, c.height / 2);
    // mask: visible from the right edge leftward
    const edge = feather + w - SM.clamp(p) * (w + feather); x2.globalCompositeOperation = "destination-in";
    const g = x2.createLinearGradient(edge - feather, 0, edge + feather, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)");
    x2.fillStyle = g; x2.fillRect(0, 0, c.width, c.height);
    const left = align === "right" ? x - w - feather : align === "center" ? x - c.width / 2 : x - feather;
    ctx.drawImage(c, left, y - c.height / 2); ctx.restore(); return edge + left; // x of the reveal front (for a nib/marker sprite)
  };

  /* ---------- Hebrew lines with fixed LTR runs, prices, pills ---------- */
  const HEB = /[֐-׿]/;
  const fontPx = (font) => +((/(\d+(?:\.\d+)?)px/.exec(font) || [0, 48])[1]);
  const scaleFont = (font, k) => font.replace(/(\d+(?:\.\d+)?)px/, (_, n) => (+n * k).toFixed(1) + "px");
  /** a price run for SM.runsRTL: "129 ₪" on screen (digits, thin space, ₪ to their right — Israeli convention).
   *  {before:true} gives "₪129". The ₪ is drawn at curScale× in curFont (default: the run's font) — never set it in
   *  Alef / Suez One / Karantina (their ₪ reads like ש / שח); use Heebo, Rubik or Secular One. */
  SM.price = (amount, { cur = "₪", before = false, font = null, curFont = null, curScale = 0.75, space = 0.14, color = null } = {}) =>
    ({ price: String(amount), cur, before, font, curFont, curScale, space, color });
  /** Lay out one line of mixed Hebrew and fixed-LTR runs (numbers, prices, times, dates) right-to-left.
   *  runs (reading order, placed right→left): "text" | {t, font?, color?, ltr?, gap?, stroke?} | SM.price("129") | {sep:"·"}
   *  Hebrew runs draw RTL, runs without Hebrew letters draw LTR (override with ltr). x is the anchor per opts.align.
   *  opts: {font, color, gap (px between runs; default one space of the base font), align 'right'|'center'|'left',
   *         baseline, measure (true = don't draw), reveal 0..1 (clip opens from the right edge), stroke {w, color}}
   *  Returns {x0, x1, w, parts:[{x0, x1, w}]} — place the next element (a button, a divider) from these, never guess.
   *  Pure: saves/restores ctx and resets letterSpacing, so state from an earlier reveal can't leak in. */
  SM.runsRTL = (ctx, runs, x, y, opts = {}) => {
    const { font = ctx.font, color = ctx.fillStyle, gap = null, align = "right", baseline = "alphabetic", measure = false, reveal = 1, stroke = null } = opts;
    ctx.save(); if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"; ctx.shadowColor = "rgba(0,0,0,0)"; ctx.textBaseline = baseline;
    const mw = (f, s, dir) => { ctx.font = f; ctx.direction = dir; return ctx.measureText(s).width; };
    const parts = runs.map((r0) => {
      const r = typeof r0 === "string" ? { t: r0 } : r0, f = r.font || font, em = fontPx(f);
      if (r.price != null) {
        const cf = scaleFont(r.curFont || f, r.curScale), wn = mw(f, r.price, "ltr"), wc = mw(cf, r.cur, "ltr"), sp = r.space * em;
        return { r, f, cf, kind: "price", wn, wc, sp, w: wn + sp + wc };
      }
      if (r.sep != null) return { r, f, kind: "sep", t: r.sep, w: mw(f, r.sep, "ltr") };
      const t = r.t ?? r.text ?? "", ltr = r.ltr ?? !HEB.test(t);
      return { r, f, kind: ltr ? "ltr" : "rtl", t, w: mw(f, t, ltr ? "ltr" : "rtl") };
    });
    const g0 = gap ?? mw(font, " ", "ltr"), gapAfter = (i) => (i < parts.length - 1 ? parts[i].r.gap ?? g0 : 0);
    const total = parts.reduce((s, p, i) => s + p.w + gapAfter(i), 0);
    const x1 = align === "right" ? x : align === "center" ? x + total / 2 : x + total;
    let cur = x1; for (let i = 0; i < parts.length; i++) { parts[i].x1 = cur; parts[i].x0 = cur - parts[i].w; cur = parts[i].x0 - gapAfter(i); }
    const p = SM.clamp(reveal);
    if (!measure && p > 0) {
      if (p < 1) { const em = fontPx(font) * 2; ctx.beginPath(); ctx.rect(x1 - total * p, y - em * 1.5, total * p, em * 3); ctx.clip(); }
      const put = (s, f, px, dir, c, st) => { ctx.font = f; ctx.direction = dir; ctx.textAlign = "left"; ctx.fillStyle = c;
        if (st) { ctx.strokeStyle = st.color || c; ctx.lineWidth = st.w || 3; ctx.lineJoin = "round"; ctx.strokeText(s, px, y); } ctx.fillText(s, px, y); };
      for (const q of parts) {
        const c = q.r.color || color, st = q.r.stroke || stroke;
        if (q.kind === "price") {
          if (q.r.before) { put(q.r.cur, q.cf, q.x0, "ltr", c, st); put(q.r.price, q.f, q.x0 + q.wc + q.sp, "ltr", c, st); }
          else { put(q.r.price, q.f, q.x0, "ltr", c, st); put(q.r.cur, q.cf, q.x0 + q.wn + q.sp, "ltr", c, st); }
        } else if (q.kind === "sep") put(q.t, q.f, q.x0, "ltr", q.r.color || opts.sepColor || c, st);
        else put(q.t, q.f, q.x0, q.kind, c, st); // textAlign left at the run's left edge works for both directions
      }
    }
    ctx.restore();
    return { x0: x1 - total, x1, w: total, parts: parts.map((q) => ({ x0: q.x0, x1: q.x1, w: q.w })) };
  };
  /** A pill / badge / button sized from the MEASURED text, with generous padding (Guy's rule: never a tight pill).
   *  opts: {text | runs (for SM.runsRTL), font, x, y (vertical centre), align 'right'|'center'|'left' (x = that edge),
   *         padX 0.9 (em, or "24px"), padY 0.5 (em), radius "full" | px, fill, stroke, lineWidth, color, minW, draw}
   *  Height comes from the font's Hebrew/digit ink height, so every badge in one font has the same height.
   *  Returns {x0, y0, w, h, cx, cy}. draw:false only measures. */
  SM.badge = (ctx, { text = "", runs = null, font = "700 44px Heebo", x = 0, y = 0, align = "right", padX = 0.9, padY = 0.5, radius = "full",
    fill = "#111", stroke = null, lineWidth = 3, color = "#fff", minW = 0, draw = true } = {}) => {
    ctx.save(); if ("letterSpacing" in ctx) ctx.letterSpacing = "0px"; ctx.font = font; ctx.textBaseline = "alphabetic";
    const em = fontPx(font), px = (v) => (typeof v === "string" ? parseFloat(v) * (/em$/.test(v) ? em : 1) : v * em);
    const ink = ctx.measureText("אבגדה0123"), asc = ink.actualBoundingBoxAscent || em * 0.72;
    const tw = runs ? SM.runsRTL(ctx, runs, 0, 0, { font, measure: true }).w : (ctx.direction = HEB.test(text) ? "rtl" : "ltr", ctx.measureText(text).width);
    const h = asc + 2 * px(padY), w = Math.max(tw + 2 * px(padX), h, minW);
    const x0 = align === "right" ? x - w : align === "center" ? x - w / 2 : x, y0 = y - h / 2, cx = x0 + w / 2;
    if (draw) {
      const r = Math.min(radius === "full" ? h / 2 : +radius, h / 2, w / 2);
      ctx.beginPath(); ctx.moveTo(x0 + r, y0); ctx.arcTo(x0 + w, y0, x0 + w, y0 + h, r); ctx.arcTo(x0 + w, y0 + h, x0, y0 + h, r);
      ctx.arcTo(x0, y0 + h, x0, y0, r); ctx.arcTo(x0, y0, x0 + w, y0, r); ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
      const base = y + asc / 2; // centre the ink, not the em box
      if (runs) SM.runsRTL(ctx, runs, cx, base, { font, color, align: "center" });
      else { ctx.fillStyle = color; ctx.textAlign = "center"; ctx.direction = HEB.test(text) ? "rtl" : "ltr"; ctx.fillText(text, cx, base); }
    }
    ctx.restore(); return { x0, y0, w, h, cx, cy: y };
  };

  /* ---------- stamps, gold, tone (M-19, M-22, M-13) ---------- */
  /** rubber stamp as its own canvas (erosion must be destination-out on its OWN canvas). CTA stamps: erode ≤0.15 */
  SM.stamp = (label, { font = "700 72px Heebo", color = "#c8102e", pad = 26, border = 7, erode = 0.3, seed = 3, rotate = -0.08 } = {}) => {
    const m = document.createElement("canvas").getContext("2d"); m.font = font; const tw = m.measureText(label).width, fs = +(/(\d+)px/.exec(font) || [0, 72])[1];
    const w = Math.ceil(tw + pad * 2 + border * 4), h = Math.ceil(fs * 1.35 + pad * 2), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
    x.strokeStyle = x.fillStyle = color; x.lineWidth = border; x.strokeRect(border, border, w - border * 2, h - border * 2); x.lineWidth = border * 0.45; x.strokeRect(border * 2.4, border * 2.4, w - border * 4.8, h - border * 4.8);
    x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; x.fillText(label, w / 2, h / 2 + fs * 0.04);
    x.globalCompositeOperation = "destination-out"; const r = SM.rng(seed);
    for (let i = 0; i < w * h * 0.004 * erode; i++) { x.globalAlpha = 0.4 + r() * 0.6; x.beginPath(); x.arc(r() * w, r() * h, 0.6 + r() * 2.6 * erode, 0, 6.283); x.fill(); }
    c.rotate = rotate; return c;
  };
  /** stamp slam transform for drawing a stamp canvas: {s, a, rot, y} — overshoots then lands at t0+dur */
  SM.stampSlam = (t, t0, { dur = 0.16, from = 1.6 } = {}) => { const p = SM.seg(t, t0, dur); return { s: p <= 0 ? from : SM.lerp(from, 1, SM.ease.outQuad(p)), a: p <= 0 ? 0 : Math.min(1, p * 4), landed: p >= 1 }; };
  /** gold: a banded vertical gradient with an animated offset (fill text/lines with it) */
  SM.gold = (ctx, y0, y1, off = 0, bands = ["#6b4a12", "#e7c46a", "#fff2c2", "#c9953b", "#7a5418"]) => {
    const g = ctx.createLinearGradient(0, y0, 0, y1); bands.forEach((c, i) => g.addColorStop(((i / (bands.length - 1)) + off) % 1, c)); return g; };
  /** sheen sweep: call draw(ctx) twice — once normally, once with this gradient (source-atop does not work on an opaque canvas) */
  SM.sheen = (ctx, x0, x1, p, width = 160, color = "rgba(255,248,225,0.85)") => {
    const cx = SM.lerp(x0 - width, x1 + width, SM.clamp(p)), g = ctx.createLinearGradient(cx - width, 0, cx + width, 0);
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, color); g.addColorStop(1, "rgba(255,255,255,0)"); return g; };
  /** gradient halftone: dot radius = amt(u,v) in 0..1 over the rect, batched into one path */
  SM.tone = (ctx, x, y, w, h, { cell = 12, amt = () => 0.5, color = "#0C0B0B", angle = Math.PI / 4 } = {}) => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = color; ctx.beginPath();
    const ca = Math.cos(angle), sa = Math.sin(angle), R = Math.hypot(w, h) / 2 + cell, cx = x + w / 2, cy = y + h / 2;
    for (let yy = -R; yy < R; yy += cell) for (let xx = -R; xx < R; xx += cell) {
      const px = cx + xx * ca - yy * sa, py = cy + xx * sa + yy * ca; if (px < x - cell || px > x + w + cell || py < y - cell || py > y + h + cell) continue;
      const r = cell * 0.72 * SM.clamp(amt((px - x) / w, (py - y) / h)); if (r > 0.2) { ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, 6.283); } }
    ctx.fill(); ctx.restore();
  };
  /** seamless paper pattern (blobs drawn with ±size wrap, so no tiling grid) */
  SM.paperPattern = (ctx, hex = "#efe6d4", { seed = 7, size = 512, spots = 900, strength = 0.06 } = {}) => {
    const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d"); x.fillStyle = hex; x.fillRect(0, 0, size, size); const r = SM.rng(seed);
    for (let i = 0; i < spots; i++) { const px = r() * size, py = r() * size, rad = 2 + r() * 26, dark = r() < 0.5; x.fillStyle = dark ? `rgba(60,40,20,${strength * r()})` : `rgba(255,255,255,${strength * 1.4 * r()})`;
      for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) { x.beginPath(); x.arc(px + dx, py + dy, rad, 0, 6.283); x.fill(); } }
    return ctx.createPattern(c, "repeat");
  };

  /* ---------- space: iso + one-point perspective (M-30, M-19, M-20) ---------- */
  SM.iso = {
    /** world (x right-back, y left-back, z up) → screen */
    project: (x, y, z, { s = 60, ox = 960, oy = 540 } = {}) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s],
    /** shaded box: colours {t top, l left, r right}; returns the top-face polygon */
    box: (ctx, x, y, z, dx, dy, dz, { t = "#eee", l = "#bbb", r = "#999" } = {}, o = {}) => {
      const P = (a, b, c) => SM.iso.project(a, b, c, o), poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.fill(); };
      poly([P(x, y + dy, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)], l);
      poly([P(x + dx, y, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x + dx, y, z + dz)], r);
      const top = [P(x, y, z + dz), P(x + dx, y, z + dz), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)]; poly(top, t); return top;
    },
    /** set a transform so drawing in (u,v) units lands flat and READABLE (u runs screen-right) on a face:
     *  'x' = right wall at x (anchor at the wall's far-y corner: pass y + dy; u runs toward −y), 'y' = left wall at y (u runs +x), 'top'. */
    face: (ctx, face, x, y, z, o = {}) => { const P = (a, b, c) => SM.iso.project(a, b, c, o), p0 = P(x, y, z);
      const u = face === "x" ? P(x, y - 1, z) : P(x + 1, y, z), v = face === "top" ? P(x, y + 1, z) : P(x, y, z - 1);
      ctx.setTransform(u[0] - p0[0], u[1] - p0[1], v[0] - p0[0], v[1] - p0[1], p0[0], p0[1]); },
    /** soft ground shadow ellipse under a footprint */
    shadow: (ctx, x, y, dx, dy, o = {}, alpha = 0.18) => { const c = SM.iso.project(x + dx / 2, y + dy / 2, 0, o), s = o.s || 60; ctx.save(); ctx.fillStyle = `rgba(0,0,0,${alpha})`; ctx.beginPath(); ctx.ellipse(c[0] + s * 0.2, c[1] + s * 0.12, (dx + dy) * s * 0.55, (dx + dy) * s * 0.28, 0, 0, 6.283); ctx.fill(); ctx.restore(); },
  };
  /** one-point perspective: screen scale of a layer at depth z for a camera dolly at c (F = focal). Draw the final scene at the last layer's depth:
   *  ctx.translate(VP) ; ctx.scale(sc/S) ; ctx.translate(-VP). Fade passed layers by their scale so huge curves never cross the corners. */
  SM.depthScale = (z, c, F = 1) => F / Math.max(1e-3, z - c);

  /* ---------- camera keys with hard cuts (M-22, M-12) ---------- */
  /** keys: [[t, x, y, s, cut?], ...] — a cut key jumps; others ease (inOutSine) from the previous key. Returns t → {x,y,s} */
  SM.camKeys = (keys, ease = SM.ease.inOutSine) => (t) => {
    let k = keys[0]; for (const kk of keys) if (t >= kk[0]) k = kk; const i = keys.indexOf(k), n = keys[i + 1];
    if (!n || n[4]) return { x: k[1], y: k[2], s: k[3] }; // hold (plus any per-shot push you add) until a cut or the end
    const p = ease(SM.clamp((t - k[0]) / (n[0] - k[0]))); return { x: SM.lerp(k[1], n[1], p), y: SM.lerp(k[2], n[2], p), s: SM.lerp(k[3], n[3], p) };
  };

  /* ---------- clips: fill 8–10 s from one 5 s clip (M-34, M-36) ---------- */
  /** closed-form time remap: play at 1× to tPush, ease to a stop over easeDur, then drift back at `back`×; returns film t → clip t */
  SM.remap = (t, { tPush = 3.2, easeDur = 1.2, back = 0.9, clipDur = 5 } = {}) => {
    if (t <= tPush) return t; const e = Math.min(t - tPush, easeDur), stop = tPush + easeDur / 2; // area under a linear 1→0 ramp = easeDur/2
    if (t <= tPush + easeDur) return tPush + e - (e * e) / (2 * easeDur);
    return Math.max(0, Math.min(clipDur - 0.04, stop - (t - tPush - easeDur) * back));
  };
  /** draw a video at fractional clip time with a cross-blend of the two neighbouring source frames (smooth slow motion) */
  SM.drawVideoBlended = async (ctx, v, clipT, fps = 24, dx = 0, dy = 0, dw = ctx.canvas.width, dh = ctx.canvas.height) => {
    const f = clipT * fps, a = Math.floor(f), frac = f - a;
    await SM.seekVideo(v, (a + 0.5) / fps); ctx.globalAlpha = 1; ctx.drawImage(v, dx, dy, dw, dh);
    if (frac > 0.02) { await SM.seekVideo(v, (a + 1.5) / fps); ctx.globalAlpha = frac; ctx.drawImage(v, dx, dy, dw, dh); ctx.globalAlpha = 1; }
  };

  G.SM = SM;
})(window);
