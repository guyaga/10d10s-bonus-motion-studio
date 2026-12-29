/* Torn-paper helpers for the paper-storybook template (M-02 + M-50 merge).
   Lifted from M-50 index.html (lab, Oct 2026). Pure functions of their inputs and a 12 fps boil index; seeded only.
   Usage:
     const TP = TornPaper({ W: 1920, H: 1080, S: 1 });           // S = 2 for a ?hq=1 4K pass (ctx.scale(S,S) everywhere)
     const tear = TP.makeTear({ seed: 31, A: [1560, 0], B: [420, 1080], flapAt: [1900, 60], fly: [1, -.75], rot: .42, odir: [-1, .1], orot: -.08 });
     TP.drawTear(ctx, tear, oldCanvas, newCanvas, t - T);          // inside a tear window; see TP.window
   Canvases passed in are full-frame (W*S x H*S) renders of the old and new page at time t. */
function TornPaper({ W = 1920, H = 1080, S = 1, timing = { antic: .22, front: .32, lift: .55, otherDelay: .12, otherDur: .44 } } = {}) {
  const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
  const vnoise = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, s), hash(i + 1, s), u) * 2 - 1; };
  const fbm = (x, s) => vnoise(x, s) * .6 + vnoise(x * 2.1, s + 11) * .28 + vnoise(x * 4.3, s + 23) * .12;
  const eIn2 = (k) => k * k, eIn3 = (k) => k * k * k;
  const pathOf = (c, p) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.closePath(); };
  const CREAM = "#FFFDF6";
  // the tear's frame rectangle IS the frame: pieces then end at the page edge (a margin shows bare cream when a piece rotates)
  const RX0 = 0, RY0 = 0, RX1 = W, RY1 = H, CORN = [[RX0, RY0], [RX1, RY0], [RX1, RY1], [RX0, RY1]];

  // seeded tear polyline A->B: 3-octave noise along the normal + an irregular saw tooth; per-side fringe widths 4..13 px
  function tearLine(seed, A, B, { amp = 40, wave = 260, step = 6 } = {}) {
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(2, Math.round(len / step)), tx = (B[0] - A[0]) / len, ty = (B[1] - A[1]) / len, nx = -ty, ny = tx;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, s = u * len, taper = Math.min(1, Math.min(u, 1 - u) * 12);
      const tooth = (hash(seed, i, 5) < .6 ? 1 : -1) * (2.5 + hash(seed, i, 3) * 3.5) * .5;
      const off = (fbm(s / wave, seed) * amp + tooth) * taper;
      pts.push([A[0] + tx * s + nx * off, A[1] + ty * s + ny * off]);
    }
    const nrm = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const wid = (sd) => pts.map((_, i) => 4 + 9 * (.5 + .5 * fbm(i * step / 90, seed + sd)) + (i % 2 ? 1.2 : -.6) * hash(seed + sd, i));
    return { pts, nrm, wA: wid(5), wB: wid(17), seed };
  }
  function perim([x, y]) { const w = RX1 - RX0, h = RY1 - RY0, e = 1;
    if (Math.abs(y - RY0) < e) return (x - RX0) / w; if (Math.abs(x - RX1) < e) return 1 + (y - RY0) / h;
    if (Math.abs(y - RY1) < e) return 2 + (RX1 - x) / w; return 3 + (RY1 - y) / h; }
  function walk(s0, s1) { const out = []; let s = s0; for (let k = 0; k < 4; k++) { const nx = Math.floor(s) + 1, target = s1 > s ? s1 : s1 + 4; if (nx >= target) break; out.push(CORN[nx % 4]); s = nx; } return out; }
  // the two page pieces: line + the frame corners on each side (A and B must lie on the frame edge)
  function tearHalves(L) { const a = L.pts[0], b = L.pts[L.pts.length - 1], sa = perim(a), sb = perim(b);
    return [[...L.pts, ...walk(sb, sa)], [...[...L.pts].reverse(), ...walk(sa, sb)]]; }
  function inPoly(pt, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; }
  function sideOf(poly, L) { let cx = 0, cy = 0; poly.forEach(([x, y]) => { cx += x; cy += y; }); cx /= poly.length; cy /= poly.length; const m = L.pts.length >> 1, p = L.pts[m], n = L.nrm[m]; return Math.sign((cx - p[0]) * n[0] + (cy - p[1]) * n[1]) || 1; }
  function band(L, i0, i1, side, d0, w) { const P = L.pts, N = L.nrm, out = [], back = [];
    for (let i = i0; i <= i1; i++) { const d = side * d0, e = side * (d0 + w[i]); out.push([P[i][0] + N[i][0] * d, P[i][1] + N[i][1] * d]); back.push([P[i][0] + N[i][0] * e, P[i][1] + N[i][1] * e]); }
    return out.concat(back.reverse()); }

  // 1) anticipation: a soft ridge along the line (a in 0..1)
  function drawRidge(c, L, a) { if (a <= 0) return; const P = L.pts, N = L.nrm; c.save(); c.lineJoin = c.lineCap = "round";
    c.strokeStyle = `rgba(255,250,235,${.35 * a})`; c.lineWidth = 16; c.beginPath(); P.forEach((p, i) => { const x = p[0] - N[i][0] * 6 * a, y = p[1] - N[i][1] * 6 * a; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    c.strokeStyle = `rgba(30,18,8,${.25 * a})`; c.lineWidth = 9; c.beginPath(); P.forEach((p, i) => { const x = p[0] + N[i][0] * 8 * a, y = p[1] + N[i][1] * 8 * a; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore(); }
  // 2) the tear front: f 0..1 along the line, a g-px crack showing `src` (the next page), cream lips both sides
  function drawCrack(c, src, L, f, g = 6) {
    if (f <= 0) return; const i1 = Math.max(1, Math.round(f * (L.pts.length - 1)));
    const gw = L.pts.map((_, i) => g * clamp((i1 - i) / 14)), P = L.pts, N = L.nrm, mid = [], back = [];
    for (let i = 0; i <= i1; i++) { mid.push([P[i][0] + N[i][0] * gw[i] / 2, P[i][1] + N[i][1] * gw[i] / 2]); back.push([P[i][0] - N[i][0] * gw[i] / 2, P[i][1] - N[i][1] * gw[i] / 2]); }
    for (const [side, w] of [[1, L.wA], [-1, L.wB]]) { const ww = w.map((v, i) => v * clamp((i1 - i) / 20 + .25)); c.fillStyle = CREAM; pathOf(c, band(L, 0, i1, side, 0, ww)); c.fill(); }
    c.save(); pathOf(c, mid.concat(back.reverse())); c.clip(); c.drawImage(src, 0, 0, W, H); c.restore();
  }
  // 3) one torn half: cast shadow (grows with lift), page image, curl shade toward the tear, fringe + grey inner line, fibres
  function drawPiece(c, src, poly, L, side, tr) {
    let cx = 0, cy = 0; poly.forEach(([x, y]) => { cx += x; cy += y; }); cx /= poly.length; cy /= poly.length;
    const m = L.pts.length >> 1, gx = L.nrm[m][0] * side * (tr.gap || 0), gy = L.nrm[m][1] * side * (tr.gap || 0), lift = tr.lift || 0, w = side > 0 ? L.wA : L.wB;
    c.save(); c.translate(cx + tr.dx + gx, cy + tr.dy + gy); c.rotate(tr.rot || 0); c.scale(tr.scale || 1, tr.scale || 1); c.translate(-cx, -cy);
    c.save(); c.shadowColor = `rgba(30,18,8,${.18 + .2 * lift})`; c.shadowBlur = (6 + 30 * lift) * S; c.shadowOffsetX = (8 + 34 * lift) * S; c.shadowOffsetY = (10 + 40 * lift) * S;
    pathOf(c, poly); c.fillStyle = CREAM; c.fill(); c.restore();                                  // shadow offsets are device px: x S
    c.save(); pathOf(c, poly); c.clip(); c.drawImage(src, 0, 0, W, H);
    if (lift > 0) { const p = L.pts[m], n = L.nrm[m], gr = c.createLinearGradient(p[0], p[1], p[0] + n[0] * side * 320, p[1] + n[1] * side * 320);
      gr.addColorStop(0, `rgba(25,15,5,${.12 * lift + .04})`); gr.addColorStop(1, "rgba(25,15,5,0)"); c.fillStyle = gr; c.fillRect(-3000, -3000, 8000, 8000); }
    c.fillStyle = CREAM; pathOf(c, band(L, 0, L.pts.length - 1, side, 0, w)); c.fill();
    c.strokeStyle = "rgba(130,108,84,.35)"; c.lineWidth = 1; c.beginPath();
    L.pts.forEach((p, i) => { const x = p[0] + L.nrm[i][0] * side * w[i], y = p[1] + L.nrm[i][1] * side * w[i]; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
    c.restore();
    c.strokeStyle = "rgba(255,253,246,.92)"; c.lineWidth = .8; c.lineCap = "round"; c.beginPath();
    const sd = L.seed + (side > 0 ? 101 : 202);
    for (let i = 1; i < L.pts.length - 1; i++) {
      if (hash(sd, i) > .55) continue;                                           // ~75 fibres per 1000 px of edge
      const p = L.pts[i], n = L.nrm[i], out = -side, len = 3 + hash(sd, i, 1) * 7, a = (hash(sd, i, 2) - .5) * 1.3;
      const ox = n[0] * out, oy = n[1] * out, dx = ox * Math.cos(a) - oy * Math.sin(a), dy = ox * Math.sin(a) + oy * Math.cos(a);
      const bx = p[0] - ox * w[i] * .3, by = p[1] - oy * w[i] * .3; c.moveTo(bx, by); c.lineTo(bx + dx * (len + w[i] * .3), by + dy * (len + w[i] * .3));
    }
    c.stroke(); c.restore();
  }
  // a tear spec -> line, halves, which half is the flap (the one containing flapAt)
  function makeTear(d) { const L = tearLine(d.seed, d.A, d.B, d.line || {}), [pA, pB] = tearHalves(L), fa = inPoly(d.flapAt, pA);
    const flap = fa ? pA : pB, other = fa ? pB : pA; return { ...d, L, flap, other, fs: sideOf(flap, L), os: sideOf(other, L) }; }
  const T = timing, window = { from: -T.antic, to: T.front + Math.max(T.lift, T.otherDelay + T.otherDur) };
  // the whole tear at local time u = t - T (u from -antic to window.to). oldC/newC: full-frame canvases of the two pages at t.
  function drawTear(c, tear, oldC, newC, u) {
    const L = tear.L;
    if (u < 0) { c.drawImage(oldC, 0, 0, W, H); drawRidge(c, L, eIn2(seg(u, -T.antic, 0))); return; }
    if (u < T.front) { const f = eIn2(seg(u, 0, T.front)); c.drawImage(oldC, 0, 0, W, H); drawRidge(c, L, 1 - f); drawCrack(c, newC, L, f, 6); return; }
    c.drawImage(newC, 0, 0, W, H);
    const lf = seg(u, T.front, T.front + T.lift), Lf = eIn3(lf), lo = seg(u, T.front + T.otherDelay, T.front + T.otherDelay + T.otherDur), Lo = eIn2(lo);
    const D = 2400, n = Math.hypot(...tear.fly), on = Math.hypot(...tear.odir);
    if (lo < 1) drawPiece(c, oldC, tear.other, L, tear.os, { dx: tear.odir[0] / on * D * .9 * Lo, dy: tear.odir[1] / on * D * .9 * Lo, rot: tear.orot * Lo, scale: 1 + .02 * Lo, lift: .35 * Math.min(1, lo * 4), gap: 1.25 });
    if (lf < 1) drawPiece(c, oldC, tear.flap, L, tear.fs, { dx: tear.fly[0] / n * D * Lf, dy: tear.fly[1] / n * D * Lf, rot: tear.rot * eIn2(lf), scale: 1 + .07 * Math.min(1, lf * 2.5), lift: Math.min(1, lf * 3), gap: 1.25 });
  }
  return { tearLine, tearHalves, makeTear, drawRidge, drawCrack, drawPiece, drawTear, band, window, timing: T };
}
if (typeof module !== "undefined") module.exports = TornPaper;
