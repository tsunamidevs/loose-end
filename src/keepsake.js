// A photograph becomes a knitted keepsake, all on the player's own device. Nothing is loaded before it is asked for, nothing is ever sent.
// find: a small network marks the thing in the picture. knit: the outline is filled out like a cushion, then rounds of equal distance from the cast-on, as in making/code/knit.py
let session = null, B = '';
async function get(name, on) {
  const r = await fetch(B + name); if (!r.ok) throw new Error('missing ' + name); const rd = r.body.getReader(), P = [];
  for (;;) { const { done, value } = await rd.read(); if (done) break; P.push(value); on(value.length); } return new Uint8Array(await new Blob(P).arrayBuffer());
}
export async function ready(progress, from) {
  if (session) return; B = from; const ALL = 23075033e0; let n = 0; const on = k => progress(Math.min(1, (n += k) / ALL));
  const [wasm, net, kind] = await Promise.all([get('ort.wasm', on), get('find.onnx', on), get('creature.onnx', on)]), ort = await import(B + 'ort.js');
  Object.assign(ort.env.wasm, { numThreads: 1, proxy: false, wasmBinary: wasm.buffer, wasmPaths: { mjs: B + 'ort-load.js', wasm: B + 'ort.wasm' } }); session = { ort, s: await ort.InferenceSession.create(net, { executionProviders: ['wasm'] }), who: await ort.InferenceSession.create(kind, { executionProviders: ['wasm'] }) };
}
const canvas = (w, h) => new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
async function look(pic, x0, y0, bw, bh, S) { // one look at a part of the picture: S x S numbers, how surely each belongs to the thing
  const sm = canvas(S, S); sm.fillStyle = '#fff'; sm.fillRect(0, 0, S, S); sm.imageSmoothingQuality = 'high'; sm.drawImage(pic, x0, y0, bw, bh, 0, 0, S, S);
  const d = sm.getImageData(0, 0, S, S).data, x = new Float32Array(3 * S * S); let mx = 1; for (let i = 0; i < d.length; i++) if (i % 4 < 3) mx = Math.max(mx, d[i]);
  for (let i = 0; i < S * S; i++) for (let c = 0; c < 3; c++) x[c * S * S + i] = (d[i * 4 + c] / mx - [.485, .456, .406][c]) / [.229, .224, .225][c];
  const { s, ort } = session, y = (await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, S, S]) }))[s.outputNames[0]].data; let lo = 1, hi = 0; for (let i = 0; i < S * S; i++) { lo = Math.min(lo, y[i]); hi = Math.max(hi, y[i]); }
  const mc = canvas(S, S), md = mc.createImageData(S, S); for (let i = 0; i < S * S; i++) { md.data[i * 4] = 255 * (y[i] - lo) / (hi - lo + 1e-6); md.data[i * 4 + 3] = 255; } mc.putImageData(md, 0, 0); return { c: mc.canvas, hi };
}
const bounds = (mask, w, h) => { let x0 = w, x1 = -1, y0 = h, y1 = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x] > .5) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };
export async function find(img, fine = 320) { // the picture, at most 640 px, and for each pixel how surely it belongs to the thing
  const W0 = img.naturalWidth || img.width, H0 = img.naturalHeight || img.height, k = Math.min(1, 640 / Math.max(W0, H0)), w = Math.max(8, Math.round(W0 * k)), h = Math.max(8, Math.round(H0 * k)), full = canvas(w, h);
  full.fillStyle = '#fff'; full.fillRect(0, 0, w, h); full.imageSmoothingQuality = 'high'; full.drawImage(img, 0, 0, w, h);
  const lay = (c, x, y, bw, bh) => { const g = canvas(w, h); g.imageSmoothingQuality = 'high'; g.drawImage(c, x, y, bw, bh); const d = g.getImageData(0, 0, w, h).data, m = new Float32Array(w * h); for (let i = 0; i < w * h; i++) m[i] = d[i * 4] / 255; return m; };
  const one = await look(full.canvas, 0, 0, w, h, 224); let mask = lay(one.c, 0, 0, w, h), same = 1; const [x0, y0, x1, y1] = bounds(mask, w, h);
  if (x1 > x0) { // a second look, only at the thing
    const e = .14 * Math.max(x1 - x0, y1 - y0) + 4, X = Math.max(0, x0 - e), Y = Math.max(0, y0 - e), bw = Math.min(w, x1 + e) - X, bh = Math.min(h, y1 + e) - Y;
    { const two = await look(full.canvas, X, Y, bw, bh, fine), m2 = lay(two.c, X, Y, bw, bh); let both = 0, any = 0; for (let i = 0; i < w * h; i++) { const a = mask[i] > .5, b = m2[i] > .5; if (a && b) both++; if (a || b) any++; } same = both / (any || 1); mask = same > .45 ? m2 : mask.map((v, i) => Math.max(v, m2[i])); }
  }
  const raw = mask, rgb = full.getImageData(0, 0, w, h).data; mask = follow(mask, rgb, w, h, Math.max(3, Math.round(Math.max(w, h) * .009)));
  let half = 0, whole = 0; for (const v of raw) { if (v > .5) whole++; if (v > .15 && v < .85) half++; } // how much of it is only perhaps the thing
  return { w, h, rgb, mask, fuzz: half / (whole || 1), sure: one.hi, same, ...await alive(full.canvas, mask, w, h) };
}
// the edge of the mask moves to the edge in the photograph (guided filter, He, Sun and Tang 2010, on the three colours one by one)
function follow(mask, rgb, w, h, r) {
  const box = a => { const o = new Float32Array(w * h), t = new Float32Array(w * h); for (let y = 0; y < h; y++) { let s = 0; for (let x = -r; x < w; x++) { if (x + r < w) s += a[y * w + x + r]; if (x - r - 1 >= 0) s -= a[y * w + x - r - 1]; if (x >= 0) t[y * w + x] = s / (Math.min(w - 1, x + r) - Math.max(0, x - r) + 1); } } for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y < h; y++) { if (y + r < h) s += t[(y + r) * w + x]; if (y - r - 1 >= 0) s -= t[(y - r - 1) * w + x]; if (y >= 0) o[y * w + x] = s / (Math.min(h - 1, y + r) - Math.max(0, y - r) + 1); } } return o; };
  const n = w * h, mp = box(mask), sum = new Float32Array(n), wt = new Float32Array(n); for (let c = 0; c < 3; c++) {
    const I = new Float32Array(n), II = new Float32Array(n), Ip = new Float32Array(n); for (let i = 0; i < n; i++) { I[i] = rgb[i * 4 + c] / 255; II[i] = I[i] * I[i]; Ip[i] = I[i] * mask[i]; } const mi = box(I), mii = box(II), mip = box(Ip), A = new Float32Array(n), Bb = new Float32Array(n), V = new Float32Array(n);
    for (let i = 0; i < n; i++) { const va = mii[i] - mi[i] * mi[i], co = mip[i] - mi[i] * mp[i]; A[i] = co / (va + .0015); Bb[i] = mp[i] - A[i] * mi[i]; V[i] = co * co / (va + .0015) + 1e-6; } const ma = box(A), mb = box(Bb); for (let i = 0; i < n; i++) { sum[i] += (ma[i] * I[i] + mb[i]) * V[i]; wt[i] += V[i]; } }
  return mask.map((v, i) => v > .97 ? v : v < .03 ? v : Math.min(1, Math.max(0, .35 * v + .65 * sum[i] / wt[i])));
}
// does it look like an animal or a cuddly toy? Only then it gets eyes. The first 398 of the 1000 things this network knows are animals, number 850 is a teddy bear
async function alive(pic, mask, w, h) {
  let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mask[y * w + x] > .5) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 <= x0) return { alive: 0 };
  const k = Math.max(x1 - x0, y1 - y0) * 1.15, S = 224, c = canvas(S, S); c.fillStyle = '#888'; c.fillRect(0, 0, S, S); c.imageSmoothingQuality = 'high'; c.drawImage(pic, (x0 + x1 - k) / 2, (y0 + y1 - k) / 2, k, k, 0, 0, S, S); const y = await name(c), m = Math.max(...y), e = y.map(v => Math.exp(v - m)), all = e.reduce((a, b) => a + b);
  return { alive: (e.slice(0, 398).reduce((a, b) => a + b) + e[850]) / all };
}
async function name(c) { // 1000 numbers: what the small network thinks it could be
  const { who, ort } = session, S = 224, x = new Float32Array(3 * S * S), d = c.getImageData(0, 0, S, S).data; for (let i = 0; i < S * S; i++) for (let c = 0; c < 3; c++) x[c * S * S + i] = (d[i * 4 + c] / 255 - [.485, .456, .406][c]) / [.229, .224, .225][c];
  return Array.from((await who.run({ [who.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, S, S]) }))[who.outputNames[0]].data);
}
// distance to the nearest place where on[] is false, in cells (exact, two passes)
function far(on, w, h) {
  const INF = 1e12, f = new Float64Array(Math.max(w, h)), D = new Float64Array(w * h), v = new Int32Array(Math.max(w, h)), z = new Float64Array(Math.max(w, h) + 1);
  const line = (n, at, set) => {
    for (let q = 0; q < n; q++) f[q] = at(q); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) { let s; do { const p = v[k]; s = (f[q] + q * q - f[p] - p * p) / (2 * q - 2 * p); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; }
    k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; set(q, (q - v[k]) ** 2 + f[v[k]]); }
  };
  for (let i = 0; i < w * h; i++) D[i] = on[i] ? 1e7 : 0; for (let x = 0; x < w; x++) line(h, y => D[y * w + x], (y, a) => { D[y * w + x] = a; }); for (let y = 0; y < h; y++) line(w, x => D[y * w + x], (x, a) => { D[y * w + x] = a; }); return D.map(Math.sqrt);
}
const lab = (r, g, b) => {
  const f = v => (v /= 255) > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92, q = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + .1379, R = f(r), G = f(g), U = f(b), X = q((.4124 * R + .3576 * G + .1805 * U) / .9505), Y = q(.2126 * R + .7152 * G + .0722 * U), Z = q((.0193 * R + .1192 * G + .9505 * U) / 1.089);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mixed = (a, b, u) => a.map((v, c) => v + (b[c] - v) * u);

// even light: small steps from place to place are light and shade and are taken out, sharp steps are colour and stay (Land's retinex, on a small grid)
function even(rgb, on, w, h) {
  const M = 96, k = Math.max(w, h) / M, W = Math.ceil(w / k), H = Math.ceil(h / k), L = new Float32Array(W * H), ok = new Uint8Array(W * H), id = (x, y) => Math.min(h - 1, (y + .5) * k | 0) * w + Math.min(w - 1, (x + .5) * k | 0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let a = 0, n = 0; for (let v = 0; v < 3; v++) for (let u = 0; u < 3; u++) { const j = id(x + (u - 1) / 3, y + (v - 1) / 3); if (on[j]) { a += Math.log(9 + rgb[j * 4] * .3 + rgb[j * 4 + 1] * .59 + rgb[j * 4 + 2] * .11); n++; } } if (n > 4) { L[y * W + x] = a / n; ok[y * W + x] = 1; } }
  const keep = d => { const a = Math.abs(d), t = Math.min(1, Math.max(0, (a - .1) / .16)); return d * t; }, U = L.slice(), D = [1, -1, W, -W];
  for (let q = 0; q < 500; q++) for (let c = 0; c < 2; c++) for (let y = 0; y < H; y++) for (let x = (y + c) & 1; x < W; x += 2) { const i = y * W + x; if (!ok[i]) continue; let a = .004 * L[i], n = .004; for (let z = 0; z < 4; z++) { if ((z === 0 && x === W - 1) || (z === 1 && !x)) continue; const j = i + D[z]; if (j < 0 || j >= W * H || !ok[j]) continue; a += U[j] + keep(L[i] - L[j]); n++; } U[i] += 1.85 * (a / n - U[i]); }
  const of = [], ou = []; for (let i = 0; i < W * H; i++) if (ok[i]) { of.push(L[i]); ou.push(U[i]); } if (!of.length) return () => 1; const at = (a, p) => a.sort((x, y) => x - y)[Math.min(a.length - 1, a.length * p | 0)], lift = at(of, .7) - at(ou, .7);
  return (x, y) => { const i = Math.min(H - 1, y / k | 0) * W + Math.min(W - 1, x / k | 0); return ok[i] ? Math.min(4, Math.max(.6, Math.exp((U[i] + lift - L[i]) * .85))) : 1; };
}
// a cast shadow is a flat ribbon on the ground: low, wide, and thin from top to bottom
function flat(on, N) {
  let y0 = N, y1 = 0; for (let i = 0; i < N * N; i++) if (on[i]) { y0 = Math.min(y0, i / N | 0); y1 = Math.max(y1, i / N | 0); } const low = y1 - (y1 - y0) * .16, gone = [];
  for (let x = 0; x < N; x++) for (let y = 1; y < N; y++) if (on[y * N + x] && !on[(y - 1) * N + x]) { let e = y; while (e < N && on[e * N + x]) e++; if (y > low && e - y < N * .07) gone.push([x, y, e]); y = e; }
  for (let i = 0; i < gone.length;) { let j = i; while (j + 1 < gone.length && gone[j + 1][0] <= gone[j][0] + 1) j++; if (j - i >= N * .06) for (let k = i; k <= j; k++) for (let y = gone[k][1]; y < gone[k][2]; y++) on[y * N + gone[k][0]] = 0; i = j + 1; }
}
// where the border of the photograph cuts the thing off, the two sharp corners of the cut are rounded, like the end of a sleeve
function uncut(on, w, h, box) {
  const at = [[h, t => t * w, box * .24], [h, t => t * w + w - 1, box * .24], [w, t => t, box * .24], [w, t => (h - 1) * w + t, box * .07]], was = on.slice(); // left, right, top; less at the bottom, where it stands
  at.forEach(([n, i, most], k0) => { for (let a = 0; a < n; a++) { if (!was[i(a)]) continue; let b = a, gap = 0; for (let t = a; t < n && gap < box * .03; t++) if (was[i(t)]) { b = t; gap = 0; } else gap++; const L = b - a + 1, r = Math.min(most, L * .48), ends = [i(a), i(b)]; a = b + 1; if (L < box * .1 || r < 3) continue;
    const e = Math.ceil(r * 2.7), xs = ends.map(j => j % w), ys = ends.map(j => j / w | 0), X = Math.min(...xs) - e, Y = Math.min(...ys) - e, W = Math.max(...xs) + e - X + 1, H = Math.max(...ys) + e - Y + 1, k = Math.min(1, 200 / Math.max(W, H)), cw = Math.ceil(W * k), ch = Math.ceil(H * k), m = new Uint8Array(cw * ch); // small enough to be quick
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const u = Math.round(X + x / k), v = Math.round(Y + y / k); m[y * cw + x] = u >= 0 && v >= 0 && u < w && v < h ? was[v * w + u] : 0; }
    const core = far(m, cw, ch).map(d => d > r * k ? 0 : 1); if (!core.includes(0)) continue; const D = far(core, cw, ch); // what a ball of this size can reach from inside
    for (let y = Math.max(0, Y); y < Math.min(h, Y + H); y++) for (let x = Math.max(0, X); x < Math.min(w, X + W); x++) { const j = y * w + x; if (on[j] && (t => t < r)(k0 < 2 ? (k0 ? w - 1 - x : x) : k0 > 2 ? h - 1 - y : y) && ends.some(p => Math.hypot(x - p % w, y - (p / w | 0)) < r * 1.5) && D[Math.min(ch - 1, Math.round((y - Y) * k)) * cw + Math.min(cw - 1, Math.round((x - X) * k))] > r * k + .6) on[j] = 0; } } });
}
export function knit({ w, h, rgb, mask, alive = 0, same = 1, sure = 1, fuzz = 0 }, { rows = 76, size = .4, wools = 9, grid: G = 138 } = {}, tell) {
  if (sure < .75 || same < .3 || fuzz > .45) return { fail: 'unclear' }; // measured on 80 photographs: turns away crowds, shelves and streets, and no single thing
  // 1 the outline: the largest piece, small holes filled
  const on = new Uint8Array(w * h), id = new Int32Array(w * h), pieces = []; for (let i = 0; i < w * h; i++) on[i] = mask[i] > .5 ? 1 : 0;
  for (let i = 0, n = 0; i < w * h; i++) if (!id[i]) {
    const st = [i], p = { n: ++n, val: on[i], a: 0, x0: w, x1: 0, y0: h, y1: 0 }; id[i] = n; pieces.push(p);
    while (st.length) { const q = st.pop(), x = q % w, y = q / w | 0; p.a++; p.x0 = Math.min(p.x0, x); p.x1 = Math.max(p.x1, x); p.y0 = Math.min(p.y0, y); p.y1 = Math.max(p.y1, y); for (const [X, Y] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) { const j = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && !id[j] && on[j] === p.val) { id[j] = n; st.push(j); } } }
  }
  const best = pieces.filter(p => p.val).sort((a, b) => b.a - a.a)[0]; if (!best || best.a < w * h * .012) return { fail: 'small' };
  let box = Math.max(best.x1 - best.x0, best.y1 - best.y0) + 1, edge = (best.x0 < 2) + (best.x1 > w - 3) + (best.y0 < 2) + (best.y1 > h - 3); if (best.a > w * h * .93 || edge > 3) return { fail: 'all' };
  const own = new Set([best.n]); for (const p of pieces.filter(p => p.val && p !== best && p.a > best.a * .035).sort((a, b) => b.a - a.a).slice(0, 4)) { // a head whose neck was lost in the dark: bridged, if it is close
    const rimOf = n => { const o = []; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if ((n === p.n ? id[i] === n : own.has(id[i])) && (id[i - 1] !== id[i] || id[i + 1] !== id[i] || id[i - w] !== id[i] || id[i + w] !== id[i])) o.push([x, y]); } return o; }, A = rimOf(p.n), Z = rimOf(0); let bd = (box * .05) ** 2, pair = null; for (const a of A) for (const b of Z) { const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (d < bd) { bd = d; pair = [a, b]; } } if (!pair) continue;
    own.add(p.n); const r = Math.max(2, Math.min(box * .06, Math.sqrt(p.a) * .28)), [[ax, ay], [bx, by]] = pair; for (let y = Math.max(0, Math.min(ay, by) - r | 0); y <= Math.min(h - 1, Math.max(ay, by) + r); y++) for (let x = Math.max(0, Math.min(ax, bx) - r | 0); x <= Math.min(w - 1, Math.max(ax, bx) + r); x++) if ((x - (ax + bx) / 2) ** 2 + (y - (ay + by) / 2) ** 2 <= r * r) id[y * w + x] = p.n; best.x0 = Math.min(best.x0, p.x0); best.x1 = Math.max(best.x1, p.x1); best.y0 = Math.min(best.y0, p.y0); best.y1 = Math.max(best.y1, p.y1);
  }
  const hole = new Set(pieces.filter(p => !p.val && p.a < box * box * .004).map(p => p.n)); for (let i = 0; i < w * h; i++) on[i] = own.has(id[i]) || hole.has(id[i]) ? 1 : 0;
  box = Math.max(best.x1 - best.x0, best.y1 - best.y0) + 1; if (edge) uncut(on, w, h, box); const deep = far(on, w, h), light0 = []; for (let i = 0; i < w * h; i += 7) if (on[i]) light0.push(Math.max(rgb[i * 4], rgb[i * 4 + 1], rgb[i * 4 + 2])); const bright = Math.min(1.7, Math.max(1, 225 / light0.sort((a, b) => a - b)[light0.length * .93 | 0]));
  // eyes, only for something alive: small, round, very dark spots with a lighter ring, high up
  const lum = new Float32Array(w * h), I = new Float64Array((w + 1) * (h + 1)); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; lum[i] = Math.min(255, (rgb[i * 4] * .3 + rgb[i * 4 + 1] * .59 + rgb[i * 4 + 2] * .11) * bright); I[(y + 1) * (w + 1) + x + 1] = lum[i] + I[y * (w + 1) + x + 1] + I[(y + 1) * (w + 1) + x] - I[y * (w + 1) + x]; }
  const mean = (x, y, r) => (I[(y + r + 1) * (w + 1) + x + r + 1] - I[(y - r) * (w + 1) + x + r + 1] - I[(y + r + 1) * (w + 1) + x - r] + I[(y - r) * (w + 1) + x - r]) / (2 * r + 1) ** 2, spots = [];
  for (const f of [.0075, .011, .016, .023]) { const r = Math.max(1, Math.round(box * f)), R = Math.max(3, Math.round(r * 2.4)); for (let y = best.y0 + R; y < best.y1 - R; y += 1) for (let x = best.x0 + R; x < best.x1 - R; x += 1) { if (deep[y * w + x] < R * 1.1) continue; const a = mean(x, y, r); if (a > 95 || y > best.y0 + (best.y1 - best.y0) * .5) continue; let ring = 255, sum = 0; for (let k = 0; k < 12; k++) { const v = mean(Math.round(x + Math.cos(k * .5236) * R), Math.round(y + Math.sin(k * .5236) * R), Math.max(1, r >> 1)); ring = Math.min(ring, v); sum += v / 12; } const s = Math.min(ring - a, (sum - a) * .62); if (s > 14) spots.push({ x, y, r, s: s * (1.25 - (y - best.y0) / (best.y1 - best.y0)) }); } }
  spots.sort((a, b) => b.s - a.s); const some = []; for (const p of spots) if (!some.some(q => Math.hypot(p.x - q.x, p.y - q.y) < 4 * Math.max(p.r, q.r))) some.push(p);
  // a face: two alike, side by side, none of them lost among many others. Or one clear eye from the side, then the other side gets one too
  const pair = [], heads = some.slice(0, 9); const face = alive > .07 && some.length < 13; if (face) for (let i = 0; i < heads.length; i++) for (let j = i + 1; j < heads.length; j++) { const a = heads[i], b = heads[j], dx = Math.abs(a.x - b.x), dy = Math.abs(a.y - b.y), d = Math.hypot(dx, dy), r = Math.max(a.r, b.r); if (d < 4 * r || d > box * .26 || dy > dx * .6 || r > 2.2 * Math.min(a.r, b.r) || Math.min(a.s, b.s) < .5 * Math.max(a.s, b.s)) continue; const nose = some.some(p => p !== a && p !== b && p.y > Math.max(a.y, b.y) && Math.abs(p.x - (a.x + b.x) / 2) < dx * .35 && p.y - (a.y + b.y) / 2 < d * 1.3); pair.push([Math.min(a.s, b.s * 1.4) * (1 - dy / dx * .6) * (nose ? 3 : 1), a, b]); } pair.sort((a, b) => b[0] - a[0]);
  const two = pair[0] && pair[0][0] > Math.max(19, (heads[0]?.s || 0) * .5) ? pair[0].slice(1) : null, look = two || (face && heads[0]?.s > 45 && heads[0].s > 1.3 * (heads[1]?.s || 0) && heads[0].r < box * .018 ? [heads[0]] : []), big = look.length ? Math.max(.0115, Math.min(.0155, Math.max(...look.map(p => p.r)) / box * size * 1.3)) : 0;
  let nose = null; if (two) { const [a, b] = two, d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.max(1, Math.round(d * .14)); let least = 105; for (let y = Math.ceil(my + d * .4); y < my + d * 1.9; y++) for (let x = Math.ceil(mx - d * 1.1); x < mx + d * 1.1; x++) { if (x - r < 0 || x + r >= w || y + r >= h || deep[y * w + x] < r) continue; const c = mean(x, y, r) + 26 * Math.hypot(x - mx, y - my - d) / d; if (c < least) { least = c; nose = { x, y }; } } }
  // like every knitted animal it gets a head a little too big: the picture is drawn larger around the eyes
  const small = two ? Math.max(0, Math.min(1, (.17 - Math.hypot(two[0].x - two[1].x, two[0].y - two[1].y) / box) / .06)) : 1; // a head that is big already stays as it is
  const hx = look.length ? look.reduce((a, p) => a + p.x, 0) / look.length : 0, hy = look.length ? look.reduce((a, p) => a + p.y, 0) / look.length : 0, HR = box * .36, from = (x, y) => { if (!look.length) return [x, y]; const d = Math.hypot(x - hx, y - hy) / HR; if (d >= 1) return [x, y]; const k = 1 - .36 * small * (1 - d * d) ** 2; return [hx + (x - hx) * k, hy + (y - hy) * k]; };
  // 2 on a small grid, smoothed, filled out: thick in the middle, round at the rim, never thicker than a cushion
  const N = G + 26, cell = box / G, ox = (best.x0 + best.x1) / 2 - N / 2 * cell, oy = (best.y0 + best.y1) / 2 - N / 2 * cell, m = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0; for (let k = 0; k < 16; k++) { const [fx, fy] = from(ox + (x + (k % 4 + .5) / 4) * cell, oy + (y + ((k >> 2) + .5) / 4) * cell), X = Math.floor(fx), Y = Math.floor(fy); if (X >= 0 && Y >= 0 && X < w && Y < h) a += on[Y * w + X]; } m[y * N + x] = a / 16; }
  const blur = (a, r) => { for (let p = 0; p < 2; p++) { const s = a; a = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let q = 0, c = 0; for (let d = -r; d <= r; d++) { const X = p ? x : x + d, Y = p ? y + d : y; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const g = Math.exp(-d * d / (r * r * .7)); q += s[Y * N + X] * g; c += g; } a[y * N + x] = q / c; } } return a; };
  const inn = Uint8Array.from(blur(m, 1), v => v > .42 ? 1 : 0); flat(inn, N);
  // a handle, a spout, a leg of a chair: too thin to knit round. Such parts get a little thicker, and as deep as they are wide, or they end in spikes
  const thin = new Uint8Array(N * N); { const d0 = far(inn, N, N), core = far(Uint8Array.from(d0, d => d > 2.3 ? 0 : 1), N, N), was = inn.slice(); if (d0.some(d => d > 2.3)) for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) { const i = y * N + x; if (!was[i] || core[i] < 3.4) continue; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b < 3) { inn[i + b * N + a] = 1; if (!was[i + b * N + a] || core[i + b * N + a] >= 3.4) thin[i + b * N + a] = 1; } } }
  const D = far(inn, N, N); let R = 0, front; for (const v of D) R = Math.max(R, v); const lim = Math.min(R, G * .155);
  const H = blur(Float32Array.from(D, d => d <= 0 ? 0 : Math.sqrt(1 - (1 - Math.min(1, d / lim)) ** 2) * lim * .9 + .16 * Math.min(G * .16, Math.max(0, d - lim * .6))), 1).map((v, i) => inn[i] ? Math.max(1.15, thin[i] ? Math.min(v, 3.2) : v) : 0); front = Float32Array.from(H);
  if (two) { const [a, b] = two.map(p => [(hx + (p.x - hx) / (1 - .36 * small) - ox) / cell, (hy + (p.y - hy) / (1 - .36 * small) - oy) / cell]), d = Math.hypot(a[0] - b[0], a[1] - b[1]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 + d * .6; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = ((x - cx) / d) ** 2 + ((y - cy) / d) ** 2; if (q < 4 && inn[y * N + x]) front[y * N + x] += lim * (.36 * Math.exp(-q / .28) + .26 * Math.exp(-q / 1.3)) * Math.min(1, D[y * N + x] / (lim * .5)); } } // a face comes towards you, the nose most of all
  tell?.({ depth: (x, y) => { const X = Math.round((x - ox) / cell - .5), Y = Math.round((y - oy) / cell - .5); return X < 0 || Y < 0 || X >= N || Y >= N ? 0 : front[Y * N + X]; } }); // the guess, for a place in the picture
  // 3 the skin: front and back share the rim
  const V = [], F = [], fr = new Int32Array(N * N).fill(-1), bk = new Int32Array(N * N).fill(-1), rim = (x, y) => { for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (!inn[(y + b) * N + x + a]) return true; return false; };
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; if (!inn[i]) continue; if (rim(x, y)) { fr[i] = bk[i] = V.length; V.push([x, y, 0]); } else { fr[i] = V.length; V.push([x, y, front[i]]); bk[i] = V.length; V.push([x, y, -H[i]]); } }
  const tri = (p, q, r) => { if (fr[p] < 0 || fr[q] < 0 || fr[r] < 0) return; F.push([fr[p], fr[q], fr[r]]); if (fr[p] !== bk[p] || fr[q] !== bk[q] || fr[r] !== bk[r]) F.push([bk[r], bk[q], bk[p]]); };
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const a = y * N + x, b = a + 1, c = a + N, d = c + 1; if (x + y & 1) { tri(a, c, b); tri(b, c, d); } else { tri(a, c, d); tri(a, d, b); } }
  const sets = V.map(() => new Set()); for (const [a, b, c] of F) { sets[a].add(b).add(c); sets[b].add(a).add(c); sets[c].add(a).add(b); } const nbs = sets.map(s => [...s]);
  let P = V; for (let k = 0; k < 6; k++) { const O = P; P = O.map((p, i) => { const q = nbs[i], a = [0, 0, 0]; if (!q.length) return p; for (const j of q) for (let c = 0; c < 3; c++) a[c] += O[j][c] / q.length; return mixed(p, a, k & 1 ? -.34 : .33); }); } // smooth without shrinking
  const grid = P; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of P) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const K = size / Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2; P = P.map(p => [(p[0] - cx) * K, (y1 - p[1]) * K, p[2] * K]);
  P.forEach(p => { p[1] = Math.max(0, p[1] - size * .024); }); // flat soles: it stands
  const nor = P.map(() => [0, 0, 0]); for (const f of F) { const n = cross(sub(P[f[1]], P[f[0]]), sub(P[f[2]], P[f[0]])); for (const i of f) for (let c = 0; c < 3; c++) nor[i][c] += n[c]; } nor.forEach((n, i) => { nor[i] = unit(n); });
  // 4 cast on underneath and walk over the skin
  const wide = nbs.map((q, i) => { const s = new Set(q); for (const j of q) for (const k of nbs[j]) if (k !== i) s.add(k); return [...s]; }), feet = P.map((p, i) => i).filter(i => nbs[i].length && P[i][1] < size * .03), mid = feet.reduce((a, i) => a + P[i][0], 0) / feet.length, s0 = feet.reduce((a, i) => Math.abs(P[i][0] - mid) < Math.abs(P[a][0] - mid) ? i : a, feet[0]);
  const ph = new Float64Array(P.length).fill(1e9), heap = [], put = (d, i) => { let k = heap.length; heap.push(0); while (k) { const p = k - 1 >> 1; if (heap[p][0] <= d) break; heap[k] = heap[p]; k = p; } heap[k] = [d, i]; };
  const take = () => { const t = heap[0], l = heap.pop(); if (heap.length) { let k = 0; for (;;) { let c = 2 * k + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= l[0]) break; heap[k] = heap[c]; k = c; } heap[k] = l; } return t; };
  P.forEach((p, i) => { if (nbs[i].length && (nor[i][1] < -.62 || i === s0)) { ph[i] = p[1]; put(p[1], i); } }); while (heap.length) { const [d, i] = take(); if (d > ph[i]) continue; for (const j of wide[i]) { const e = d + Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]); if (e < ph[j] - 1e-9) { ph[j] = e; put(e, j); } } }
  let top = 0; for (const v of ph) if (v < 1e8) top = Math.max(top, v); let f2 = ph; for (let k = 0; k < 3; k++) { const o = f2; f2 = o.map((v, i) => { let a = v * 2, c = 2; for (const j of nbs[i]) { a += o[j]; c++; } return a / c; }); }
  // 5 every round is one line of equal distance, stitches at even steps on it
  const SH = size / rows, SW = SH * 1.3, st = { p: [], u: [], n: [], g: [], r: [] };
  const grad = F.map(f => { const [a, b, c] = f.map(i => P[i]), n = cross(sub(b, a), sub(c, a)), A = dot(n, n) + 1e-12, g = [0, 0, 0]; [[c, b], [a, c], [b, a]].forEach(([p, q], k) => { const e = cross(n, sub(p, q)); for (let z = 0; z < 3; z++) g[z] += e[z] * f2[f[k]] / A; }); return g; });
  const lies = []; F.forEach((f, t) => { const a = f2[f[0]], b = f2[f[1]], c = f2[f[2]]; for (let r = Math.max(0, Math.floor(Math.min(a, b, c) / SH - .5)), z = Math.min(1e4, Math.max(a, b, c) / SH); r <= z; r++) (lies[r] ??= []).push(t); }); // which faces a row can touch at all
  for (let r = 0; (r + .5) * SH < top; r++) {
    const l = (r + .5) * SH, pts = new Map(), adj = new Map();
    for (const t of lies[r] || []) { const f = F[t], ks = []; for (let i = 0; i < 3; i++) { const a = f[i], b = f[(i + 1) % 3], x = f2[a] - l, y = f2[b] - l; if (x < 0 !== y < 0) { const k = Math.min(a, b) * 1e5 + Math.max(a, b), u = x / (x - y); if (!pts.has(k)) pts.set(k, { p: mixed(P[a], P[b], u), n: mixed(nor[a], nor[b], u), g: mixed(grid[a], grid[b], u), t }); ks.push(k); } } if (ks.length === 2) for (const [a, b] of [ks, [ks[1], ks[0]]]) adj.has(a) ? adj.get(a).push(b) : adj.set(a, [b]); }
    const seen = new Set(); for (const k0 of adj.keys()) {
      if (seen.has(k0)) continue; const o = [k0]; seen.add(k0); for (let c = k0; ;) { const n = adj.get(c).find(q => !seen.has(q)); if (n === undefined) break; seen.add(n); o.push(n); c = n; }
      const L = o.map(k => pts.get(k)); L.push(L[0]); const e = [0]; for (let i = 1; i < L.length; i++) e.push(e[i - 1] + Math.hypot(...sub(L[i].p, L[i - 1].p))); const len = e[e.length - 1]; if (len < SW * .8) continue; const n = Math.max(len > SW * 1.6 ? 3 : 1, Math.round(len / SW));
      for (let i = 0, j = 0; i < n; i++) { const x = i / n * len; while (e[j + 1] < x) j++; const u = (x - e[j]) / (e[j + 1] - e[j] || 1), nn = unit(mixed(L[j].n, L[j + 1].n, u)), g = grad[L[j].t], d = dot(g, nn); st.p.push(mixed(L[j].p, L[j + 1].p, u)); st.g.push(mixed(L[j].g, L[j + 1].g, u)); st.n.push(nn); st.r.push(r); st.u.push(unit([g[0] - nn[0] * d, g[1] - nn[1] * d, g[2] - nn[2] * d])); }
    }
  }
  if (st.p.length < 60) return { fail: 'small' };
  // 6 a few balls of wool dyed after the picture; the back, which nobody photographed, repeats the front
  const rad = Math.max(1, Math.round(SW / K * cell * .4)), shade = even(rgb, on, w, h), light = (x, y) => shade(x, y) ** .25, q = Math.ceil(cell * 3.2), col = st.g.map(([gx, gy]) => {
    const [fx, fy] = from(ox + (gx + .5) * cell, oy + (gy + .5) * cell), X = Math.round(fx), Y = Math.round(fy), o = [[], [], []]; let bd = 1e9, bx = X, by = Y;
    for (let b = -q; b <= q; b++) for (let a = -q; a <= q; a++) { const x = X + a, y = Y + b, d = a * a + b * b; if (d < bd && x >= 0 && y >= 0 && x < w && y < h && deep[y * w + x] >= Math.max(3, Math.min(cell * .8, 6))) { bd = d; bx = x; by = y; } }
    for (let b = -rad; b <= rad; b++) for (let a = -rad; a <= rad; a++) { const x = bx + a, y = by + b; if (x >= 0 && y >= 0 && x < w && y < h && on[y * w + x]) for (let c = 0; c < 3; c++) o[c].push(rgb[(y * w + x) * 4 + c]); } const m = light(bx, by); const slim = thin[Math.round(gy) * N + Math.round(gx)] ? .7 : .5; return o.map(v => v.length ? Math.min(255, v.sort((a, b) => a - b)[v.length * slim | 0] * m) : 128); }); // on something thin half of what the picture shows is its own shadow
  // a faint violet or blue is the sky shining on dark fur or worn leather, not its colour. Made lighter it would turn purple, so dark things go back to a warm grey and light ones to a plain one
  for (const c of col) { const [, a, b] = lab(...c), C = Math.hypot(a, b), k = Math.min(1, Math.max(0, (4 - b) / 5)) * Math.min(1, Math.max(0, (a + 5) / 5)) * Math.min(1, Math.max(0, (19 - C) / 7)) * .92, av = c[0] * .3 + c[1] * .59 + c[2] * .11, d = Math.min(1, Math.max(0, (125 - av) / 55)); if (k > 0) for (let z = 0; z < 3; z++) c[z] += (av * (1 + [.13, -.03, -.13][z] * d) - c[z]) * k; }
  const most = col.map(c => Math.max(...c)).sort((a, b) => a - b)[col.length * .93 | 0], lift = Math.min(1.7, Math.max(1, 225 / most)); for (const c of col) for (let z = 0; z < 3; z++) c[z] = Math.min(255, c[z] * lift); // dark pictures: a little more light
  const mid0 = col.map(c => c[0] * .3 + c[1] * .59 + c[2] * .11).sort((a, b) => a - b)[col.length >> 1], soft = Math.max(.62, Math.min(1, Math.log(.36) / Math.log(Math.max(8, mid0) / 255))); if (soft < 1) for (const c of col) { const v = Math.max(...c, 1), k = (v / 255) ** soft * 255 / v; for (let z = 0; z < 3; z++) c[z] *= k; } // black fur: its folds stay visible
  // something white or grey: a tint is only the light of the room and black is only shade, so both are taken back
  const all = col.map(c => [Math.max(...c), Math.hypot(...lab(...c).slice(1))]).sort((a, b) => b[0] - a[0]).slice(0, col.length * .4 | 0).map(v => v[1]).sort((a, b) => a - b), tint = all[all.length >> 1]; if (tint < 15.5 && alive < .07) for (const c of col) { const av = c[0] * .3 + c[1] * .59 + c[2] * .11, [, a, b] = lab(...c), s = Math.max(0, 1 - 17 / Math.max(1, Math.hypot(a, b))), up = 45 + av * .82; for (let z = 0; z < 3; z++) c[z] = Math.min(245, (av + (c[z] - av) * s * 1.2) * (av < up ? up / Math.max(av, 1) * (1 - s) + s : 1)); }
  const bin = SH * 2.2, bins = new Map(), key = (a, b, c) => (a + 512) * 1048576 + (b + 512) * 1024 + c + 512; st.p.forEach((p, i) => { const k = key(...p.map(v => Math.floor(v / bin))), l = bins.get(k); l ? l.push(i) : bins.set(k, [i]); });
  const around = (p, n, not = -1) => { const c = p.map(v => Math.floor(v / bin)); for (let r = 1; ; r += r) { const o = []; for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) { const l = bins.get(key(c[0] + x, c[1] + y, c[2] + z)); if (l) for (const j of l) if (j !== not) { const q = st.p[j]; o.push([(p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2, j]); } } if (o.length >= n || r > 40) return o.sort((a, b) => a[0] - b[0]).slice(0, n).map(v => v[1]); } };
  const nb = st.p.map((p, i) => around(p, 9, i)); let mean3 = col; for (let k = 0; k < 14; k++) { const o = mean3; mean3 = o.map((c, i) => { const a = [c[0], c[1], c[2]]; for (const j of nb[i]) for (let z = 0; z < 3; z++) a[z] += o[j][z]; return a.map(v => v / (nb[i].length + 1)); }); }
  col.forEach((c, i) => { for (let z = 0; z < 3; z++) c[z] = Math.max(6, Math.min(250, c[z] + 1.1 * (c[z] - mean3[i][z]))); }); // what is small in the picture, an eye, a beak, a stripe, stands out a little more
  const L = col.map(c => lab(...c)), off = (a, b) => ((a[0] - b[0]) * .5) ** 2 + ((a[1] - b[1]) * 1.25) ** 2 + ((a[2] - b[2]) * 1.25) ** 2, cen = [[0, 1, 2].map(i => L.reduce((a, v) => a + v[i], 0) / L.length)];
  const step = Math.max(1, L.length / 900 | 0); while (cen.length < wools) { let b = 0, bi = -1; L.forEach((v, i) => { if (i % step) return; let near = 0; for (let j = 0; j < L.length; j += step) near += off(L[j], v) < 120; near *= step / L.length; const s = Math.min(...cen.map(c => off(v, c))) * Math.min(1, near / .012); if (s > b) { b = s; bi = i; } }); if (b < 120) break; cen.push([...L[bi]]); }
  let of; for (let k = 0; k < 9; k++) { of = L.map(v => { let b = 0; cen.forEach((c, i) => { if (off(v, c) < off(v, cen[b])) b = i; }); return b; }); cen.forEach((c, i) => { const g = L.filter((v, j) => of[j] === i); if (g.length) for (let z = 0; z < 3; z++) c[z] = g.reduce((a, v) => a + v[z], 0) / g.length; }); }
  // neighbours pull each other to the same ball: patches somebody would really knit, instead of every shadow and glint
  const pull = 12, was = of;
  for (let k = 0; k < 18; k++) { const o = of; of = o.map((c, i) => { let b = c, bs = 1e9; for (let q = 0; q < cen.length; q++) { let e = Math.min(900, off(L[i], cen[q])); for (const j of nb[i]) if (o[j] !== q) e += pull; if (e < bs) { bs = e; b = q; } } return b; }); }
  for (let again = 0; again < 2; again++) { const seen = new Int8Array(of.length); of.forEach((c, i) => { // patches too small to be meant go to the wool around them
    if (seen[i]) return; const isle = [i], round = {}; seen[i] = 1; for (let k = 0; k < isle.length; k++) for (const j of nb[isle[k]]) { if (of[j] === c) { if (!seen[j]) { seen[j] = 1; isle.push(j); } } else round[of[j]] = (round[of[j]] || 0) + 1; }
    const b = Object.entries(round).sort((a, b) => b[1] - a[1])[0]; if (b && isle.length < Math.max(4, of.length * .0012)) for (const j of isle) of[j] = +b[0]; }); }
  const dye = cen.map((c, i) => { const g = col.filter((v, j) => was[j] === i), a = [0, 1, 2].map(z => g.length ? g.reduce((t, v) => t + v[z], 0) / g.length : 128), av = (a[0] + a[1] + a[2]) / 3, full = (Math.max(...a) - Math.min(...a)) / (Math.max(...a) + 1), more = 1 + .5 * Math.max(0, 1 - full * 1.3) * Math.min(1, Math.max(0, (full - .1) / .2)); return a.map(v => Math.max(16, Math.min(238, av + (v - av) * more))); }); // pale pictures get a little more colour, strong ones stay as they are
  { const much = dye.map(() => 0); for (const c of of) much[c]++; tell?.({ wool: dye.map((c, i) => [much[i], c.map(Math.round)]).filter(v => v[0]).sort((a, b) => b[0] - a[0]).map(v => v[1]) }); }
  // 7 the button eyes
  const at = (p, side) => { let b = 0, bd = 1e9; grid.forEach((g, i) => { const [fx, fy] = from(ox + (g[0] + .5) * cell, oy + (g[1] + .5) * cell), d = (fx - p.x) ** 2 + (fy - p.y) ** 2 + (g[2] * side > 0 ? 0 : 1e6); if (d < bd) { bd = d; b = i; } }); return b; }, eyes = []; for (const p of look) for (const side of two ? [1] : [1, -1]) { const b = at(p, side); eyes.push([P[b].map((v, c) => v + nor[b][c] * (SH * .3 + big * .25)), nor[b], big]); }
  // a tear mark or a deep shadow beside a button looks like smeared paint: the dark wool stays only as a narrow rim, the rest takes the wool around it. A black dog keeps its black face
  for (const [e, , r] of eyes) { const near = st.p.map((p, i) => [Math.hypot(p[0] - e[0], p[1] - e[1], p[2] - e[2]) / r, i]).filter(v => v[0] < 4.2).sort((a, b) => a[0] - b[0]); if (!near.length) continue; const votes = {}, ring = near.filter(v => v[0] > 1.9); for (const [, i] of ring) votes[of[i]] = (votes[of[i]] || 0) + 1; const k = near.slice(0, 5).map(v => of[v[1]]).sort()[2]; if ((votes[k] || 0) > ring.length * .4) continue; for (const [d, i] of near) if (d > 1.3 && of[i] === k) { const o = nb[i].concat(...nb[i].map(j => nb[j])).filter(j => of[j] !== k).sort((a, b) => Math.hypot(...sub(st.p[a], st.p[i])) - Math.hypot(...sub(st.p[b], st.p[i])))[0]; if (o !== undefined) of[i] = of[o]; } }
  const snout = nose && at(nose, 1);
  return { eyes, nose: nose && [P[snout].map((v, c) => v + nor[snout][c] * SH * .4), nor[snout], big * 1.15], seen: some.slice(0, 6).map(p => [p.x / w, p.y / h, p.r / box, p.s].map(v => +v.toFixed(3))), spots: some.length, pair: !!two, tint, q: { same: +same.toFixed(2), edge }, alive, p: st.p, u: st.u, n: st.n, c: of, r: st.r, dye, s: SH / .115 * 1.04, core: { v: P.map((p, i) => p.map((v, c) => v - nor[i][c] * SH * .3)), f: F.map(f => [(f2[f[0]] + f2[f[1]] + f2[f[2]]) / 3 / SH, f]).sort((a, b) => a[0] - b[0]).map(v => v[1]), l: F.map(f => (f2[f[0]] + f2[f[1]] + f2[f[2]]) / 3 / SH).sort((a, b) => a - b), c: P.map(p => of[around(p, 1)[0]]) }, height: (y1 - y0) * K, width: (x1 - x0) * K, share: best.a / (w * h), edge };
}
