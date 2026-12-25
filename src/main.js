import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import KNITS from './knits.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// One rule: the wool is conserved. Every stitch j is in the old house, in the air,
// in the bridge, or in the new house, and where it is depends only on where you stand.
const Q = new URLSearchParams(location.search), $ = s => document.querySelector(s);
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
const smooth = t => t * t * (3 - 2 * t);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const coarse = matchMedia('(pointer:coarse)').matches;

const TINY = Q.has('quest') || (/OculusBrowser/.test(navigator.userAgent) && /\bQuest\b(?! *(2|3|Pro))/.test(navigator.userAgent)), pick = (a, b) => TINY ? b : a; // first-generation Quest
const stuff = o => { if (!TINY) return new THREE.MeshStandardMaterial(o); const { roughness, metalness, ...rest } = o; return new THREE.MeshLambertMaterial(rest); };
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.6 : 2));
renderer.shadowMap.enabled = !TINY; renderer.xr.setFramebufferScaleFactor(pick(1, .9)); renderer.xr.setFoveation(pick(.6, 1)); renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.xr.enabled = true; if (TINY) renderer.debug.checkShaderErrors = false;
document.body.prepend(renderer.domElement);
const el = renderer.domElement;
const scene = new THREE.Scene(), HAZE = new THREE.Color('#c39f8c');
scene.fog = new THREE.Fog(HAZE, 24, 120);
const rig = new THREE.Group(), cam = new THREE.PerspectiveCamera(66, 1, .05, 400);
cam.rotation.order = 'YXZ'; rig.add(cam); scene.add(rig);

// ---------- stitches: where they sit in the house
const SW = .17, SH = .125, HW = 2.3, HD = 2.1, WH = 2.3, RISE = 1.75, EAVE = .3;
const slots = []; // {p, q, c}
const C = Object.fromEntries(Object.entries({ red: '#a83329', rust: '#c06a45', oat: '#e6d6b8', navy: '#27475a', must: '#dba33a', teal: '#2a8f9e', jade: '#a9c79f', blue: '#4468a8', brown: '#5b3d2c' }).map(([k, v]) => [k, new THREE.Color(v)]));
const basis = (x, y, z) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
const hole = (side, u, y) => side === 0 ? (Math.abs(u) < .85 && y < 2.1) || (Math.abs(Math.abs(u) - 1.55) < .4 && y > .85 && y < 1.75)
  : side === 2 ? Math.abs(u + .1) < .62 && y > .95 && y < 1.75 : Math.abs(u) < .75 && y > .85 && y < 1.75;
const wallColour = (r, k) => r === 3 || r === 13 ? C.navy : r > 5 && r < 11 && ((k + 60) % 6 === Math.abs(r - 8) || (k + 60) % 6 === (6 - Math.abs(r - 8)) % 6) ? C.red : r === 4 || r === 12 ? (k % 2 ? C.must : C.oat) : C.oat;
{
  const up = V(0, 1, 0), sides = [[V(1, 0, 0), V(0, 0, 1), HW, HD], [V(0, 0, -1), V(1, 0, 0), HD, HW], [V(-1, 0, 0), V(0, 0, -1), HW, HD], [V(0, 0, 1), V(-1, 0, 0), HD, HW]];
  const add = (p, q, c, order) => slots.push({ p, q, c, o: order, a: Math.atan2(p.x, p.z) });
  sides.forEach(([ux, n, half, off], s) => {
    const q = basis(ux, up, n), cols = Math.round(half * 2 / SW), top = s % 2 ? WH + RISE : WH;
    for (let r = 0; (r + .5) * SH < top; r++) for (let k = 0; k < cols; k++) {
      const u = (k + .5) / cols * 2 * half - half, y = (r + .5) * SH;
      if (hole(s, u, y) || (y > WH && Math.abs(u) > HD * (1 - (y - WH) / RISE))) continue;
      add(ux.clone().multiplyScalar(u).addScaledVector(n, off).setY(y), q, y > WH ? (r % 4 === 0 ? C.navy : C.oat) : wallColour(r, k - (cols >> 1)), y);
    }
  });
  const run = HD + EAVE, drop = RISE * run / HD, len = Math.hypot(run, drop), rows = Math.round(len / SH), rc = Math.round((HW + EAVE) * 2 / SW);
  for (const s of [1, -1]) {
    const down = V(0, -drop, s * run).normalize(), n = V(0, run, s * drop).normalize(), q = basis(V(s, 0, 0), down.clone().negate(), n);
    for (let r = 0; r < rows; r++) for (let k = 0; k < rc; k++) {
      const d = (r + .5) * SH, p = V(0, WH + RISE + .1, 0).addScaledVector(down, d); p.x = ((k + .5) / rc - .5) * 2 * (HW + EAVE);
      add(p, q, r % 7 === 5 ? C.oat : r % 7 === 2 && k % 2 ? C.rust : C.red, p.y + .35);
    }
  }
  slots.sort((a, b) => Math.round(b.o / SH) - Math.round(a.o / SH) || a.a - b.a);
}
const N = slots.length, ACROSS = 24, ROWS = Math.floor(N / ACROSS), ROW = SH * .98, LEN = ROWS * ROW, GAP = LEN * .68;
const Z0 = .7, HZ = -GAP - 5.4, FLOOR = .12, LEAD = 20, TURN = .055;
const deckY = z => { const t = clamp((.1 - z) / (GAP + .2), 0, 1); return .15 - 1.12 * 4 * t * (1 - t); };
const bridge = Array.from({ length: N }, () => ({ p: V(0, 0, 0), q: new THREE.Quaternion() }));
const path = []; // rows: {x, z, h}  h = heading, 0 looks at the house
const LIP = []; { let x = -SW * .4, y = 0; for (const a of [.5, 1.05, 1.5]) { x += Math.cos(a) * SW; y += Math.sin(a) * SW; LIP.push([a, x, y]); } }
let landed = 0; // row count once the far side is reached
const bx = V(0, 0, 0), bn = V(0, 0, 0), bf = V(0, 0, 0);
function addRow(want) {
  const l = path[path.length - 1], h = l ? clamp(l.h + clamp(want - l.h, -TURN, TURN), -1.25, 1.25) : 0, x = l ? l.x - Math.sin(h) * ROW : 0, z = l ? l.z - Math.cos(h) * ROW : Z0 - ROW / 2, i = path.length;
  path.push({ x, z, h }); const y = deckY(z), e = .02, slope = (deckY(z - e) - deckY(z + e)) / (2 * e) * Math.cos(h), cx = Math.cos(h), sx = -Math.sin(h), W = 18, side = 3;
  bf.set(-Math.sin(h), slope, -Math.cos(h)).normalize();
  for (let c = 0; c < ACROSS; c++) {
    const k = i % 2 ? ACROSS - 1 - c : c, B = bridge[i * ACROSS + c]; let off, up = 0;
    if (k >= side && k < side + W) { off = (k - side - W / 2 + .5) * SW; bx.set(cx, 0, sx); }
    else { const s = k < side ? -1 : 1, g = k < side ? side - k : k - side - W + 1, a = LIP[g - 1]; off = s * (W / 2 * SW + a[1]); up = a[2]; bx.set(cx * Math.cos(a[0]), s * Math.sin(a[0]), sx * Math.cos(a[0])).normalize(); }
    B.p.set(x + cx * off, y + up, z + sx * off); bn.crossVectors(bx, bf).normalize(); B.q.copy(basis(bx, bf, bn));
  }
}
for (const s of slots) { s.p.z += HZ; s.p.y += FLOOR; }

// a knit stitch: two fat leaning loops
function stitchGeo() {
  const parts = [-1, 1].map(s => { const g = new THREE.SphereGeometry(1, coarse ? 5 : 6, coarse ? 4 : 5); g.scale(.056, .105, .046); g.rotateZ(-s * .5); g.translate(s * .042, 0, 0); return g; });
  const pos = [], nor = [], idx = []; let o = 0;
  for (const g of parts) { pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); for (const i of g.index.array) idx.push(i + o); o += g.attributes.position.count; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
}
const yarn = s => { if (TINY) return; s.vertexShader = 'varying vec3 vY;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = position;'); s.fragmentShader = 'varying vec3 vY;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { float n = 1. - smoothstep(1.2, 3.6, length(vViewPosition)); if (n > 0.) { float s = vY.x < 0. ? -1. : 1.; vec2 p = vec2(vY.x - s * .042, vY.y); float u = p.x * .8776 - s * p.y * .4794, v = s * p.x * .4794 + p.y * .8776, w = sin(v * 200. + s * (u * 95. + vY.z * 40.)); diffuseColor.rgb *= 1. - n * (.05 + .17 * smoothstep(.1, -.95, w)); } }`); };
const woolMat = stuff({ roughness: 1 });
woolMat.onBeforeCompile = s => { yarn(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;\n#include <opaque_fragment>'); };
const houseMat = stuff({ roughness: 1 });
houseMat.onBeforeCompile = s => { yarn(s);
  if (TINY) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', `mat4 mi = modelViewMatrix * instanceMatrix; float behind = step(0., dot(mi[2].xyz, mi[3].xyz));
#include <beginnormal_vertex>\nobjectNormal.xy *= 1. - 2. * behind;`).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z *= 1. - 2. * behind;'); // the bulge always turns to whoever looks
  s.vertexShader = 'varying float vIn;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  { vec4 w = modelMatrix * instanceMatrix * vec4(transformed, 1.); float z = abs(w.z - (${HZ.toFixed(3)}));
    float roof = ${(FLOOR + WH + RISE + .1).toFixed(3)} - ${(RISE / HD).toFixed(4)} * z - w.y; vIn = smoothstep(${pick('-.015, .025', '-.07, -.06')}, min(min(${HW.toFixed(3)} - abs(w.x), ${HD.toFixed(3)} - z), roof * .75)) * step(.1, w.y);
    vec2 c = vec2(HWX, HDX) - abs(cameraPosition.xz - vec2(0., HZX)); vIn = max(vIn, smoothstep(-.1, .5, min(c.x, c.y)) * step(max(abs(w.x) - HWX, z - HDX), .4) * step(.1, w.y)); }`.replace(/HWX/g, HW.toFixed(3)).replace(/HDX/g, HD.toFixed(3)).replace(/HZX/g, `(${HZ.toFixed(3)})`));
  s.fragmentShader = 'varying float vIn;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { ${pick('', 'float inn = gl_FrontFacing ? 0. : vIn;')} float red = smoothstep(1.5, 3., diffuseColor.r / max(diffuseColor.g, .001)) * ${pick('vIn', 'inn')}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.115, .05, .05) + diffuseColor.rgb * vec3(.1, .2, .2), red); ${TINY ? 'diffuseColor.rgb *= 1. - .25 * inn;' : ''} }`)
   .replace('#include <opaque_fragment>', 'float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.);outgoingLight+=diffuseColor.rgb*rim*.38;\n#include <opaque_fragment>');
};
const wool = new THREE.InstancedMesh(stitchGeo(), houseMat, N);
wool.castShadow = wool.receiveShadow = true; wool.frustumCulled = false; scene.add(wool);
slots.forEach((s, j) => wool.setColorAt(j, s.c.clone().multiplyScalar(.9 + rnd() * .2)));

// ---------- light mode: full stitches near you, simple ones far away
const loops = (a, b) => { const P = [], I = []; let o = 0; const M4 = []; for (const s of [-1, 1]) { const g = new THREE.SphereGeometry(1, a, b); g.scale(.056, .105, .046); g.rotateZ(-s * .5); g.translate(s * .042, 0, 0); P.push(...g.attributes.position.array); M4.push(...g.attributes.normal.array); for (const i of g.index.array) I.push(i + o); o += g.attributes.position.count; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(M4, 3)); g.setIndex(I); return g; };
const leaf = (S = 5) => { const P = [], n = [], I = [], v = V(0, 0, 0), Z = V(0, 0, 1); [-1, 1].forEach((s, o) => { for (let k = 0; k <= S; k++) { const a = k / S * 6.2832, x = k < S ? Math.sin(a) : 0, y = k < S ? Math.cos(a) : 0, z = k < S ? 0 : 1; v.set(x * .062, y * .106, z * .042).applyAxisAngle(Z, -s * .5); P.push(v.x + s * .042, v.y, v.z); v.set(x * .85, y * .5, z ? 1 : .5).applyAxisAngle(Z, -s * .5).normalize(); n.push(v.x, v.y, v.z); if (k < S) I.push(o * (S + 1) + (k + 1) % S, o * (S + 1) + k, o * (S + 1) + S); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(I); return g; };
if (TINY) { houseMat.side = woolMat.side = THREE.DoubleSide; wool.geometry = leaf(); } // one shape near and far: no sorting, no seam
let lite = 0, near = null, far = null; const small_ = []; // small_: rug, blanket and cat
function setLite() {
  if (lite) return; lite = 1; if (near3) near3.visible = false; if (TINY) { for (const m of small_) m.geometry = leaf(m.userData.toy ? 3 : 4); return; } near = new THREE.InstancedMesh(wool.geometry, houseMat, N); far = new THREE.InstancedMesh(loops(4, 2), houseMat, N);
  for (const m of [near, far]) { m.setColorAt(0, new THREE.Color()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); } wool.visible = false;
  const g = loops(4, 3); for (const m of small_) { m.geometry = g; m.castShadow = false; } trees.forEach((m, i) => { m.geometry = tier(!!i, 6); m.castShadow = false; });
  sun.shadow.mapSize.setScalar(768); sun.shadow.map?.dispose(); sun.shadow.map = null; sorted = null;
}
let sorted = false; const eye = new THREE.Vector3();
function sortStitches() { // which stitches are close enough to deserve the full shape
  const A = wool.instanceMatrix.array, C3 = wool.instanceColor.array, put3 = (m, n, j) => { m.instanceMatrix.array.set(A.subarray(j * 16, j * 16 + 16), n * 16); m.instanceColor.array.set(C3.subarray(j * 3, j * 3 + 3), n * 3); }; let a = 0, b = 0; const reach = lean ? 5 : 12; cam.getWorldPosition(eye);
  for (let j = 0; j < N; j++) { const o = j * 16; if (Math.abs(A[o]) + Math.abs(A[o + 1]) + Math.abs(A[o + 2]) < .01) continue; const d = (A[o + 12] - eye.x) ** 2 + (A[o + 13] - eye.y) ** 2 + (A[o + 14] - eye.z) ** 2; if (d < reach) put3(near, a++, j); else put3(far, b++, j); }
  near.count = a; far.count = b; for (const m of [near, far]) for (const [q, k] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) { q.clearUpdateRanges(); if (m.count) q.addUpdateRange(0, m.count * k); q.needsUpdate = true; } sorted = true;
}

// ---------- flight: many stitches become one strand
const AIR = 300, m4 = new THREE.Matrix4(), P = V(), T = V(), one = V(1, 1, 1), sc = V(), q1 = new THREE.Quaternion(), UP = V(0, 1, 0), h0 = V(), h1 = V();
function bez(a, b, c, d, t, out, tan) {
  const u = 1 - t; out.set(0, 0, 0).addScaledVector(a, u * u * u).addScaledVector(b, 3 * u * u * t).addScaledVector(c, 3 * u * t * t).addScaledVector(d, t * t * t);
  tan.set(0, 0, 0).addScaledVector(a, -u * u).addScaledVector(b, u * u - 2 * u * t).addScaledVector(c, 2 * u * t - t * t).addScaledVector(d, t * t).normalize();
}
const fp = V(0, 0, 0);
function fly(A, B, t) { // only the first and last bit is seen as stitches, the middle is drawn as one strand
  bez(A.p, h0, h1, B.p, t, P, T); if (t < .5) P.lerp(A.p, .75); else P.lerp(B.p, .85); const k = smooth(clamp(Math.min(t, 1 - t) / .035, 0, 1)); q1.setFromUnitVectors(UP, T);
  q1.slerpQuaternions(t < .5 ? A.q : B.q, q1, k); m4.compose(P, q1, sc.setScalar(Math.max(.0001, 1 - k)));
}
// The yarn in the air runs from one quiet place on the front of the house to the needles. Beside the door, never through it.
const HY = (() => { const o = slots.map(s => s.o), out = new Float32Array(N), w = 90; for (let j = 0; j < N; j++) { let a = 0, n = 0; for (let k = -w; k <= w; k += 6) { a += o[clamp(j + k, 0, N - 1)]; n++; } out[j] = a / n; } return out; })();
function houseEnd(j, v) { j = clamp(j, 0, N - 1); const y = HY[j | 0], roof = smooth(clamp((y - WH) / .5, 0, 1)), sw = Math.sin(j * .0042); return v.set(lerp(-1.6 + .42 * sw, 1.15 * sw, roof), y + FLOOR + .04, HZ + HD * (1 - Math.max(0, y - .3 - WH) / RISE) + .14 + EAVE * roof); }
function deckEnd(row, v) { const n = path.length - 1; if (n < 0) return v.copy(lineStart); row = clamp(row, 0, n); const a = path[row | 0], b = path[Math.min(n, (row | 0) + 1)], f = row % 1, z = lerp(a.z, b.z, f); return v.set(lerp(a.x, b.x, f) + .3 * Math.sin(row * .45), deckY(z) + .1, z); }
const st = { F1: 0, F2: 0, held: false, rate: 0, limit: N };
const SEG = pick(coarse ? 300 : 420, 110), RAD = pick(coarse ? 6 : 8, 5), strandGeo = new THREE.BufferGeometry(); {
  const idx = []; for (let i = 0; i < SEG; i++) for (let k = 0; k < RAD; k++) { const a = i * RAD + k, b = i * RAD + (k + 1) % RAD; idx.push(a, a + RAD, b, b, a + RAD, b + RAD); }
  for (const n of ['position', 'normal', 'color']) strandGeo.setAttribute(n, new THREE.Float32BufferAttribute(new Float32Array((SEG + 1) * RAD * 3), 3).setUsage(THREE.DynamicDrawUsage)); strandGeo.setIndex(idx);
}
const strandMat = stuff({ roughness: 1, vertexColors: true }); strandMat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*.32;\n#include <opaque_fragment>'); };
const strand = new THREE.Mesh(strandGeo, strandMat); strand.frustumCulled = false; strand.visible = false; scene.add(strand);
const sp = Array.from({ length: SEG + 1 }, () => V(0, 0, 0)), s2 = Array.from({ length: SEG + 1 }, () => V(0, 0, 0)), white = new THREE.Color('#fff'), col = new THREE.Color(), nn = V(0, 0, 0), bb = V(0, 0, 0);
const e0 = V(), e1 = V();
function drawStrand(F, A, B, count, now) {
  const lo = Math.max(0, F - AIR), hi = Math.min(count - 1, F); strand.visible = hi > lo + 2; if (!strand.visible) return;
  for (let i = 0; i <= SEG; i++) { const t = clamp((F - lerp(lo, hi, i / SEG)) / AIR, 0, 1), m = Math.sin(Math.PI * t); bez(A, h0, h1, B, t, sp[i], T); sp[i].y += (Math.sin(t * 5 - now * 1.1) * .05 - .22 * m) * m; sp[i].x += Math.sin(t * 4 + now * .8) * .06 * m; }
  const g = strandGeo.attributes; nn.set(0, 1, 0);
  for (let i = 0; i <= SEG; i++) {
    T.subVectors(sp[Math.min(SEG, i + 1)], sp[Math.max(0, i - 1)]).normalize(); nn.addScaledVector(T, -nn.dot(T)); if (nn.lengthSq() < 1e-4) nn.set(T.y, -T.x, .01); nn.normalize(); bb.crossVectors(T, nn);
    wool.getColorAt(Math.round(lerp(lo, hi, i / SEG)), col);
    for (let k = 0; k < RAD; k++) { const w = k / RAD * 6.283 + i * .42, ply = Math.abs(Math.cos(k / RAD * 6.283)), R = .03 + .024 * ply, shade = .5 + .5 * ply, o = i * RAD + k, x = Math.cos(w), y = Math.sin(w); P.copy(sp[i]).addScaledVector(nn, x * R).addScaledVector(bb, y * R); g.position.setXYZ(o, P.x, P.y, P.z); g.normal.setXYZ(o, nn.x * x + bb.x * y, nn.y * x + bb.y * y, nn.z * x + bb.z * y); g.color.setXYZ(o, col.r * shade, col.g * shade, col.b * shade); }
  }
  g.position.needsUpdate = g.normal.needsUpdate = g.color.needsUpdate = true;
}
// from the moment your thing is with you, the pale wool of the house takes its colour on the way to the bridge, and brings it home into the walls
const blue = { g: null, on: false, t: 0, from: 0, to: 0 }, BLUES = [1, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 1], blueAt = j => blue.on && j >= blue.from && j < blue.to && BLUES[(j - blue.from) / ACROSS | 0];
const mix_ = { on: false, from: 0, to: 0, c: null }, BANDS = [0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 2], ownWool = j => mix_.c[BANDS[((j - mix_.from) / ACROSS | 0) % 12]], woolOf = j => blueAt(j) ? C.teal : mix_.on && j >= mix_.from && slots[j].c === C.oat ? ownWool(j) : slots[j].c;
function blueWool(F1, F2) { const b = blue, paint = (a, z) => { const q = wool.instanceColor.array; for (let j = a; j < z; j++) { const c = woolOf(j), k = .9 + hash(j, 3) * .2; q[j * 3] = c.r * k; q[j * 3 + 1] = c.g * k; q[j * 3 + 2] = c.b * k; } wool.instanceColor.needsUpdate = true; };
  if (b.on && !st.held) { b.on = false; paint(b.from, b.to); b.to = b.from; } if (!b.on || F2 > 0) return; if (b.from < 0) b.from = b.to = clamp(F1 - AIR * .6, 0, N) | 0; const to = clamp(F1 - AIR * .6, b.from, Math.min(N, b.from + BLUES.length * ACROSS)) | 0; if (to !== b.to) { const o = b.to; b.to = to; paint(Math.min(o, to), Math.max(o, to)); } }
function mixStep(F1, F2) { const m = mix_, want = lost.on && cat.state === 1 && lost.wool; if (!!want !== m.on) { if (m.on) { const a = wool.instanceColor.array; for (let j = m.from; j < m.to; j++) if (slots[j].c === C.oat) { const k = .9 + hash(j, 3) * .2, c = C.oat; a[j * 3] = c.r * k; a[j * 3 + 1] = c.g * k; a[j * 3 + 2] = c.b * k; } wool.instanceColor.needsUpdate = true; } m.on = !!want; if (want) { m.c = want; m.from = m.to = clamp(F1 - AIR * .6, 0, N) | 0; } }
  if (!m.on || F2 > 0) return; const to = clamp(F1 - AIR * .6, m.from, N) | 0; if (to === m.to) return; const a = wool.instanceColor.array; for (let j = Math.min(to, m.to); j < Math.max(to, m.to); j++) if (slots[j].c === C.oat) { const k = .9 + hash(j, 3) * .2, c = to > m.to ? ownWool(j) : C.oat; a[j * 3] = c.r * k; a[j * 3 + 1] = c.g * k; a[j * 3 + 2] = c.b * k; } m.to = to; wool.instanceColor.needsUpdate = true; }
let stripes = null, stripedTo = 0; // colour of each stitch once it is wall again
function stripe(U) {
  stripes = new Array(U); const keys = Object.entries(C), col = new THREE.Color(), of = woolOf; let a = 0; while (a < U) { let b = a; const o = Math.round(slots[U - 1 - a].o / SH); const n = new Map(); while (b < U && Math.round(slots[U - 1 - b].o / SH) === o) { n.set(of(b), (n.get(of(b)) || 0) + 1); b++; }
    const top = [...n].sort((x, y) => y[1] - x[1]), two = top[1] && top[1][1] > (b - a) * .3 ? top[1][0] : top[0][0]; for (let j = a; j < b; j++) { const S = slots[U - 1 - j]; stripes[j] = (Math.round((Math.abs(S.p.x) + Math.abs(S.p.z - HZ)) / SW) & 1) ? two : top[0][0]; } a = b; }
}
function dyeStep(F2, U) { // as the wall grows or comes undone again
  const to = F2 > 0 ? clamp(F2 - AIR * .5, 0, U) | 0 : 0; if (to === stripedTo) return; if (!stripes || stripes.length !== U) stripe(U); const a = Math.min(to, stripedTo), b = Math.min(Math.max(to, stripedTo), U), arr = wool.instanceColor.array; for (let j = a; j < b; j++) { const c = to > stripedTo ? stripes[j] : woolOf(j), k = .9 + hash(j, 3) * .2; arr[j * 3] = c.r * k; arr[j * 3 + 1] = c.g * k; arr[j * 3 + 2] = c.b * k; } wool.instanceColor.needsUpdate = true; stripedTo = to; if (!to) stripes = null;
}
let lastF1 = -1, lastF2 = -1, lastU = -1, dirty = true;
function layout(now) {
  const { F1, F2, limit: U } = st, moving = (F1 > 0 && F1 < U + AIR) || (F2 > 0 && F2 < U + AIR);
  if (!moving && !dirty && F1 === lastF1 && F2 === lastF2) { strand.visible = false; return; }
  const K = clamp(F1 - AIR, 0, U - 1) | 0;
  if (F2 <= 0) { houseEnd(Math.min(F1, U - 1), e0); deckEnd(K / ACROSS, e1); h0.copy(e0).add(T.set(0, .9, 1.9)); h1.copy(e1).add(T.set(0, 1.15, -1.9)); }
  else { deckEnd(Math.min(F2, U - 1) / ACROSS, e0); houseEnd(U - 1 - Math.max(0, F2 - AIR), e1); h0.copy(e0).add(T.set(0, 1.5, -.6)); h1.copy(e1).add(T.set(0, 1.1, 1.8)); }
  const tip = Math.max(0, path.length * ACROSS - 1), to1 = j => bridge[Math.min(j, tip)];
  const all = lastU !== U || lastF1 < 0, span = (x, y) => [Math.max(0, Math.floor(Math.min(x, y) - AIR - 2)), Math.min(N, Math.ceil(Math.max(x, y) + 2))], spans = all ? [[0, N]] : F2 > 0 || lastF2 > 0 ? [span(F1, lastF1), span(F2, lastF2)] : [span(F1, lastF1)];
  for (const [from, to] of spans) for (let j = from; j < to; j++) {
    const a = j < U ? clamp((F1 - j) / AIR, 0, 1) : 0, b = j < U ? clamp((F2 - j) / AIR, 0, 1) : 0, H = slots[j], B = bridge[j];
    if (b >= 1) { const S = slots[U - 1 - j]; m4.compose(S.p, S.q, one); }
    else if (b > 0) fly(B, slots[U - 1 - j], b);
    else if (a >= 1) m4.compose(B.p, B.q, one);
    else if (a > 0) fly(H, to1(j), a);
    else m4.compose(H.p, H.q, one);
    m4.toArray(wool.instanceMatrix.array, j * 16);
  }
  mixStep(F1, F2); blueWool(F1, F2); dyeStep(F2, U); drawStrand(F2 > 0 ? F2 : F1, e0, e1, U, now);
  if (!lite || TINY) { const q = wool.instanceMatrix; if (all) { q.clearUpdateRanges(); q.addUpdateRange(0, N * 16); } else for (const [x, y] of spans) if (y > x) q.addUpdateRange(x * 16, (y - x) * 16); q.needsUpdate = true; } sorted = false; lastU = U; lastF1 = F1; lastF2 = F2; dirty = false;
}

// ---------- land. Everything here is knitted: the pattern is drawn on snow, rock and firs, and the depth is full of mist
const MIST = new THREE.Color('#b7a3a4'), day = { value: 1 };
const knitted = (m, how, strong) => { m.onBeforeCompile = s => { s.uniforms.day = day; const w = how !== 'fir';
  s.vertexShader = 'varying vec3 kP;varying vec3 kN;varying vec2 kU;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    { vec4 w = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\n w = instanceMatrix * w;\n#endif\n kP = (modelMatrix * w).xyz; kN = mat3(modelMatrix) * normal; kU = uv; }`);
  s.fragmentShader = `uniform float day;varying vec3 kP;varying vec3 kN;varying vec2 kU;
    float stitch(vec2 p) { float x = abs(fract(p.x) - .5), v = fract(p.y - x * 1.25); return pow(sin(3.1416 * v), .55) * smoothstep(.0, .1, x) * smoothstep(.5, .4, x); }
  ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${TINY ? '' : `{ vec3 a = abs(kN); vec2 p = ${w ? 'a.y > .55 * length(kN) ? kP.xz * vec2(1.75, 2.4) : vec2(a.x > a.z ? kP.z : kP.x, kP.y * .72) * 2.5' : 'kU * vec2(20., 9.)'};
    float f = 1. - smoothstep(.22, .6, max(fwidth(p.x), fwidth(p.y))); if (f > 0.) diffuseColor.rgb *= mix(1., .7 + .42 * stitch(p), f * ${strong.toFixed(2)} * (a.y > .55 * length(kN) ? ${w ? '.62' : '1.'} : 1.)); }`}`)
    .replace('#include <opaque_fragment>', `outgoingLight = mix(outgoingLight, vec3(${MIST.r.toFixed(3)}, ${MIST.g.toFixed(3)}, ${MIST.b.toFixed(3)}) * day * .72, .94 * smoothstep(-1.2, -11., kP.y));\n#include <opaque_fragment>`); }; return m; };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5; return s - Math.floor(s); };
const noise = (x, z) => { const i = Math.floor(x), k = Math.floor(z), a = smooth(x - i), b = smooth(z - k); return lerp(lerp(hash(i, k), hash(i + 1, k), a), lerp(hash(i, k + 1), hash(i + 1, k + 1), a), b); };
const edgeOf = new Map(), edges = x => { let e = edgeOf.get(x); if (!e) edgeOf.set(x, e = edgesAt(x)); return e; }; // asked for the same x again and again while the ground is laid
const edgesAt = x => { const w = clamp((Math.abs(x) - 5.5) / 7, 0, 1), j = noise(x * 1.3, 4) * .5 - .25; return [-w * (noise(x * .25, 1) * 5 - 1.5) + j, -GAP + w * (noise(x * .25, 9) * 5 - 1.5) + j * (Math.abs(x) > 2 ? 1 : 0), w]; };
function ground(x, z) {
  const [near, far, w] = edges(x);
  const quiet = clamp((Math.hypot(x * 1.1, z - HZ) - 5) / 8, 0, 1) * w;
  const open = clamp((Math.hypot(x * 1.1, z - HZ) - 4.4) / 3.5, 0, 1) * clamp((Math.abs(x) - 2.4) / 3, 0, 1) * smooth(clamp((Math.max(z - near, far - z) - 1) / 4, 0, 1)), a = open && noise(x * .3 + z * .16, z * .42 - x * .1), top = quiet * (noise(x * .13, z * .13) * 2.6 - .7) + Math.max(0, Math.abs(x) - 24) * .12 + open * (a * a * (3 - 2 * a) - .34) * .95; // drifts, blown across the light
  const d = Math.min(near - z, z - far); if (d <= 0) return top;
  const step = Math.min(1, d / 1.7); return top - (Math.sqrt(step) * 17 + Math.min(d, 7) * 1.6) * (.8 + noise(x * .5, z * .7) * .35);
}
const CAT = V(3.1, 0, -GAP * .47); CAT.y = deckY(CAT.z) - .1; const BALL = V(-2.3, 0, -1.7); BALL.y = deckY(BALL.z) - .1;
function pillar(x, z, top, rad) { const g = new THREE.CylinderGeometry(rad, rad * 1.9, 24, 9, 9), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i), n = y > 11.9 ? 1 : .8 + hash(Math.round(a.getX(i) * 9), Math.round(y * 3 + a.getZ(i) * 9)) * .45; a.setX(i, a.getX(i) * n); a.setZ(i, a.getZ(i) * n); } g.computeVertexNormals(); const m = new THREE.Mesh(g, knitted(stuff({ color: '#66707f', roughness: 1, flatShading: true }), 'rock', 1)); m.position.set(x, top - 12.12, z); m.receiveShadow = m.castShadow = true; scene.add(m); if (TINY || coarse) { const c = new THREE.Mesh(new THREE.SphereGeometry(rad * 1.02, 12, 6, 0, 6.3, 0, 1.571), stuff({ color: '#e9eef0', roughness: 1 })); c.scale.y = .16; c.position.set(x, top - .15, z); c.receiveShadow = true; scene.add(c); return; }
  // a thick roll of snow over the edge, knitted like the ground
  const q = new THREE.LatheGeometry([[.6, -.34], [.98, -.4], [1.1, -.33], [1.15, -.2], [1.12, -.08], [1.02, 0], [.84, .04], [.5, .055], [0, .06]].map(([r, y]) => new THREE.Vector2(r * rad, y)), 40), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Z = p.getZ(i), w = Math.atan2(Z, X), e = clamp(Math.hypot(X, Z) / rad - .7, 0, .4), n = Math.sin(w * 3 + x) * .5 + Math.sin(w * 5 + z) * .3 + Math.sin(w * 8 + x * 2) * .2; p.setX(i, X * (1 + n * e * .16)); p.setZ(i, Z * (1 + n * e * .16)); if (p.getY(i) < -.1) p.setY(i, p.getY(i) * (1.05 + n * .45)); }
  q.computeVertexNormals(); const c = new THREE.Mesh(q, knitted(stuff({ color: '#f4f7fb', roughness: 1 }), 'land', 1)); c.position.set(x, top - .05, z); c.castShadow = true; c.receiveShadow = true; scene.add(c); }
pillar(CAT.x, CAT.z, CAT.y, .95); pillar(BALL.x, BALL.z, BALL.y, .8); pillar(8.5, -GAP * .7, -1.6, 1.4); if (Q.get('cam') !== 'side') pillar(-9.5, -GAP * .35, -1.2, 1.5);
{
  const xs = [], zs = []; for (let i = 0; i <= pick(110, 76); i++) { const t = i / pick(55, 38) - 1; xs.push(Math.sign(t) * (Math.abs(t) * 18 + t ** 4 * 72)); }
  for (let z = 40; z > 2.4; z -= pick(1.7, 4)) zs.push(z); for (const z of [1.6, .9, .35, .02, -.12, -.5, -1, -1.7]) zs.push(z); for (let i = 1; i < 9; i++) zs.push(-1.7 - i / 9 * (GAP - 3.4)); for (const z of [-1.7, -1, -.5, -.12, .02, .35, .9, 1.6]) zs.push(-GAP - z); for (let z = -GAP - 2.4; z > -115; z -= pick(1.8, 4.5)) zs.push(z);
  const pos = [], col = [], nor = [], snow = new THREE.Color('#f4f7fb'), rock = new THREE.Color('#5d6877'), rock2 = new THREE.Color('#79808c'), c = new THREE.Color();
  // grid lines bend with the cliff edge, so the snow ends in a clean line
  const pt = (x, z) => { const [n, f] = edges(x), k = z > -GAP / 2 ? n * clamp(1 - Math.abs(z) / (GAP / 2), 0, 1) : (f + GAP) * clamp(1 - Math.abs(z + GAP) / (GAP / 2), 0, 1); return V(x, ground(x, z + k), z + k); }, n = V(0, 0, 0), e1 = V(0, 0, 0), e2 = V(0, 0, 0);
  const grid = [], at = (i, k) => grid[i * 1000 + k] ??= pt(xs[i], zs[k]);
  const soft = p => { const e = .4, a = ground(p.x + e, p.z) - ground(p.x - e, p.z), b = ground(p.x, p.z + e) - ground(p.x, p.z - e); return Math.abs(a) + Math.abs(b) > 1.4 ? V(0, 1, 0) : V(-a, 2 * e, -b).normalize(); };
  const tri = (a, b, d, s) => { n.crossVectors(e1.subVectors(b, a), e2.subVectors(d, a)).normalize(); const y = (a.y + b.y + d.y) / 3; c.copy(s ? snow : rock).lerp(rock2, s ? 0 : hash(Math.round(y * .8), 3) * .8);  for (const p of [a, b, d]) { pos.push(p.x, p.y, p.z); col.push(c.r, c.g, c.b); const m = s ? p.soft ??= soft(p) : n; nor.push(m.x, m.y, m.z); } };
  for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < zs.length - 1; k++) { const a = at(i, k), b = at(i + 1, k), d = at(i, k + 1), e = at(i + 1, k + 1); const lo = Math.min(a.y, b.y, d.y, e.y), hi = Math.max(a.y, b.y, d.y, e.y), zc = (zs[k] + zs[k + 1]) / 2, s = ((zc > .02 || zc < -GAP - .02) && hi - lo < pick(4, 2.2)) || (lo > -1.6 && hi - lo < .75); tri(a, b, d, s); tri(b, e, d, s); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.boundingSphere = new THREE.Sphere(V(0, 0, -40), 160); // always in view: no need to measure it
  const land = new THREE.Mesh(g, knitted(stuff({ vertexColors: true, roughness: 1 }), 'land', 1)); land.receiveShadow = true; scene.add(land);
}
for (let i = 0; i < pick(5, 1); i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(190, GAP + 6), new THREE.MeshBasicMaterial({ color: '#b9a5a5', transparent: true, opacity: pick(.16, .5), depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, -11 - i * 2.2, -GAP / 2); scene.add(m); }
if (!TINY) for (const far of [0, 1]) { // the snow rolls softly over the edge
  const P3 = [], I = [], sec = [[1.5, -.06], [.7, .06], [.3, .12], [.0, .1], [-.2, -.02], [-.26, -.2], [-.12, -.36], [.25, -.5]], n = 150, ex = i => { const t = i / n * 2 - 1; return Math.sign(t) * (Math.abs(t) * 14 + t * t * 14); };
  for (let i = 0; i <= n; i++) { const x = ex(i), z = edges(x)[far], s = far ? -1 : 1; let nx = -(edges(x + .3)[far] - edges(x - .3)[far]) / .6 * s, nz = s; const l = Math.hypot(nx, nz), under = 1 - smooth(clamp((Math.abs(x) - 1.7) / .8, 0, 1)), k = .75 + noise(x * .9, 20 + far) * .7; nx /= l; nz /= l; const base = ground(x + nx * 1.2, z + nz * 1.2); for (const [a, b] of sec) P3.push(x + nx * a * k, base + b * k + .02 - under * .1, z + nz * a * k); }
  for (let i = 0; i < n; i++) for (let k = 0; k < sec.length - 1; k++) { const a = i * sec.length + k, b = a + sec.length; far ? I.push(a, a + 1, b, b, a + 1, b + 1) : I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P3.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); g.boundingSphere = new THREE.Sphere(V(0, 0, -GAP / 2), 45); const m = new THREE.Mesh(g, knitted(stuff({ color: '#f4f7fb', roughness: 1, side: THREE.DoubleSide }), 'land', 1)); m.receiveShadow = true; scene.add(m);
}
// five kinds of tree: [height of the tier, its radius, its length] from the ground up, as parts of the tree's height; how deep the snow lies; two wools
const KINDS = [
  { t: [[.08, .27, .36], [.28, .215, .36], [.48, .16, .36], [.68, .105, .36]], snow: 1, c: ['#3f6a5c', '#2f5148'], f: .3 }, // the plain fir
  { t: [[.05, .15, .34], [.27, .135, .33], [.49, .11, .32], [.7, .08, .3]], snow: .62, c: ['#4f8580', '#2c5560'], f: .62 }, // tall and slim, striped, with a bobble
  { t: [[.05, .41, .4], [.27, .33, .38], [.5, .23, .4]], snow: 1.22, c: ['#74884f', '#4f6641'], f: .36 }, // low and wide, bent under its snow
  { t: [[.1, .24, .3], [.33, .22, .3], [.55, .16, .28], [.75, .1, .27]], snow: .5, c: ['#2f4d52', '#24403f'], f: .55, lean: .2 }, // old, crooked, with gaps
  { t: [[.27, .29, .62]], egg: 1, snow: 0, c: ['#c98a3c', '#a4553a'], f: .74 }]; // round, still in its autumn wool
const leaning = (T, y) => T.lean * T.h * Math.max(0, y) ** 1.6; // how far the stem has bent at this part of its height
let tier, trees, firs, eggs = null, near3 = null; const up2 = new THREE.Color();
{ // trees, two instanced layers: wool and snow
  const spots = []; let c = 0; while (spots.length < pick(120, 52)) { const x = (rnd() - .5) * 120, z = 34 - rnd() * 130; if (Math.abs(x) < 8 || (TINY && z > 9) || (z < 8 && z > -GAP - 7)) continue; const h = 2.6 + rnd() * 4.5, close = Math.hypot(x, (z + 12) * .8) < 25, q = hash(x, z), kind = close ? [2, 1, 4, 0, 3][c++ % 5] : q < .3 ? 0 : q < .52 ? 1 : q < .74 ? 2 : q < .9 ? 3 : 4, K = KINDS[TINY && kind === 4 ? 2 : kind];
    const T = Object.assign([x, z, h * [1, 1.3, .78, 1.05, .8][kind]], { K, close, lean: (K.lean || .03) * (hash(z, x) < .5 ? -1 : 1) * (.7 + .6 * hash(x, 7)), turn: hash(z, 3) * 6.28 }); T.h = T[2]; if (kind === 1 && z < HZ - 9 && Math.abs((x + 6.2) / (HZ + 8.2 - z) - .77) < .16) T[0] += 14; /* its bobble looked like somebody's hat behind the roof */ spots.push(T); } firs = spots;
  tier = (sn, seg = pick(11, 6)) => { const pts = TINY ? sn ? [[0, 1.03], [.6, .47]] : [[0, 1], [1, 0]] : sn ? [[0, 1.02], [.3, .62], [.62, .3], [.5, .34], [0, .5]] : [[0, 1], [.36, .55], [.74, .17], [1, 0], [.8, .02], [0, .16]], g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)).reverse(), seg), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const an = Math.atan2(a.getX(i), a.getZ(i)), q = 1 + .13 * Math.sin(an * 5.5); a.setX(i, a.getX(i) * q); a.setZ(i, a.getZ(i) * q); } g.computeVertexNormals(); return g; };
  const cones = spots.filter(T => !T.K.egg), all = cones.reduce((a, T) => a + T.K.t.length, 0), im = trees = [tier(false), tier(true)].map((g, s) => new THREE.InstancedMesh(g, knitted(stuff({ color: s ? '#eef3f8' : '#ffffff', roughness: 1, side: THREE.DoubleSide }), 'fir', 1), all)); let i = 0;
  for (const T of cones) T.K.t.forEach(([y, r, l], k) => { const h = T.h, d = leaning(T, y), tilt = Math.atan(T.lean * 1.6 * Math.max(.05, y) ** .6), p = V(T[0] + Math.cos(T.turn) * d, ground(T[0], T[1]) + h * y, T[1] + Math.sin(T.turn) * d), q = new THREE.Quaternion().setFromAxisAngle(V(Math.sin(T.turn), 0, -Math.cos(T.turn)), tilt).multiply(q1.setFromAxisAngle(UP, k * 2 + T[0]));
    im[0].setMatrixAt(i, m4.compose(p, q, V(h * r, h * l, h * r))); im[0].setColorAt(i, up2.set(T.K.c[k % 2]).multiplyScalar(.86 + hash(T[0], k) * .2)); const w = T.K.snow * (.85 + .3 * hash(k, T[1])); im[1].setMatrixAt(i++, m4.compose(p.add(V(0, h * l * (1 - w) * 1.02, 0)), q, V(h * r * w, h * l * w, h * r * w))); });
  for (const o of im) { o.castShadow = o === im[0]; o.frustumCulled = false; scene.add(o); }
  const round = spots.filter(T => T.K.egg); if (round.length) { const pts = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI; pts.push(new THREE.Vector2(Math.sin(a) * (1 + .06 * Math.cos(a)), .5 - .5 * Math.cos(a))); } eggs = [0, 1].map(s => new THREE.InstancedMesh(new THREE.LatheGeometry(s ? pts.slice(5) : pts, 11), knitted(stuff({ color: s ? '#eef3f8' : '#ffffff', roughness: 1 }), 'fir', 1), round.length));
    round.forEach((T, i) => { const [y, r, l] = T.K.t[0], h = T.h, p = V(T[0], ground(T[0], T[1]) + h * y, T[1]); eggs[0].setMatrixAt(i, m4.compose(p, q1.setFromAxisAngle(UP, T.turn), V(h * r, h * l, h * r))); eggs[0].setColorAt(i, up2.set(T.K.c[i % 2]).multiplyScalar(.9)); eggs[1].setMatrixAt(i, m4.compose(p, q1, V(h * r * 1.05, h * l * 1.03, h * r * 1.05))); }); for (const o of eggs) { o.castShadow = o === eggs[0]; o.frustumCulled = false; scene.add(o); }
    const stem = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03, .045, .42, 7), stuff({ color: '#6b4a33', roughness: 1 }), round.length); round.forEach((T, i) => stem.setMatrixAt(i, m4.compose(V(T[0], ground(T[0], T[1]) + T.h * .15, T[1]), q1.identity(), sc.setScalar(T.h)))); stem.frustumCulled = false; scene.add(stem); }
}
{ // sky
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { day }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;uniform float day;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.93,.60,.38),vec3(.62,.55,.56),smoothstep(-.02,.16,y));c=mix(c,vec3(.17,.31,.46),smoothstep(.1,.5,y));c=mix(c,vec3(.05,.12,.24),smoothstep(.4,1.,y));vec3 n=normalize(d);c+=vec3(.9,.42,.12)*pow(max(0.,dot(n,normalize(vec3(-.85,.1,-.5)))),7.)*.55;gl_FragColor=vec4(c*day,1.);}' })); scene.add(sky);
}
const skyLight = new THREE.HemisphereLight('#8fb2dc', '#6a6478', 1.45); scene.add(skyLight);
const sun = new THREE.DirectionalLight('#ffb27a', 2.9); sun.position.set(-19, 10.5, -GAP / 2 + 12); sun.target.position.set(0, -1, -GAP / 2 - 3); sun.castShadow = true;
sun.shadow.mapSize.setScalar(coarse ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun, sun.target);

// ---------- what the wool was sheltering
const M = (c, o = {}) => stuff({ color: c, roughness: .85, ...o });
const put = (g, m, x, y, z, p) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
// a board with rounded edges. All boards share their corners, so these are worked out once (RoundedBoxGeometry did it for each, a second on a phone)
const corners = {}, plank = (w, h, d, seg, r) => { const T = corners[seg] ??= (() => { const g = new RoundedBoxGeometry(1, 1, 1, seg, .2), p = g.attributes.position.array; return { n: g.attributes.normal.array, s: Int8Array.from(p, Math.sign), uv: new Float32Array(p.length / 3 * 2) }; })(), P = new Float32Array(T.n.length), B = [w / 2 - r, h / 2 - r, d / 2 - r]; for (let i = 0; i < P.length; i++) P[i] = B[i % 3] * T.s[i] + T.n[i] * r;
  return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(P, 3)).setAttribute('normal', new THREE.BufferAttribute(T.n, 3)).setAttribute('uv', new THREE.BufferAttribute(T.uv, 2)); };
const box = (w, h, d, c, x, y, z, p = scene, o = {}) => put(TINY && Math.min(w, h, d) < .07 ? new THREE.BoxGeometry(w, h, d) : plank(w, h, d, pick(coarse ? 2 : 3, 1), Math.min(w, h, d) * .28), M(c, o), x, y, z, p);
const cyl = (r, h, c, x, y, z, p = scene, o = {}) => put(new THREE.CylinderGeometry(r, r, h, pick(18, 8)), M(c, o), x, y, z, p);
const turn = (pts, c, x, y, z, p, o = {}) => put(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), pick(28, 9)), M(c, { side: THREE.DoubleSide, ...o }), x, y, z, p);
const rod = (pts, r, c, p, o = {}) => put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => V(...q))), pick(24, 8), r, pick(8, 4)), M(c, o), 0, 0, 0, p);
function knit(cols, rows, place, colour, p) { const im = new THREE.InstancedMesh(wool.geometry, woolMat, cols * rows); let i = 0; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { place(k, r, m4); im.setMatrixAt(i, m4); im.setColorAt(i++, colour(k, r)); } im.castShadow = im.receiveShadow = true; small_.push(im); p.add(im); }
let blanket; const home = new THREE.Group(); home.position.set(0, 0, HZ); scene.add(home);
{ const st0 = V(0, 0, 0); for (let i = 0; i < 46; i++) { const f = i / 46 * 4, s = f | 0, u = (f - s - .5) * 2, a = s % 2 ? HD : HW, x = s === 0 ? u * HW : s === 1 ? HW : s === 2 ? -u * HW : -HW, z = s === 0 ? HD : s === 1 ? -u * HD : s === 2 ? -HD : u * HD; const o = put(new THREE.IcosahedronGeometry(.24, pick(1, 0)), M('#7a7674', { flatShading: true }), x * 1.03, -.05, z * 1.03, home); o.scale.set(1 + hash(i, 1) * .4, .7, .8 + hash(i, 2) * .3); o.rotation.y = i; } }
for (let i = 0; i < 13; i++) box(.345, .06, HD * 2 - .1, ['#8f633d', '#9a6d44', '#83593a'][i % 3], (i - 6) * .35, .1, 0, home);
const stove = new THREE.Group(), iron = '#2b3033', io = { roughness: .5, metalness: .35 }; stove.position.set(1.35, .13, -1.4); home.add(stove);
box(.82, .62, .62, iron, 0, .56, 0, stove, io); box(.92, .07, .72, '#363c40', 0, .89, 0, stove, io); box(.88, .06, .68, '#363c40', 0, .25, 0, stove, io); for (const a of [-.33, .33]) for (const b of [-.23, .23]) turn([[.02, 0], [.045, .02], [.03, .12], [.06, .24]], iron, a, 0, b, stove, io);
box(.52, .4, .05, '#3d4448', 0, .57, .315, stove, io); const flame = { value: 0 }, glows = (w, h, frag, o) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ fog: false, uniforms: { t: flame }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float t;void main(){' + frag + '}', ...o }));
{ const f = glows(.38, .26, 'vec2 p=vec2(v.x*4.5,v.y*2.4-t*1.9);float n=0.,a=.55;for(int i=0;i<3;i++){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);n+=a*mix(mix(fract(sin(dot(q,vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,0.),vec2(127.1,311.7)))*43758.5),f.x),mix(fract(sin(dot(q+vec2(0.,1.),vec2(127.1,311.7)))*43758.5),fract(sin(dot(q+vec2(1.,1.),vec2(127.1,311.7)))*43758.5),f.x),f.y);p=p*2.1+vec2(3.7,-t*.8);a*=.5;}float lean=.05*sin(t*2.3+v.y*4.),tong=.62+.24*sin((v.x+lean)*15.+sin(t*1.7)*1.3)+.12*sin((v.x-lean)*31.-t*3.1);tong*=.35+.65*sin(clamp(v.x,0.,1.)*3.1416);float k=clamp((tong*(.55+n*.75)-v.y*.95)*2.6,0.,1.);vec3 c=mix(vec3(.13,.02,.01),vec3(.85,.17,.02),smoothstep(0.,.3,k));c=mix(c,vec3(1.,.5,.08),smoothstep(.3,.65,k));c=mix(c,vec3(1.,.88,.5),smoothstep(.7,1.,k));c+=vec3(.5,.1,.0)*smoothstep(.16,.0,v.y)*(.6+.4*n);gl_FragColor=vec4(c,1.);', {}); f.position.set(0, .57, .343); stove.add(f);
  const g = glows(1.7, 1.5, 'vec2 p=(v-vec2(.5,.95))*vec2(2.,1.1);float a=max(0.,1.-length(p));gl_FragColor=vec4(vec3(1.,.42,.1)*a*a*(.42+.05*sin(t*7.)+.04*sin(t*11.3)),1.);', { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); g.rotation.x = -Math.PI / 2; g.position.set(0, .035, 1.1); stove.add(g); }
 for (let i = -2; i < 3; i++) box(.022, .27, .02, iron, i * .075, .57, .355, stove, io); cyl(.022, .1, '#b9874a', .3, .57, .36, stove, { metalness: .7, roughness: .3 }).rotation.x = 1.57;
const pipe = new THREE.Group(), cap = turn([[.2, 0], [.17, .1], [.02, .2]], '#454c50', 1.35, 5.48, HZ - 1.52, scene, io); pipe.position.set(1.35, 1.03, HZ - 1.52); cyl(.09, 4.4, '#34393c', 0, 2.2, 0, pipe, io); for (const y of [.7, 2, 3.7]) cyl(.105, .06, '#454c50', 0, y, 0, pipe, io);
{ const k = new THREE.Group(); k.position.set(-.2, .925, .08); stove.add(k); const e = { roughness: .28 }; turn([[0, 0], [.15, .005], [.175, .05], [.16, .13], [.1, .19], [.07, .2]], '#b8402c', 0, 0, 0, k, e); turn([[.075, .2], [.05, .225], [.012, .23], [.022, .26], [0, .272]], '#b8402c', 0, 0, 0, k, e); rod([[-.14, .08, 0], [-.21, .12, 0], [-.25, .19, 0]], .021, '#b8402c', k, e); rod([[-.1, .18, 0], [-.09, .31, 0], [.09, .31, 0], [.1, .18, 0]], .011, '#2b3033', k); }
for (let i = 0; i < 7; i++) { const o = cyl(.07, .42, ['#7b5636', '#8d6540', '#6b4a30'][i % 3], .62 + (i < 4 ? i : i - 3.5) * .145 - .02, i < 4 ? .07 : .19, .1, stove); o.rotation.x = 1.57; }
{ const b = new THREE.Group(); b.position.set(-1.5, .13, -.95); home.add(b); const w = '#7c5432'; for (const x of [-.5, .5]) { for (const z of [-.98, .98]) turn([[.05, 0], [.05, z < 0 ? .95 : .55], [.07, z < 0 ? .98 : .58], [.05, z < 0 ? 1.05 : .65], [0, z < 0 ? 1.07 : .67]], w, x, 0, z, b); box(.06, .2, 1.9, w, x, .3, 0, b); } box(.98, .5, .05, '#8a603b', 0, .68, -.98, b); box(.98, .26, .05, '#8a603b', 0, .38, .98, b); box(1, .24, 1.86, '#efe4cf', 0, .44, 0, b); box(1.035, .3, 1.27, '#27475a', 0, .425, .285, b); const pil = put(new THREE.SphereGeometry(1, pick(20, 10), pick(14, 6)), M('#fbf4e6'), 0, .63, -.68, b); pil.scale.set(.36, .1, .22);
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), qs = [1, -1].map(s => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, s * 1.35, 0, 'YXZ'))); const BW = pick(19, 11), BR = pick(25, 15), bk = 12 / (BW - 1), br = 16 / (BR - 1), old = (k, r) => (r + (k % 4 < 2 ? k % 4 : 4 - k % 4)) % 6 < 2 ? C.must : r % 8 === 7 ? C.oat : C.navy; blanket = { BW, BR, old, rows: 0, im: null }; knit(BW, BR, (k0, r0, m) => { const k = k0 * bk, r = r0 * br, x = (k - 6) * .1, drop = Math.max(0, Math.abs(x) - .5); m.compose(V(Math.sign(x) * Math.min(Math.abs(x), .52), .575 - drop * 1.5 + Math.sin(k * 1.1 + r * .3) * .006, .88 - r * .075), q, V(.6 * bk, .6 * br, .6 * (bk + br) / 2)); }, old, b); blanket.im = small_[small_.length - 1]; }
{ const g = new THREE.Group(); g.position.set(1.5, .13, .75); home.add(g); if (TINY) turn([[0, .7], [.5, .7], [.52, .72], [.5, .745], [0, .745]], '#96683d', 0, 0, 0, g); else { // the edge is cut by hand in little scoops, with a groove inside it
    const o = put(new THREE.LatheGeometry([[0, .7], [.49, .7], [.515, .712], [.522, .728], [.505, .745], [.462, .747], [.456, .739], [.448, .739], [.442, .747], [0, .747]].map(q => new THREE.Vector2(...q)), pick(144, 72)), M('#8a5a33', { side: THREE.DoubleSide }), 0, 0, 0, g), a = o.geometry.attributes.position; o.userData.old = 1; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i), R = Math.hypot(x, z); if (R > .47) { const w = Math.atan2(x, z), k = 1 - .034 * Math.abs(Math.sin(w * 18)) - .008 * Math.sin(w * 5 + 1); a.setX(i, x * k); a.setZ(i, z * k); } } o.geometry.computeVertexNormals(); } turn([[.05, .7], [.045, .5], [.08, .4], [.05, .25], [.07, .12]], '#7b5232', 0, 0, 0, g); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; rod([[Math.cos(a) * .04, .18, Math.sin(a) * .04], [Math.cos(a) * .2, .13, Math.sin(a) * .2], [Math.cos(a) * .33, .02, Math.sin(a) * .33]], .032, '#7b5232', g); }
  turn([[0, .747], [.047, .747], [.054, .85], [.049, .85], [.043, .76], [0, .76]], '#ddd3bd', -.24, 0, .1, g, { roughness: .75 }); rod([[-.292, .835, .1], [-.335, .825, .1], [-.335, .78, .1], [-.288, .77, .1]], .0085, '#ddd3bd', g); if (!TINY) { const rim = put(new THREE.TorusGeometry(.0515, .0042, 6, 40), M('#27475a', { roughness: .8 }), -.24, .851, .1, g); rim.rotation.x = 1.571; for (const [w, r] of [[2.2, .011], [2.5, .007], [.5, .009], [4.4, .008]]) { const c = put(new THREE.SphereGeometry(r, 7, 5), M('#2a2320'), -.24 + Math.sin(w) * .0535, .846, .1 + Math.cos(w) * .0535, g); c.scale.set(.75, .8, .75); } } 
  turn([[0, .745], [.1, .745], [.11, .77], [.05, .8], [.09, .84], [.09, .89], [.05, .91], [.05, .93]], '#8a5c34', .16, 0, -.08, g); }
const bulb = new THREE.Mesh(new THREE.LatheGeometry([[.045, 0], [.085, .07], [.075, .14], [.04, .22], [.036, .28]].map(p => new THREE.Vector2(...p)), 20), M('#c9a987', { emissive: '#ff8a2c', emissiveIntensity: .42, roughness: 1, side: THREE.DoubleSide, transparent: true, forceSinglePass: true, opacity: .5 })); bulb.position.set(1.66, 1.06, .67); home.add(bulb);
{ const g = new THREE.Group(); g.position.set(.72, .13, 1.2); g.rotation.y = 2.2; home.add(g); const w = '#7b5232'; turn([[0, .42], [.19, .42], [.205, .445], [.19, .47], [0, .46]], '#96683d', 0, 0, 0, g); for (let i = 0; i < 4; i++) { const a = i * 1.57 + .78; rod([[Math.cos(a) * .13, .43, Math.sin(a) * .13], [Math.cos(a) * .19, 0, Math.sin(a) * .19]], .019, w, g); } }
{ const q = new THREE.Quaternion(), e = new THREE.Euler(); const ring = []; for (let r = 0; r < 9; r++) { const n = Math.round(6.283 * (r + .7) * .085 / .1); for (let k = 0; k < n; k++) ring.push([r, k / n * 6.283]); } knit(ring.length, 1, (k, _, m) => { const [r, a] = ring[k]; q.setFromEuler(e.set(-Math.PI / 2, a, 0, 'YXZ')); m.compose(V(-Math.sin(a) * (r + .7) * .085 + .1, .15, -Math.cos(a) * (r + .7) * .085 + .15), q, sc.set(.62, .68, .45)); }, k => [C.red, C.red, C.oat, C.navy, C.oat, C.must, C.red, C.navy, C.oat][ring[k][0]], home); }
const lamp = new THREE.PointLight('#ff9d48', 30, 13, 1.7); lamp.position.set(.5, 1.7, HZ - .1); scene.add(lamp);

// wood gets its grain, sheets and cushions a weave; only close by
const woody = s => { s.vertexShader = 'attribute vec3 grain;varying vec3 vG;varying vec3 vQ;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = grain; vQ = position;'); s.fragmentShader = 'varying vec3 vG;varying vec3 vQ;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { float L = length(vG), n = 1. - smoothstep(2., 6.5, length(vViewPosition)); if (L < 1.5 && n > 0.) { if (L > .5) { vec3 G = vG / L; float a = dot(vQ, G); vec3 p = vQ - a * G; float u = dot(p, vec3(1., 1.27, .83)), w = sin(a * 2.7 + u * 11.) * .5 + sin(a * 6.3 - u * 17.) * .22, r = sin(u * 95. + w * 4.2), f = sin(u * 430. + w * 9. + sin(a * 23.) * .6);
      diffuseColor.rgb *= 1. + n * (.05 - .2 * smoothstep(.1, 1., r) - .07 * smoothstep(0., 1., f)); if (L > 1.15) { float b = fract(p.z / .17 + .5), e = min(b, 1. - b) * .17, i = floor(p.z / .17 + .5); vec2 k = vec2(a - .13 * sin(i * 2.4), (b - .5) * .17 + .02 * sin(i * 5.1)); float d = length(k * vec2(.6, 1.)); diffuseColor.rgb *= (1. - .55 * (1. - smoothstep(.0015, .0045, e))) * (.93 + .11 * sin(i * 3.7)) * (1. - .3 * smoothstep(-.2, .9, sin((u + .05 / (d + .035)) * 60.)) * n) * (1. - .55 * (1. - smoothstep(.006, .016, d))); } } else { float c = sin(vQ.x * 420.) * sin((vQ.y + vQ.z) * 420.); diffuseColor.rgb *= 1. - (1. - smoothstep(1.2, 3., length(vViewPosition))) * .13 * smoothstep(-.3, .8, c); } } }`); };
const bare = []; // the grain comes a few seconds after the first view, so that loading does not wait for it
function fuse(root, stop = []) {
  const grain = (g, m, M4, m0) => { const c = new THREE.Color().copy(m.color).convertLinearToSRGB(), v = V(); g.computeBoundingBox(); g.boundingBox.getSize(v); const w = (c.r - c.b) / Math.max(c.r, .01) > .35 || (c.b > c.r && c.g > .3), cloth = !w && (c.r > .8 || (c.b > c.r + .1)); if (w) { v.x >= v.y && v.x >= v.z ? v.set(1, 0, 0) : v.y >= v.z ? v.set(0, 1, 0) : v.set(0, 0, 1); v.transformDirection(M4); if (m0) v.multiplyScalar(1.3); } else v.set(cloth ? 0 : 3, 0, 0); return v; };
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), bins = [[], []], gone = [];
  (function walk(o) { for (const c of o.children) { if (stop.includes(c)) continue; walk(c); const m = c.material; if (!c.isMesh || c.isInstancedMesh || !(m.isMeshStandardMaterial || m.isMeshLambertMaterial) || m.transparent || m.emissive.getHex()) continue;
    let g = c.geometry; if (m.flatShading) { g = g.index ? g.toNonIndexed() : g.clone(); g.computeVertexNormals(); } // every corner is written once, already in its place, into one list per kind
    const I = g.index?.array, p = g.attributes.position.array, q = g.attributes.normal.array, n = I ? I.length : p.length / 3, a = c.matrixWorld.clone().premultiply(inv), e = a.elements, k = new THREE.Matrix3().getNormalMatrix(a).elements, P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), G = TINY ? null : new Float32Array(n * 3), v = TINY ? null : grain(g === c.geometry ? g : c.geometry, m, c.matrixWorld, c.userData.old), { r, g: gg, b } = m.color;
    for (let i = 0, o = 0; i < n; i++, o += 3) { const j = (I ? I[i] : i) * 3, x = p[j], y = p[j + 1], z = p[j + 2], u = q[j], w = q[j + 1], t = q[j + 2]; P[o] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[o + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[o + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      const X = k[0] * u + k[3] * w + k[6] * t, Y = k[1] * u + k[4] * w + k[7] * t, Z = k[2] * u + k[5] * w + k[8] * t, l = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); N[o] = X * l; N[o + 1] = Y * l; N[o + 2] = Z * l; C[o] = r; C[o + 1] = gg; C[o + 2] = b; if (G) { G[o] = v.x; G[o + 1] = v.y; G[o + 2] = v.z; } }
    bins[m.roughness < .6 ? 1 : 0].push([P, N, C, G]); gone.push(c); } })(root);
  for (const c of gone) c.removeFromParent(); bins.forEach((b, i) => { if (!b.length) return; const all = new THREE.BufferGeometry(); ['position', 'normal', 'color', 'grain'].forEach((name, k) => { if (!b[0][k]) return; const l = new Float32Array(b.reduce((t, x) => t + x[k].length, 0)); let at = 0; for (const x of b) { l.set(x[k], at); at += x[k].length; } all.setAttribute(name, new THREE.BufferAttribute(l, 3)); }); const o = new THREE.Mesh(all, stuff({ vertexColors: true, roughness: i ? .4 : .88, metalness: i ? .25 : 0, side: THREE.DoubleSide })); if (!TINY && !i) bare.push(o.material); o.castShadow = o.receiveShadow = true; root.add(o); });
}
const wood = '#8a603b'; for (const s of [-1, 1]) { box(.2, 2.32, .3, wood, s * .93, 1.14, HD + .03, home); if (!TINY) box(.34, .16, .42, '#6f4b2d', s * .95, .06, HD + .05, home); } box(2.36, .19, .32, wood, 0, 2.27, HD + .03, home); // a frame that stands by itself: heavy posts on blocks, a beam across box(1.8, .05, .3, '#6f4b2d', 0, .13, HD + .02, home);
const SHELF = [-.1, .62, -HD + .25]; if (!TINY) { box(1.56, .05, .34, '#96683d', SHELF[0], SHELF[1] - .025, SHELF[2], home); box(1.44, .04, .3, '#83593a', SHELF[0], .3, SHELF[2], home); for (const x of [-.75, .75]) box(.06, .5, .32, '#7b5232', SHELF[0] + x, .36, SHELF[2], home); }
fuse(home);
const later = []; // small knitting that nobody misses in the first seconds: done after the page has appeared
// ---------- shapes from an image-to-3D model, knitted by code: making/code/knit.py laid the stitches, here they are only put in place
const balls = ['red', 'rust', 'oat', 'navy', 'must', 'teal', 'jade', 'blue', 'brown'], raw64 = (t, T) => { const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
const toyGeo = TINY ? null : loops(5, 4), dark = stuff({ vertexColors: true, roughness: .75, side: THREE.DoubleSide });
const things = []; let eyeing = null; // eyeing: what the cat is looking at
function thingStep() { // the thing from your photo is knitted to the tune of the walk, a note for every few rows
  const gone = clamp(st.F1 / N, 0, 1), back = st.F2 > 0 || me.homeT > 0, close = Math.abs((keep.k > 0 || lost.gust ? HZ : head.z) - HZ) < 9; halo.visible = close; eyeing = null; // from far away nobody sees the dark filling
  for (const g of things) { const u = g.userData, i = u.i; if (g === keep.thing && (lost.on || lost.gust)) { u.im.count = u.n; u.im.visible = !coarse || lost.near || !!lost.gust; u.fill.visible = true; if (!u.whole) { u.whole = 1; u.fill.geometry.setDrawRange(0, Infinity); woolStep(g, u.n); } continue; } let k = me.homeT > 0 ? clamp((me.homeT - .5 - i * .55) / 1.25, 0, 1) : back ? 0 : 1 - clamp((gone - .3 - (5 - Math.min(i, 5)) * .05) / .09, 0, 1); if (u.born !== undefined) { const t = clamp((worldT - u.born) / KNITS_IN, 0, 1); k = Math.min(k, t < 1 ? t * (.55 + .45 * t) + .0001 : 1); if (ac && u.tune !== 17) { const q = Math.floor(k * 17 - .001); if (q > (u.tune ?? -1)) { u.tune = q; q < 16 ? note(q, .5) : [60, 64, 67, 72].forEach((m, i) => pluck(hz(m), i * .08, .5)); if (q === 16) u.tune = 17; } } }
    if (k > 0 && k < 1 && me.homeT > 0) { eyeing = g.getWorldPosition(u.at ??= V()); if (ac && worldT > (u.next || 0)) { u.next = worldT + 1.3 + Math.random() * 1.4; tick(.45, sideOf(eyeing.x, eyeing.z)); pat(1, sideOf(eyeing.x, eyeing.z), .25 + Math.random() * .3); } }
    const n = Math.round(u.n * k); if (u.im.count !== n) { u.im.count = n; } u.im.visible = n > 0 && (close || !coarse); u.fill.visible = n > 0 && close; if (u.skin) { const b = u.skein, on = back && k < 1 && close; b.visible = on; if (on) { const s = u.big * Math.cbrt(1 - k * .97); b.scale.setScalar(s); b.position.y = u.base + .046 * s; b.rotation.set(k * 5, k * 14, 0); } const pins = u.pins; pins.visible = on && n > 3; if (pins.visible) { const A = u.im.instanceMatrix.array, o = (n - 1) * 16 + 12; (u.hand ??= V(A[o], A[o + 1], A[o + 2])).lerp(T.set(A[o], A[o + 1], A[o + 2]), .35); const [p1, p2, lead] = pins.children; for (const p of [p1, p2]) { const s = p.userData.s; p.position.copy(u.hand); p.rotation.set(.45 + .1 * Math.sin(worldT * 15 + s), 0, -s * (.7 + .13 * Math.sin(worldT * 15 + s * 1.6))); } lead.position.copy(b.position); T.copy(u.hand).sub(b.position); lead.scale.set(1, T.length(), 1); lead.quaternion.setFromUnitVectors(UP, T.normalize()); } if (u.shown !== n) { u.shown = n; let a = 0, z = u.skin.length; if (n < u.n) while (a < z) { const m = a + z >> 1; u.skin[m] < n - 6 ? a = m + 1 : z = m; } else a = z; u.fill.geometry.setDrawRange(0, a * 3); } } if (u.rows) { const row = n < u.n ? u.rows[n] - 1.2 : 1e9; let a = 0, b = u.tall.length; while (a < b) { const m = a + b >> 1; u.tall[m] < row ? a = m + 1 : b = m; } u.fill.geometry.setDrawRange(0, n < u.n ? a * 3 : Infinity); u.foot.visible = n > 0; u.foot.material.opacity = .55 * Math.min(1, n / u.n * 8); if (g === keep.thing) woolStep(g, n); } }
}
let skeinGeo = null, pinGeo = null, endGeo = null, leadGeo = null;
function toys(list, p, geo = toyGeo) { // [name, x, turn]... as two objects however many there are: the stitches, and the dark filling with the button eyes
  const g = new THREE.Group(), all = list.map(([n]) => KNITS[n]), im = new THREE.InstancedMesh(TINY ? wool.geometry : geo, woolMat, all.reduce((a, K) => a + raw64(K.c, Uint8Array).length, 0)), X = V(), Y = V(), Z = V(), tint = new THREE.Color(), bits = []; let o = 0;
  list.forEach(([name, x, turn, y = 0, z = 0], j) => {
    const K = all[j], own = K.dye?.map(c => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace)), at = raw64(K.p, Int16Array), u = raw64(K.u, Int8Array), n = raw64(K.n, Int8Array), c = raw64(K.c, Uint8Array), M4 = new THREE.Matrix4().makeRotationY(turn).setPosition(x, y, z), paint = (q, col) => { const a = new Float32Array(q.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) col.toArray(a, i); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.deleteAttribute('uv'); bits.push(q.applyMatrix4(M4)); };
    for (let i = 0; i < c.length; i++, o++) { Y.fromArray(u, i * 3).normalize(); Z.fromArray(n, i * 3).normalize(); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X); im.setMatrixAt(o, m4.makeBasis(X, Y, Z).scale(sc.setScalar(K.s)).setPosition(at[i * 3] / 6e4, at[i * 3 + 1] / 6e4, at[i * 3 + 2] / 6e4).premultiply(M4)); im.setColorAt(o, tint.copy(own ? own[c[i]] : C[balls[c[i]]]).multiplyScalar(.92 + hash(i, 7) * .16)); }
    const core = new THREE.BufferGeometry(); core.setAttribute('position', new THREE.Float32BufferAttribute(Float32Array.from(raw64(K.v, Int16Array), x => x / 6e4), 3)); core.setIndex(new THREE.BufferAttribute(raw64(K.f, Uint16Array), 1)); core.computeVertexNormals(); paint(core, C[K.base].clone().multiplyScalar(.45));
    for (const e of K.eyes) paint(new THREE.SphereGeometry(e[6] || .0125, pick(10, 5), pick(8, 4)).translate(e[0], e[1], e[2]), new THREE.Color('#14181a'));
  });
  im.castShadow = false; im.receiveShadow = true; im.userData.toy = 1; small_.push(im); const fill = new THREE.Mesh(mergeGeometries(bits), dark); g.add(im, fill); p.add(g); g.userData = { im, fill, n: im.count, i: things.length }; if (p !== shelf) return g;
  // every piece of the filling comes with the stitch that covers it; before that there is only a ball of the same yarn
  const M = im.instanceMatrix.array, n = im.count, A = fill.geometry.attributes.position.array, I = fill.geometry.index.array, F = I.length / 3, when = new Uint16Array(F), cells = new Map(), W = .03, key = (x, y, z) => (Math.floor(x / W) + 500) * 1e6 + (Math.floor(y / W) + 500) * 1e3 + Math.floor(z / W) + 500, mid = V(), votes = {}; let low = 9, x0 = 9, x1 = -9;
  for (let i = 0; i < n; i++) { const x = M[i * 16 + 12], y = M[i * 16 + 13], z = M[i * 16 + 14], c = key(x, y, z); cells.has(c) ? cells.get(c).push(i) : cells.set(c, [i]); mid.x += x / n; mid.z += z / n; low = Math.min(low, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  for (let f = 0; f < F; f++) { let x = 0, y = 0, z = 0, d = 9, w = n; for (let j = 0; j < 3; j++) { const v = I[f * 3 + j] * 3; x += A[v] / 3; y += A[v + 1] / 3; z += A[v + 2] / 3; } for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const i of cells.get(key(x + a * W, y + b * W, z + c * W)) || []) { const e = (M[i * 16 + 12] - x) ** 2 + (M[i * 16 + 13] - y) ** 2 + (M[i * 16 + 14] - z) ** 2; if (e < d) { d = e; w = i; } } when[f] = w; }
  const order = Array.from(when.keys()).sort((a, b) => when[a] - when[b]), J = new I.constructor(I.length); order.forEach((f, i) => { J[i * 3] = I[f * 3]; J[i * 3 + 1] = I[f * 3 + 1]; J[i * 3 + 2] = I[f * 3 + 2]; }); fill.geometry.setIndex(new THREE.BufferAttribute(J, 1));
  for (const c of raw64(all[0].c, Uint8Array)) votes[c] = (votes[c] || 0) + 1; const main = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
  skeinGeo ||= mergeGeometries([...Array(9)].map((_, i) => new THREE.TorusGeometry(.047 - (i % 3) * .003, .0085, 5, 20).applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(i * 1.13, i * 2.4, i * .7)))).concat(new THREE.SphereGeometry(.046, 12, 8)));
  const skein = new THREE.Mesh(skeinGeo, stuff({ color: '#' + (all[0].dye ? new THREE.Color().setRGB(...all[0].dye[main].map(v => v / 255), THREE.SRGBColorSpace) : C[balls[main]]).getHexString(), roughness: 1 })); skein.visible = false; skein.position.set(mid.x, low, mid.z); g.add(skein); const pins = new THREE.Group(); for (const s of [1, -1]) { const p = new THREE.Mesh(pinGeo ||= new THREE.CylinderGeometry(.0055, .0055, .24, 6).translate(0, .1, 0), stuff({ color: '#c99a5b', roughness: .7 })), e = new THREE.Mesh(endGeo ||= new THREE.SphereGeometry(.014, 8, 6).translate(0, .226, 0), stuff({ color: '#27475a' })); p.add(e); p.userData.s = s; pins.add(p); } const lead = new THREE.Mesh(leadGeo ||= new THREE.CylinderGeometry(.006, .006, 1, 5).translate(0, .5, 0), skein.material); pins.add(lead); pins.visible = false; g.add(pins); Object.assign(g.userData, { skin: order.map(f => when[f]), skein, pins, base: low, big: clamp((x1 - x0) * 4.2, .9, 1.5) }); return g;
}
const shelf = new THREE.Group(); shelf.position.set(...SHELF); home.add(shelf); let shelfIn = 40, shelfGeo = null; // filled one by one in the first seconds, so that loading does not wait for it
const stock = TINY ? [] : [['rabbit', -1.2, .7, .075, .5], ['hippo', -.3, .35, -.59, .72], ['doll', -.52, .1], ['mug', -.08, -.18], ['guttus', .42, .5, -.59, .8], ['teapot', 1.5, -2.7, .255, 2.86]];
const doors = [-1, 1].map(s => { const g = new THREE.Group(); g.position.set(s * .81, .16, HD + .02); for (let i = 0; i < 3; i++) box(.274, 2.06, .045, ['#2f6673', '#2b5e6b', '#33707d'][i], -s * (.135 + i * .268), 1.04, 0, g); for (const y of [.35, 1.72]) for (const z of [-.035, .035]) box(.76, .12, .03, '#24505c', -s * .405, y, z, g); for (const z of [-.06, .06]) put(new THREE.SphereGeometry(.035, 10, 8), M('#d8a441'), -s * .72, 1, z, g); home.add(g); fuse(g); g.userData.s = s; return g; });
// window frames; they come and go with the rows of wool around them
const panes = new THREE.Group(); { const wide = [[0, -1.55, .8, .85, 1.75], [0, 1.55, .8, .85, 1.75], [1, 0, 1.5, .85, 1.75], [2, -.1, 1.24, .95, 1.75], [3, 0, 1.5, .85, 1.75]], b = .075, bar = (...a) => box(...a); panes.position.y = FLOOR + .85;
  for (const [s, u, w, y0, y1] of wide) { const g = new THREE.Group(); g.rotation.y = s * Math.PI / 2; panes.add(g); const off = s % 2 ? HW : HD, h = y1 - y0, y = (y0 + y1) / 2 - .85; for (const e of [-1, 1]) { bar(b, h + b, .19, wood, u + e * w / 2, y, off, g); bar(w + b, b, e < 0 ? .26 : .19, wood, u, y + e * h / 2 + (e < 0 ? .035 : 0), off, g); } bar(.035, h, .05, wood, u, y, off, g); bar(w, .035, .05, wood, u, y, off, g); }
  fuse(panes); home.add(panes); }
// your walk, knitted into the blanket while the walls go up: snow at the foot, the ravine, snow at the pillow, red where you went, orange where the cat sat
function walkMap(k, r) {
  const { BW, BR } = blanket, far = BR * .8, x = k - (BW - 1) / 2, m = (BW - 1) / 12, z = (r - 2.5) / (far - 2.5) * -GAP;
  if (r < 2) return Math.abs(x) < .6 ? C.red : C.oat; if (r > far) return r > far + 1 && Math.abs(x) < 2.6 ? C.red : Math.abs(x) < .6 ? C.red : C.oat;
  let best = path[0]; for (const q of path) if (Math.abs(q.z - z) < Math.abs(best.z - z)) best = q; const px = Math.round(best.x * m * 1.6); if (Math.abs(x - px) < .6) return C.red;
  const cz = Math.abs(z - CAT.z) * (far - 2.5) / GAP, cx = Math.abs(x - Math.round(CAT.x * m * 1.6)); return cz < 1.1 && cx < .6 + (cz < .55) ? C.rust : C.navy;
}
function blanketStep() { const b = blanket, want = path.length && landed ? Math.floor(clamp(st.F2 / (st.limit + AIR) * 1.15, 0, 1) * b.BR) : 0; if (want === b.rows) return; const a = Math.min(want, b.rows), z = Math.max(want, b.rows), map = want > b.rows; for (let r = a; r < z; r++) for (let k = 0; k < b.BW; k++) b.im.setColorAt(r * b.BW + k, map ? walkMap(k, r) : b.old(k, r)); b.im.instanceColor.needsUpdate = true; b.rows = want; }
const rowAt = y => { const i = slots.findIndex(s => s.p.y - FLOOR < y); return i < 0 ? N : i; }, rTop = rowAt(1.85), rLow = rowAt(.85); let pane = 1;
function windowStep() { const i = st.F2 > 0 ? st.limit - 1 - (st.F2 - AIR) : st.F1; pane = clamp((rLow - i) / (rLow - rTop), 0, 1); panes.visible = pane > .02; panes.scale.y = Math.max(.02, pane); }
let shutDoor = 0; function doorStep(dt) { const by = tour.on ? tour.p.z < HZ + HD + 1.3 : Math.abs(head.x) < 1.4 && Math.abs(head.z - HZ - HD) < 1.3, was = shutDoor; shutDoor = clamp(shutDoor + (me.home && !by ? dt : -dt * 1.6) / 1.2, 0, 1); if (ac && was < 1 && shutDoor === 1) { const w = sideOf(0, HZ + HD); thud(w); } for (const g of doors) g.rotation.y = g.userData.s * 1.9 * (1 - smooth(shutDoor)); }

// ---------- the loose end, tied to a post on your side
const post = new THREE.Group(); post.position.set(.62, 0, .75); scene.add(post); cyl(.07, 1.25, '#6b4a2d', 0, .6, 0, post);
const woolRed = stuff({ color: '#c23a2c', roughness: 1, emissive: '#5a120c', emissiveIntensity: .5 });
const knot = new THREE.Group(); knot.position.y = 1.08; post.add(knot);
for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.1, .028, pick(7, 5), pick(18, 10)), woolRed); t.rotation.x = Math.PI / 2 + (i - 1.5) * .1; t.position.y = i * .045; knot.add(t); }
const tail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, .1), V(-.08, .02, .2), V(-.14, -.2, .24), V(-.1, -.45, .26), V(-.18, -.6, .3)]), 20, .027, 6), woolRed); knot.add(tail);
const lineEnd = houseEnd(0, V()), lineStart = V(.62, 1.15, .75);
// two plies turned round each other, like the yarn you will walk with
const line = (() => { const c = new THREE.QuadraticBezierCurve3(lineStart, V(.3, -.9, -GAP * .5), lineEnd); if (TINY) return new THREE.Mesh(new THREE.TubeGeometry(c, 30, .035, 4), woolRed); const n = coarse ? 300 : 620, L = c.getLength(), ply = f => { const k = new THREE.Curve(); k.getPoint = (t, v = V()) => { c.getPoint(t, v); const a = t * L * 13 + f; v.x += Math.cos(a) * .024; v.y += Math.sin(a) * .024; return v; }; return new THREE.TubeGeometry(k, n, .029, coarse ? 4 : 6); }; return new THREE.Mesh(mergeGeometries([ply(0), ply(Math.PI)]), woolRed); })(); scene.add(line);

// ---------- a bird on the post. When you take the thread it flies ahead, sits on the open door, and on the roof once there is one
const bird = { g: toys([['bird', 0, 0]], scene), from: V(), t: 1, T: 1, goal: null, wings: [] }; bird.g.scale.setScalar(.85); bird.g.children[1].castShadow = !TINY; bird.g.rotation.order = 'YZX';
for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(.035, .185, s * .06); const rows = [3, 4, 4, 3, 2, 1], n = rows.reduce((a, b) => a + b), im = new THREE.InstancedMesh(TINY ? wool.geometry : toyGeo, woolMat, n), S = .19; let i = 0; rows.forEach((k, r) => { for (let c = 0; c < k; c++) { im.setMatrixAt(i, m4.makeBasis(V(0, s, 0), V(-1, 0, 0), V(0, 0, s)).scale(sc.setScalar(S)).setPosition(-.03 + r * .115 * S, -.022 - (c + (r > 2 ? (r - 2) * .5 : 0)) * .15 * S, s * .012)); im.setColorAt(i++, new THREE.Color('#3f7186').multiplyScalar(r === 1 ? 1.25 : .95 + hash(i, 3) * .12)); } }); im.userData.toy = 1; small_.push(im); w.add(im); bird.g.add(w); w.userData.s = s; bird.wings.push(w); }
const PERCH = { post: V(.62, 1.215, .75), door: V(1.09, 2.235, HZ + HD + .72), roof: V(-1.25, FLOOR + WH + RISE + .13, HZ) }; bird.g.position.copy(PERCH.post);
function birdStep(dt, now) {
  const b = bird, p = b.g.position, goal = !st.held ? 'post' : me.home ? 'roof' : 'door'; if (goal !== b.goal) { if (ac && b.goal && goal !== 'post') chirp(1 / (1 + p.distanceTo(head) * .15), sideOf(p.x, p.z)); if (goal === 'post' || !b.goal) { b.t = 1; p.copy(PERCH.post); } else { b.from.copy(p); b.t = 0; b.T = Math.max(1.4, p.distanceTo(PERCH[goal]) / 2.7); } b.goal = goal; }
  let want, open = 0; if (b.t < 1) { b.t = Math.min(1, b.t + dt / b.T); const to = PERCH[goal], u = smooth(b.t), h = Math.min(.8, b.T * .2); p.lerpVectors(b.from, to, u); p.x = lerp(b.from.x, to.x, u) - (goal === 'door' ? .95 * Math.sin(Math.PI * u) : 0); p.y += 4 * h * u * (1 - u) + Math.sin(now * 17) * .02; want = Math.atan2(to.z - b.from.z, -(to.x - b.from.x)); open = Math.min(1, b.t * 9, (1 - b.t) * 9); }
  else want = goal === 'post' ? .18 + Math.sin(now * .5) * .16 : Math.atan2(head.z - p.z, p.x - head.x) + Math.sin(now * .4) * .3;
  if (goal === 'roof' && b.t === 1) want = .3; const d = want - b.g.rotation.y; b.g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 5); const look = now % 3.1; b.g.rotation.z = open * .12 + (b.t === 1 && look < .5 ? Math.sin(look * Math.PI * 4) * .07 : 0); // a small nod
  for (const w of b.wings) w.rotation.x = -w.userData.s * open * (1.5 + Math.sin(now * 21) * .75);
  if (stock.length && !--shelfIn) { shelfGeo = shelfGeo || loops(4, 3); things.push(toys([stock.shift()], shelf, shelfGeo)); shelfIn = 8; if (later.length) { const n = small_.length; later.shift()(); if (lite || coarse) for (const m of small_.slice(n)) { m.geometry = shelfGeo; m.castShadow = false; } } if (!stock.length && !coarse && !lite) for (const m of bare) { m.onBeforeCompile = woody; m.needsUpdate = true; } }
  if (TINY) { const near = cam.getWorldPosition(P).distanceTo(p) < 6 && !(me.home && goal === 'roof'); b.g.children[0].visible = near; for (const w of b.wings) w.visible = near; blanket.im.visible = cam.getWorldPosition(P).distanceTo(T.set(0, 1, HZ)) < 5.5; }
  const e = side ? 0 : cam.getWorldPosition(P).distanceTo(T.set(0, 1, HZ)); shelf.visible = !side && (e < 9 || keep.k > 0 || lost.gust || st.F1 > N * .4 && st.F2 < N * .6);
}

// ---------- somebody waiting on a rock
let knitTube;
const cat = { state: 0, g: new THREE.Group(), legs: [], pos: CAT.clone(), t: 0, sit: 0, still: 0 }; {
  const G = '#d58a42', D = '#b3632c', L = '#f1e2c8', small = (() => { const parts = [-1, 1].map(s => { const g = new THREE.SphereGeometry(1, 5, 4); g.scale(.052, .098, .04); g.rotateZ(-s * .5); g.translate(s * .042, 0, 0); return g; }), p = [], n = [], x = []; let o = 0; for (const g of parts) { p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (const i of g.index.array) x.push(i + o); o += g.attributes.position.count; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(x); return g; })();
  // knit a tube round a line of [y, radius across, radius front-back, shift front]; colour from (turn, height)
  const tube = knitTube = (rings, size, colour, p) => {
    const all = [], at = f => { const x = f * (rings.length - 1), i = Math.min(rings.length - 2, x | 0), k = smooth(x - i); return rings[i].map((v, j) => lerp(v, rings[i + 1][j], k)); };
    let len = 0; for (let i = 1; i < rings.length; i++) len += Math.hypot(rings[i][0] - rings[i - 1][0], rings[i][1] - rings[i - 1][1], (rings[i][3] || 0) - (rings[i - 1][3] || 0)); const rows = Math.max(3, Math.round(len / (size * .115)));
    for (let r = 0; r < rows; r++) { const f = (r + .5) / rows, [y, a, b, s = 0] = at(f), [y2, a2, , s2 = 0] = at(Math.min(1, f + .03)), n = Math.max(5, Math.round(3.14 * (a + b) / (size * .15))); for (let k = 0; k < n; k++) { const w = (k + (r % 2) * .5) / n * 6.283, sw = Math.sin(w), cw = Math.cos(w), up = V(sw * (a2 - a), y2 - y, cw * (a2 - a) + s2 - s).normalize(), x = V(cw, 0, -sw), nn = V(0, 0, 0).crossVectors(x, up).normalize(); all.push([V(sw * a, y, s + cw * b), basis(x, V(0, 0, 0).crossVectors(nn, x).normalize(), nn), colour(w, f)]); } }
    const im = new THREE.InstancedMesh(small, woolMat, all.length); all.forEach(([q, h, c], i) => { im.setMatrixAt(i, m4.compose(q, h, sc.setScalar(size))); im.setColorAt(i, new THREE.Color(c).multiplyScalar(.93 + rnd() * .12)); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; small_.push(im); p.add(im);
    const core = new THREE.LatheGeometry(rings.map(q => new THREE.Vector2(q[1] * .93, q[0])), pick(12, 7)); const m = new THREE.Mesh(core, stuff({ color: D, roughness: 1, side: THREE.DoubleSide })); m.scale.z = rings[1][2] / rings[1][1]; if (!rings.some(q => q[3])) p.add(m); return im;
  };
  const ball = (c, x, y, z, a, b, d, p, o = {}) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, pick(18, 8), pick(12, 6)), stuff({ color: c, roughness: .9, ...o })); m.scale.set(a, b, d); m.position.set(x, y, z); m.castShadow = true; p.add(m); return m; };
  const torso = cat.torso = new THREE.Group(); torso.position.set(0, .23, -.15); cat.g.add(torso);
  const lying = new THREE.Group(); lying.rotation.x = Math.PI / 2; lying.position.z = -.09; torso.add(lying); // local y runs from rump to chest, local -z is up
  const back = w => Math.cos(w) < -.1, belly = w => Math.cos(w) > .72;
  tube([[0, .03, .03], [.03, .095, .1], [.11, .118, .125], [.24, .1, .108], [.36, .108, .118], [.44, .09, .095], [.48, .045, .05]], .3, (w, f) => belly(w) ? L : back(w) && (f * 6.5) % 1 < .42 ? D : G, lying);
  ball(L, 0, -.01, .3, .088, .092, .075, torso); ball(G, 0, .01, .02, .098, .1, .09, torso);
  const head = cat.head = new THREE.Group(); head.position.set(0, .135, .4); torso.add(head); const skull = new THREE.Group(); skull.rotation.x = Math.PI / 2; skull.position.z = -.1; head.add(skull);
  tube([[0, .04, .035], [.03, .1, .088], [.09, .13, .11], [.15, .118, .1], [.19, .075, .068], [.21, .03, .028]], .27, (w, f) => f > .74 && Math.cos(w) > -.2 ? L : back(w) && Math.abs(Math.sin(w * 4)) > .75 && f < .75 ? D : G, skull);
  for (const s of [1, -1]) {
    ball(L, s * .032, -.036, .098, .036, .027, .026, head); ball('#d3dc62', s * .056, .024, .097, .031, .032, .018, head, { roughness: .2 }); ball('#14181a', s * .056, .024, .112, .013, .026, .008, head, { roughness: .1 }); ball('#fff', s * .063, .036, .12, .005, .005, .004, head, { emissive: '#fff', emissiveIntensity: .6 });
    const ear = new THREE.Group(); (cat.ears ??= []).push(ear); ear.userData.s = s; ear.position.set(s * .075, .085, -.015); ear.rotation.set(-.1, s * .25, -s * .3); head.add(ear); tube([[0, .05, .026], [.04, .037, .021], [.08, .018, .013], [.105, .006, .006]], .22, () => G, ear); const inn = ball('#d99a8c', 0, .032, .021, .024, .036, .007, ear); inn.rotation.x = -.12;
    for (const h of [-.012, .004]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.0016, .0016, .13, 4), new THREE.MeshBasicMaterial({ color: '#f7efe0' })); w.position.set(s * .11, -.036 + h, .1); w.rotation.set(0, s * .25, 1.57 + s * h * 9); head.add(w); }
    for (const front of [true, false]) { const l = new THREE.Group(); l.position.set(s * .062, front ? -.015 : .215, front ? .3 : -.14); (front ? torso : cat.g).add(l); tube([[-.215, .03, .034], [-.2, .036, .042], [-.17, .03, .032], [-.08, .032, .036], [0, front ? .042 : .06, front ? .05 : .085], [.05, .03, .04]], .22, (w, f) => f < .3 ? L : (f * 5) % 1 < .35 ? D : G, l); l.userData.front = front; cat.legs.push(l); }
  }
  ball('#c9746a', 0, -.012, .122, .014, .01, .008, head); 
  cat.tail = new THREE.Group(); cat.tail.position.set(0, .28, -.23); cat.g.add(cat.tail); const ringed = f => f > .84 ? L : (f * 6) % 1 < .4 ? D : G; tube([[0, .034, .034, 0], [.08, .032, .032, -.075], [.18, .031, .031, -.1]], .22, (w, f) => ringed(f * .4), cat.tail); cat.tip = new THREE.Group(); cat.tip.position.set(0, .18, -.1); cat.tail.add(cat.tip); tube([[0, .031, .031, 0], [.1, .032, .032, .025], [.18, .033, .033, .085], [.22, .012, .012, .12]], .22, (w, f) => ringed(.4 + f * .6), cat.tip);
  for (const l of cat.legs) fuse(l); fuse(head); fuse(torso, [head, ...cat.legs]); fuse(cat.tail);
  { const g = [-1, 1].map(s => new THREE.SphereGeometry(1, pick(14, 7), pick(8, 4)).scale(.035, .035, .0265).translate(s * .056, 0, .097)); cat.lids = new THREE.Mesh(mergeGeometries(g), stuff({ color: D, roughness: 1 })); cat.lids.visible = false; head.add(cat.lids); }
  cat.g.position.copy(CAT); cat.g.scale.setScalar(1.3); cat.g.rotation.y = -.7; scene.add(cat.g);
}
if (Q.has('nocat')) cat.g.visible = false;
const cd = V(0, 0, 0);
const cr = V(0, 0, 0);
function rim(i, v) { // a place on the left half of the bridge, a little ahead of you
  const n = path.length - 1, a = clamp(i, 0, n), k = a | 0, p = path[k], q = path[Math.min(n, k + 1)], f = a - k, low = cam.aspect < 1 && !renderer.xr.isPresenting, o = lost.on ? low ? .4 : .62 : low ? -.45 : -.85, h = lerp(p.h, q.h, f), z = lerp(p.z, q.z, f); v.set(lerp(p.x, q.x, f) + Math.cos(h) * o, deckY(z) + .06, z - Math.sin(h) * o); return h;
}
function leap(to, T, h, then) { cat.hop = { a: cat.g.position.clone(), b: to.clone(), t: 0, T, h }; cat.mode = then; }
function catStep(dt, now) {
  const c = cat, g = c.g, p = g.position, turnTo = (dx, dz, k) => { const a = Math.atan2(dx, dz) - g.rotation.y; g.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * k); }; let speed = 0, pitch = 0, tuck = 0;
  if (c.state === 0 && st.held && g.visible) { const d = Math.hypot(head.x - CAT.x, head.z - CAT.z); if (ac && now > (c.call || 0)) { if (c.call && !lost.on) meow(.5 / (1 + d * .12), sideOf(p.x, p.z)); c.call = now + (c.call ? 22 + Math.random() * 10 : 1.6); } if (d < 2.5) { c.state = 1; c.t = 0; c.mode = 'ready'; if (ac) lost.on ? [72, 76, 79].forEach((m, i) => pluck(hz(m), i * .09, .5)) : meow(1, sideOf(p.x, p.z)); } }
  if (c.state) {
    c.t += dt; const inside = Math.abs(head.x) < HW && Math.abs(head.z - HZ) < HD, ahead = at + 16, done = front() - 3, H = c.hop;
    if (H) { // through the air
      H.t = Math.min(1, H.t + dt / H.T); const u = H.t; if (c.mode === 'rim' && path.length) rim(c.row, H.b); p.lerpVectors(H.a, H.b, u); p.y += 4 * H.h * u * (1 - u); const dx = H.b.x - H.a.x, dz = H.b.z - H.a.z; turnTo(dx, dz, 12); pitch = -Math.atan2(H.b.y - H.a.y + 4 * H.h * (1 - 2 * u), Math.hypot(dx, dz) + .3) * .75; tuck = Math.sin(Math.PI * Math.min(1, u * 1.15)); c.still = 0;
      if (u === 1) { c.hop = null; if (ac) { const w = sideOf(p.x, p.z); pat(.5, w); pat(.34, w, .11); } }
    } else if (c.mode === 'ready') { turnTo(head.x - p.x, head.z - p.z, 6); if (c.t > .85 && done > 3) { c.row = clamp(at + 11, 1, done); rim(c.row, cr); leap(cr, 1.15, .8, 'rim'); if (ac) pat(.4, sideOf(p.x, p.z)); } }
    else if (c.mode === 'shelf') { shelfAt(p); if (!me.home) leap(cr.set(-.6, .13, HZ + .5), .7, .3, 'ground'); }
    else if (lost.on && me.homeT > .9 && Math.abs(p.z - HZ) < HD - .2) leap(shelfAt(cr), .95, .75, 'shelf');
    else if (c.mode === 'rim') {
      if (!path.length || st.F2 > 0 || (landed && ahead > landed - 5)) { const e = path[path.length - 1]; cr.set(e ? e.x * .5 : 0, .02, e ? Math.min(e.z - .5, -GAP - 1.4) : -GAP - 1.6); leap(cr, .6, .35, 'ground'); }
      else { const d = clamp(ahead, 1, Math.max(1, done)) - c.row, v = Math.abs(d) < .6 ? 0 : clamp(d * 3.2, -27, 27); c.row = clamp(c.row + v * dt, 0, path.length - 1); const h = rim(c.row, p), s = v < 0 ? -1 : 1; speed = Math.abs(v) * ROW; if (speed > .15) turnTo(-Math.sin(h) * s, -Math.cos(h) * s, 11); else if (c.still > .5) turnTo(head.x - p.x, head.z - p.z, 3); }
    } else {
      const back = !landed || (st.F2 <= 0 && ahead < landed - 14), door = HZ + HD; let gx, gz; if (back && path.length > 6) { const k = Math.max(1, Math.min(landed ? landed - 12 : done, done)); rim(k, cr); gx = cr.x * .6; gz = cr.z - 1; if (Math.hypot(cr.x - p.x, cr.z - p.z) < 2.2) { c.row = k; leap(cr, .6, .5, 'rim'); } }
      else if (inside && head.z < HZ + 1.3) { gx = -1.25; gz = HZ + .45; } else { gx = -.45; gz = door - .75; } // waits just inside the door, then leads you in
      if ((p.z > door - .1) !== (gz > door - .1) && Math.abs(p.x) > .4) { gx = 0; gz = door + (p.z > door ? .35 : -.3); } else if (p.z > door + .3 && gz < door) { gx = 0; }
      const dx = gx - p.x, dz = gz - p.z, d = Math.hypot(dx, dz); if (!c.hop) { if (d > .12) { speed = Math.min(3.3, .5 + d * 2.2); p.x += dx / d * Math.min(d, speed * dt); p.z += dz / d * Math.min(d, speed * dt); turnTo(dx, dz, 9); } else if (c.still > .5) turnTo(head.x - p.x, head.z - p.z, 2.5); const z = p.z, ty = Math.abs(z - HZ) < HD && Math.abs(p.x) < HW ? .13 : 0; p.y = lerp(p.y, ty, Math.min(1, dt * 9)); }
    }
  }
  const w = Math.min(1, speed); c.still = speed > .1 || c.hop ? 0 : c.still + dt; c.sit = lerp(c.sit, c.still > .5 ? 1 : 0, Math.min(1, dt * (c.hop ? 14 : 5))); const si = c.sit, low = c.mode === 'ready' && c.t > .4 ? Math.min(1, (c.t - .4) * 4) : 0;
  g.rotation.order = 'YXZ'; g.rotation.x = lerp(g.rotation.x, pitch, Math.min(1, dt * 12)); c.torso.rotation.x = -.72 * si * (1 - low * .6); c.torso.position.y = .23 - .1 * si - .05 * low;
  c.legs.forEach((l, i) => { const sw = Math.sin(now * 13 + (i % 3 ? Math.PI : 0)) * .6 * w; if (l.userData.front) { l.rotation.x = sw + .72 * si - 1.15 * tuck; l.scale.y = 1 + .42 * si; } else { l.rotation.x = sw - 1.25 * si + 1.05 * tuck; l.position.y = .215 - .13 * si; l.position.z = -.14 + .03 * si; } }); c.tail.position.y = .28 - .17 * si; c.head.rotation.x = .72 * si * (1 - low * .6); c.tail.rotation.set(Math.sin(now * 1.3) * .1 - .35 * si - .5 * tuck, 0, Math.sin(now * (low ? 9 : 1.9)) * .3);
  if (speed < .1 && !c.hop) { const to = eyeing || head; cd.set(to.x - p.x, 0, to.z - p.z); const a = Math.atan2(cd.x, cd.z) - g.rotation.y; c.head.rotation.y = lerp(c.head.rotation.y, clamp(Math.atan2(Math.sin(a), Math.cos(a)), -1.1, 1.1), Math.min(1, dt * 4)); } else c.head.rotation.y *= .9;
  // small signs of life: a slow blink, one ear, the tip of the tail
  const rest = clamp(c.still - .6, 0, 1), b = now % 4.7, shut = rest * smooth(clamp(b < 1 ? b / .4 : (1.6 - b) / .6, 0, 1)); c.lids.visible = shut > .04; c.lids.scale.y = Math.max(.04, shut); c.lids.position.y = .024 + .034 * (1 - shut);
  c.ears.forEach((e, i) => { const u = (now + i * 3.1) % 6.3, k = u < .5 ? Math.sin(u / .5 * Math.PI * 3) * (1 - u / .5) * rest : 0; e.rotation.z = -e.userData.s * (.3 + .3 * k); e.rotation.y = e.userData.s * (.25 + .35 * k); });
  c.tip.rotation.z = Math.sin(now * 2.3) * .28 + rest * Math.max(0, Math.sin(now * .9)) * Math.sin(now * 6.5) * .3; c.tip.rotation.x = rest * Math.sin(now * 1.1) * .2; c.head.rotation.z = rest * Math.sin(now * .55) * .09; c.torso.scale.x = 1 + rest * Math.sin(now * 2.1) * .012;
}
function pluck(f, at, w = 1) { for (const [m, v] of [[1, .06 * w], [2, .016 * w], [3, .005 * w]]) { const o = ac.createOscillator(), g = ac.createGain(), t = aT() + at; o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0004, t + 1.7 / m); o.connect(g).connect(out); o.start(t); o.stop(t + 1.8); } }
// ---------- the thing from your photo is the one who waits out there: a gust takes it off the shelf, out of the door and over the gap, and leaves you the loose end. The cat stays at home by the stove
const lost = { on: false, gust: 0, near: true, far: 0, s: 1, r: V(), home: null, from: V(), turn: 0, wool: null }, BIG = 1.6, GUST = 5.6, shelfAt = v => shelf.localToWorld(v.set(...MINE));
const gw = { eye: V(0, 0, HZ), p: new THREE.CatmullRomCurve3([V(), V(.2, 1.2, HZ + .1), V(.02, 1.42, HZ + 2.3), V(-.25, 2.1, HZ + 7), V(-.4, 2.3, -3.4), V()]), at: new THREE.CatmullRomCurve3([V(), V(.12, .9, HZ - 1.86), V(.02, 1.05, HZ - 1.4), V(.1, 1.3, HZ), V(.2, 1.2, HZ + 1), V()]), to: V() };
function blow() { // the window closes, the wind is in the room
  const g = keep.thing, k = keep.k; if (keep.open) keepClose(); keep.k = 0; keep.near = 0;
  if (!lost.home) { const awake = cat.lids.visible; cat.lids.visible = false; const c = lost.home = cat.g.clone(); cat.lids.visible = awake; c.position.set(-1.62, .66, HZ - .95); c.rotation.set(0, .75, 0); scene.add(c); c.traverse(m => { if (m.isInstancedMesh) small_.push(m); }); for (const m of cat.g.children) m.visible = false; }
  { const q = {}, u = g.userData, n = u.wools.map(() => 0); for (const c of u.kind) n[c]++; let o = 0; u.wools.forEach((c, i) => { c.getHSL(q, THREE.SRGBColorSpace); if (q.h > .03 && q.h < .13 && q.s > .3 && q.l < .8) o += n[i]; }); lost.home.visible = o < u.kind.length * .35; }
  scene.attach(g); lost.gust = .001; lost.on = false; gw.p.points[0].copy(k > .5 ? P.copy(KNEAR).setZ(KNEAR.z + (cam.aspect < 1 ? .3 : 0)) : V(-.1, 1.5, HZ + 1)); gw.at.points[0].copy(KFIG); knot.visible = line.visible = false; if (still) lost.gust = GUST; if (ac) swish();
}
function gustEye(t) { const u = smooth(clamp((t - .55) / 4.3, 0, 1)), e = gw.p.points[5].copy(rig.position).setY(rig.position.y + 1.62); gw.at.points[5].copy(e).add(T.set(-Math.sin(me.yaw) * 14, Math.sin(me.pitch) * 14, -Math.cos(me.yaw) * 14)); gw.p.getPoint(u, gw.eye); gw.at.getPoint(u, gw.to); }
// the wind itself: it swells, rattles what stands on the shelf, bangs at the door, and the thing goes off on a rising row of notes
const GUSTY = [[.02, () => whoosh(300, .1, 1.5, 1.3)], [.1, () => pat(.7, .1)], [.28, () => pat(.8, .16)], [.46, () => pat(.9, .1)], [.64, () => pat(1, .16)], [.8, () => { whoosh(420, .17, 1.7, 1.1); pluck(hz(55), 0, .8); }], ...[60, 62, 64, 67, 69, 72, 74, 76].map((m, i) => [1.0 + i * .33, () => pluck(hz(m), 0, .85)]), [1.9, () => { play('tap' + (Math.random() * 8 | 0), VOL.tap * 1.6, .3); whoosh(360, .17, 1.8, 1); }], [4.7, () => pluck(hz(67), 0, .6)]];
const whoosh = (f, v, d, rise) => { puff(f, v, d, 0, -.3, rise, .9); puff(f * 1.5, v * .4, d * .8, .15, .35, rise, 1.1); };
function gustHear(was, t) { for (const [at, f] of GUSTY) if (was < at && t >= at) f(); }
function landLost() { lost.gust = 0; lost.on = true; lost.s = BIG; knot.visible = line.visible = tail.visible = true; Object.assign(cat, { mode: '', hop: null, state: 0 }); cat.g.position.copy(CAT); me.used = worldT; dirty = true; if (ac) { pat(1.2, sideOf(CAT.x, CAT.z)); pluck(hz(48), 0, .7); pluck(hz(60), .02, .7); } }
function blueStep(dt, now) {
  const b = blue; if (!b.g) { if (worldT < .4) return; const n = TINY ? 0 : coarse ? 5 : 9; b.g = new THREE.Mesh(mergeGeometries([new THREE.SphereGeometry(.2, TINY ? 8 : 12, TINY ? 6 : 8), ...[...Array(n)].map((_, i) => new THREE.TorusGeometry(.2 - (i % 3) * .012, .037, coarse ? 4 : 6, coarse ? 12 : 26).applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(i * 1.13, i * 2.4, i * .7))))]), stuff({ color: C.teal, roughness: 1 })); b.g.castShadow = !coarse; scene.add(b.g); }
  const g = b.g; if (!b.on) { const u = now % 3.4, j = u < .6 ? Math.sin(u / .6 * Math.PI) : 0; g.visible = true; g.scale.setScalar(1); g.position.set(BALL.x, BALL.y + .2 + j * .22, BALL.z); g.rotation.set(0, Math.floor(now / 3.4) * 1.3 + smooth(clamp(u / .6, 0, 1)) * 1.3, 0);
    if (st.held && st.F2 <= 0 && path.length && Math.hypot(head.x - BALL.x, head.z - BALL.z) < 2.2) { b.on = true; b.t = 0; b.from = -1; if (ac) { pat(1, -.4); [67, 71, 74, 79].forEach((m, i) => pluck(hz(m), i * .1, .7)); } } return; }
  if (!g.visible) return; b.t += dt; const t = Math.min(1, b.t / 1.15), e = path[Math.max(0, Math.min(path.length - 1, front() | 0))] || BALL; g.position.set(lerp(BALL.x, e.x, t), lerp(BALL.y + .2, deckY(e.z) + .15, t) + 3.4 * t * (1 - t), lerp(BALL.z, e.z, t)); g.rotation.x = t * 9; g.scale.setScalar(1 - .75 * t * t); if (t === 1) g.visible = false;
}
// whatever the shape, it is soft: its top lags behind when it moves, swings back when it stops, and it gives when it lands
const soft = { bend: { value: new THREE.Vector3() }, tall: { value: .4 }, x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0, last: V(), v: V() };
const softly = m => { const c = m.clone(), old = m.onBeforeCompile; c.emissive = m.emissive; c.onBeforeCompile = (s, r) => { old.call(c, s, r); s.uniforms.bend = soft.bend; s.uniforms.tall = soft.tall; s.vertexShader = 'uniform vec3 bend;uniform float tall;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 mvPosition = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 mvPosition = instanceMatrix * mvPosition;
#endif
 { float h = clamp(mvPosition.y / tall, 0., 1.2), a = bend.z * (h - .5), c = cos(a), n = sin(a); mvPosition.xz = mat2(c, -n, n, c) * mvPosition.xz + bend.xy * h * h * tall; mvPosition.y -= dot(bend.xy, bend.xy) * h * h * tall * .4; }
 mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;`); }; c.customProgramCacheKey = () => 'soft' + m.type + (m === woolMat); return c; };
function softStep(g, dt, wind, now) { const S = soft, v = T.copy(g.position).sub(S.last).divideScalar(Math.max(dt, .004)); S.last.copy(g.position); if (v.length() > 14 || still) { S.v.set(0, 0, 0); return; }
  const y = g.rotation.y, c = Math.cos(y), n = Math.sin(y), ax = clamp((v.x - S.v.x) * 5, -40, 40), az = clamp((v.z - S.v.z) * 5, -40, 40), ay = clamp((v.y - S.v.y) * 5, -45, 45); S.v.copy(v);
  S.vx += (-(c * ax - n * az) * .9 - S.x * 150 - S.vx * 8) * dt; S.vz += (-(n * ax + c * az) * .9 - S.z * 150 - S.vz * 8) * dt; S.vy += (-ay * .8 - S.y * 190 - S.vy * 9) * dt; S.x = clamp(S.x + S.vx * dt, -.5, .5); S.z = clamp(S.z + S.vz * dt, -.5, .5); S.y = clamp(S.y + S.vy * dt, -.3, .3);
  S.tall.value = Math.max(.12, g.userData.high || .4); S.bend.value.set(S.x + wind * (.2 * Math.sin(now * 8.3) + .1 * Math.sin(now * 13.7)), S.z + wind * .16 * Math.sin(now * 6.1 + 1), wind * .5 * Math.sin(now * 5.2)); const q = 1 + S.y; g.scale.multiply(sc.set(1 / Math.sqrt(q), q, 1 / Math.sqrt(q))); }
function lostStep(dt, now) { blueStep(dt, now); const g = keep.thing; if (g && (lost.on || lost.gust)) { lostMove(dt, now); if (keep.thing === g) softStep(g, dt, lost.gust ? smooth(clamp(lost.gust / .7, 0, 1)) * (1 - smooth(clamp((lost.gust - 4) / 1.2, 0, 1))) : 0, now); } else lostMove(dt, now); }
function lostMove(dt, now) {
  const g = keep.thing; if (!g) return; const L = lost, u = g.userData;
  if (!L.on && !L.gust) { if (worldT - u.born > KNITS_IN + 1.3 && !keep.busy && !then && (!keep.open || KB.dataset.s === 'done')) blow(); return; }
  if (L.gust) { const was = L.gust, t = L.gust = Math.min(GUST, L.gust + dt), a = clamp((t - .75) / 3.35, 0, 1), b = clamp((t - 4.1) / 1.35, 0, 1), go = smooth(clamp((t - .75) / .9, 0, 1)); gustEye(t); if (ac) gustHear(was, t);
    if (!b) { const w = Math.min(1, t / .5), air = Math.sin(Math.PI * a); P.copy(gw.to).sub(gw.eye).normalize().multiplyScalar(lerp(1.15, 2.5, a)).add(gw.eye); P.x += (Math.sin(t * 2.6) * .5 + Math.sin(t * 6.7) * .09) * go; P.y += -.12 + (Math.sin(t * 3.6) * .24 + Math.sin(t * 8.1) * .05) * go; shelfAt(g.position).lerp(P, go); g.position.y += (1 - go) * Math.abs(Math.sin(t * 19)) * .025 * w;
      g.rotation.set((Math.sin(t * 3.7) * .3 - 6.283 * smooth(clamp((a - .1) / .3, 0, 1))) * go, -.12 + (Math.sin(t * 2.3) * .9 + Math.sin(t * 7.3) * .15) * go, lerp(Math.sin(t * 19) * .13 * w, Math.sin(t * 5) * .4 + Math.sin(t * 9.7) * .13 - 6.283 * smooth(clamp((a - .52) / .36, 0, 1)), go)); L.from.copy(g.position); L.turn = g.rotation.z + 6.283 * (a > .7 ? 1 : 0); }
    else { g.position.lerpVectors(L.from, CAT, b); g.position.y += 4 * .8 * b * (1 - b); g.rotation.set(0, lerp(0, -.6, b), lerp(L.turn, -6.283, smooth(b))); if (was < 4.1 && ac) { pluck(hz(60), 0, .6); pat(.6, 0); } }
    L.s = lerp(1, BIG, smooth(clamp((t - 1.2) / 2.5, 0, 1))); g.scale.setScalar(L.s); u.foot.visible = !go; knot.visible = line.visible = tail.visible = b > 0;
    if (!b && g.position.z > HZ + HD + .7) { h0.copy(lineEnd).add(T.set(0, .3, 1.2)); h1.copy(g.position).add(T.set(0, -.5, -1.6)); drawStrand(AIR, lineEnd, V().copy(g.position).setY(g.position.y + .2 * L.s), N, now); } else strand.visible = false;
    if (t >= GUST) landLost(); return; }
  // no legs, any shape: it goes in small hops, tips from side to side, and looks round for you
  const H = cat.hop, p = cat.g.position, moved = Math.min(.4, Math.hypot(p.x - L.r.x, p.z - L.r.z)); L.r.copy(p); L.far += H ? 0 : moved / .5; const going = L.go = lerp(L.go || 0, !H && moved / Math.max(dt, .001) > .25 ? 1 : 0, Math.min(1, dt * 9)); if (!H && moved < .001 && going < .1) L.far = Math.round(L.far);
  const bob = Math.abs(Math.sin(Math.PI * L.far)), beat = now % 2.6, call = cat.state || beat > .5 ? 0 : Math.sin(beat / .5 * Math.PI), up = Math.max(bob * going, call * .8), sq = 1 - .13 * Math.max(0, 1 - up * 3) * Math.max(going, call > 0 ? 1 : 0) - (cat.mode === 'ready' && !H ? .24 * smooth(clamp((cat.t - .35) / .35, 0, 1)) * (1 - smooth(clamp((cat.t - .8) / .06, 0, 1))) : 0), shelfy = cat.mode === 'shelf';
  L.s = shelfy ? H ? lerp(BIG, 1, H.t) : 1 : lerp(L.s, BIG, Math.min(1, dt * 6)); g.position.copy(p); g.position.y += up * .17; g.scale.set(L.s * (2 - sq), L.s * sq, L.s * (2 - sq));
  const to = Math.atan2(head.x - p.x, head.z - p.z), want = shelfy ? -.12 : head.z > p.z - .8 ? clamp(to, -.65, .65) : to, d = want - g.rotation.y; g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 5); g.rotation.x = 0; g.rotation.z = H ? H.T > .9 ? -6.283 * smooth(H.t) : 0 : (Math.floor(L.far) % 2 ? 1 : -1) * bob * .16 * going + (shelfy ? 0 : .045 * Math.sin(now * 2.1) * (1 - going));
  if (ac && !H && Math.floor(L.far) !== L.beat) { L.beat = Math.floor(L.far); if (going > .3) pat(.3, sideOf(p.x, p.z)); } u.foot.visible = up < .5 && !H; if (ac && head.distanceTo(p) < 11 && call > 0 && !L.call && (now / 2.6 | 0) % 2) { const v = u.voice ??= [60, 62, 64, 67, 69][u.im.count % 5], e = sideOf(p.x, p.z); pat(.6, e); pluck(hz(v), 0, .6); pluck(hz(v + 7), .16, .6); } L.call = call > 0; L.near = cam.getWorldPosition(P).distanceTo(p) < 7;
}
const swish = () => { for (const v of [.9, 1]) chirp(v, 0); };
// everything alive or wooden is a real recording (sources: ASSETS.md); needles, wool, snow, fire, cat and wings
// they go past the compressor, nearly dry, with a little of the place around them: a small room, or the open air
function play(name, v, pan = 0, wait = 0, rate = 1, far = .35) { if (!kit) return; const [a, d] = CUTS[name], s = ac.createBufferSource(), g = ac.createGain(), p = panner(pan), w = ac.createGain(), end = p || g; s.buffer = kit; s.playbackRate.value = rate; g.gain.value = v; w.gain.value = far; s.connect(g); if (p) g.connect(p); end.connect(rec); end.connect(w).connect(me.inn > .5 ? room : open); s.start(aT() + wait, a, d); }
const heard = {}, TAKES = {}, pickOne = k => { const n = TAKES[k] ??= Object.keys(CUTS).filter(c => c.replace(/\d+$/, '') === k).length, t = aT(); let l = []; for (let i = 0; i < n; i++) if (!(t - heard[k + i] < 10)) l.push(k + i); if (!l.length) return null; const c = l[Math.random() * l.length | 0]; heard[c] = t; return c; }; // never the same one twice within ten seconds: then rather none
const near5 = () => .96 + Math.random() * .08; // hardly any change of pitch: real things sound false otherwise
const step2 = (d = .7) => { const t = aT(); for (const g of mixer.beds) { g.cancelScheduledValues(t); g.setTargetAtTime(.5, t, .06); g.setTargetAtTime(1, t + d, .35); } }; // everything else steps back while a voice is heard
let voice = -99; const speak = (k, v, pan, far) => { if (aT() - voice < 14) return; const c = pickOne(k); if (!c) return; voice = aT(); step2(CUTS[c][1]); play(c, v, pan, 0, near5(), far); }; // a voice is rare
const meow = (v = 1, pan = 0) => speak('mew', VOL.mew * v, pan, .9), chirp = (v = 1, pan = 0) => { const c = pickOne('flap'); if (c) play(c, VOL.flap * v, pan, 0, near5(), .7); };
const tick = (v, pan, wait = 0) => { const c = pickOne('tap'); if (c) play(c, VOL.tap * v, pan, wait, near5(), 1.1); };
// the music box: your walk turns the handle. Every seven rows, the next note; the last cadence waits for the finished house
const TUNE = [64, 67, 72, 71, 67, 64, 65, 69, 74, 72, 67, 64, 69, 72, 76, 74, 71, 67, 65, 69, 72, 71, 67, 62], hz = m => 440 * 2 ** ((m - 69) / 12);
// the same walk, three moods: at home it is the tune above; while the house comes undone it is lower, in minor, with a long tone under it; coming home the tune is back, an octave wider
const AWAY = [69, 64, 60, 64, 69, 71, 72, 69, 64, 65, 62, 57, 65, 69, 74, 72, 69, 65, 64, 68, 71, 69, 64, 60], KEYS = { away: [[45, 52, 60], [41, 48, 57], [38, 45, 53], [40, 47, 56]], home: [[48, 55, 64], [43, 55, 62], [41, 57, 65], [48, 55, 67]] };
const mood = () => !st.held ? '' : st.F2 > 0 || me.homeT > 0 ? 'home' : 'away';
function hum(notes, v, long) { for (const [i, m] of notes.entries()) for (const d of [-1, 1]) { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), t = aT(); o.type = 'triangle'; o.frequency.value = hz(m); o.detune.value = d * 5; f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * (i ? .8 : 1), t + .9); g.gain.setTargetAtTime(0, t + long - .6, .5); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + long + 2); } }
function note(k, v = .55, how = mood()) {
  if (mixer?.lull) { const t = aT(), g = mixer.lull; g.cancelScheduledValues(t); g.setTargetAtTime(.45, t, .25); g.setTargetAtTime(1, t + 2.4, 1.3); } const i = (k % 24 + 24) % 24;
  if (how) { const t = aT(), was = note.how !== how; if (was || t - note.last > 3.4 || t < note.last) { const c = KEYS[how]; note.step = was ? 0 : note.step + 1; note.how = how; note.last = t; hum(c[note.step % c.length], how === 'home' ? .0085 : .0075, 3.6); } }
  if (how === 'away') { pluck(hz(AWAY[i]), 0, v * .9); return; } pluck(hz(TUNE[i]), 0, v); if (how === 'home') pluck(hz(TUNE[i] + 12), .012, v * .4); if (k % 3 === 0) pluck(hz([48, 43, 53, 48, 53, 43, 53, 43][(k / 3 | 0) % 8]), 0, v * .55);
}
note.how = ''; note.last = -9; note.step = 0;

// the walker, seen only by the side camera (?cam=side), for the film and the cover
const STEP = 4.1; const side = Q.get('cam') === 'side', film = Q.get('cam') === 'film', walker = new THREE.Group(), feet = [], hands = []; function dress() { if (feet.length) return;
  const hips = new THREE.Group(), trunk = new THREE.Group(); hips.position.y = .82; trunk.position.y = -.82; walker.add(hips); hips.add(trunk); walker.hips = hips; const Y = '#dba33a', B = '#27475a', R = '#a83329', O = '#e6d6b8', K = '#d8a27f', part = (x, y, z, p) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; }, S = .36;
  knitTube([[.74, .1, .09], [.78, .19, .15], [.9, .2, .155], [1.08, .19, .145], [1.24, .185, .135], [1.33, .13, .1], [1.38, .07, .07]], S, (w, f) => f < .12 ? B : f > .55 && f < .68 ? R : f > .74 && f < .8 ? O : Y, trunk);
  knitTube([[1.36, .105, .1], [1.4, .125, .12], [1.45, .1, .095]], S, (w, f) => (w * 2 | 0) % 2 ? R : O, trunk); { const a = part(.09, 1.37, .118, trunk), b = part(0, -.25, .004, a); knitTube([[-.25, .046, .024], [.02, .045, .026]], .3, (w, f) => (f * 4 | 0) % 2 ? R : O, a); knitTube([[-.3, .02, .014], [-.27, .05, .022], [0, .046, .024]], .3, (w, f) => f < .16 ? O : (f * 5 | 0) % 2 ? O : R, b); walker.tail = [a, b]; }
  const noddle = part(0, 0, 0, trunk); walker.noddle = noddle; knitTube([[1.42, .05, .05], [1.46, .1, .1], [1.54, .13, .125], [1.62, .125, .12], [1.7, .07, .07]], S * .62, () => K, noddle);
  knitTube([[1.58, .143, .138], [1.63, .145, .14], [1.7, .125, .12], [1.76, .075, .075], [1.79, .02, .02]], S, (w, f) => f < .3 ? O : (f * 9 | 0) % 3 ? '#2f7f86' : O, noddle); const pom = walker.pom = part(0, 1.775, 0, noddle); knitTube([[-.005, .02, .02], [.03, .062, .062], [.075, .062, .062], [.115, .018, .018]], S * .8, () => R, pom);
  const dot = (x, y, z, r, c, f = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), stuff({ color: c, roughness: .5 })); m.position.set(x, y, z); m.scale.z = f; noddle.add(m); }; dot(0, 1.525, -.137, .019, '#c98262'); for (const s of [1, -1]) dot(s * .072, 1.51, -.108, .024, '#d9795f', .4); { const m = new THREE.Mesh(new THREE.TorusGeometry(.034, .0055, 6, 14, 2.2), stuff({ color: '#7a2f28' })); m.position.set(0, 1.505, -.131); m.rotation.z = 3.1416 + .47; noddle.add(m); }
  for (const s of [1, -1]) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(.0185, 10, 8), stuff({ color: '#14181a', roughness: .2 })); e.position.set(s * .05, 1.555, -.124); noddle.add(e);
    const leg = part(s * .095, .82, 0, walker); const shin = leg.shin = part(0, -.38, 0, leg); knitTube([[-.4, .076, .078], [-.3, .08, .082], [0, .095, .1]], S, (w, f) => B, leg); knitTube([[-.34, .062, .062], [-.2, .069, .071], [.03, .077, .079]], S, (w, f) => B, shin); knitTube([[-.42, .05, .06, -.02], [-.39, .078, .1, -.04], [-.32, .076, .085, -.02], [-.22, .078, .08, 0]], S * .9, (w, f) => f > .8 ? O : '#7a4a2c', shin); feet.push(leg);
    const arm = part(s * .2, 1.27, 0, trunk); arm.rotation.z = s * .22; knitTube([[-.3, .055, .055], [-.15, .06, .06], [0, .068, .068], [.05, .04, .04]], S * .9, (w, f) => Y, arm); const fore = part(0, -.29, 0, arm); fore.rotation.x = s > 0 ? 1.1 : .35; knitTube([[-.28, .045, .045], [-.2, .05, .05], [0, .055, .055]], S * .9, (w, f) => f < .3 ? B : Y, fore); knitTube([[-.4, .02, .02], [-.37, .052, .045], [-.3, .055, .05], [-.27, .03, .03]], S * .8, () => R, fore); hands.push(arm); arm.fore = fore;
  }
  walker.scale.setScalar(1.12); scene.add(walker);
}
if (side || film) dress();
// the mug in its jacket, a collar for the lamp, and a mat under both
if (!TINY) later.push(() => { const t = new THREE.Group(); t.position.set(1.5, .13, .75); home.add(t); const on = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); t.add(g); return g; };
  knitTube([[.757, .051, .051], [.79, .054, .054], [.832, .056, .056]], .115, (w, f) => f < .2 || f > .8 ? '#e6d6b8' : (w * 8 + f * 2 | 0) % 2 ? '#a83329' : '#e6d6b8', on(-.24, .1)); knitTube([[.772, .102, .102], [.79, .078, .078], [.802, .058, .058]], .12, (w, f) => f < .4 ? '#27475a' : '#dba33a', on(.16, -.08));
  const ring = [], q = new THREE.Quaternion(), e = new THREE.Euler(); for (let r = 0; r < 8; r++) { const n = Math.round(6.283 * (r + .6) * .036 / .045); for (let k = 0; k < n; k++) ring.push([r, k / n * 6.283]); } knit(ring.length, 1, (k, _, m) => { const [r, a] = ring[k], R = (r + .6) * .036; q.setFromEuler(e.set(-Math.PI / 2, a, 0, 'YXZ')); m.compose(V(-Math.sin(a) * R - .02, .75, -Math.cos(a) * R + .02), q, sc.set(.28, .3, .16)); }, k => [C.red, C.oat, C.oat, C.teal, C.oat, C.oat, C.red, C.oat][ring[k][0]], t); });
// the trees you walk past: real stitches instead of a drawn pattern, each kind in its own
if (!TINY && !coarse) { const list = firs.filter(T => T.close).slice(0, 16), all = [], up = V(0, 0, 0), nn = V(0, 0, 0), ax = V(0, 0, 0), b = new THREE.Matrix4(), snow = new THREE.Color('#eef3f8'), pale = new THREE.Color('#cfd9c6'), rust = new THREE.Color('#ecd9a8'), bob = new THREE.Color('#e3d3b4');
  const loop1 = (T, x, y, z, S, c) => { const f = (y - T.y0) / T.h, d = leaning(T, f); all.push([b.clone().makeBasis(ax, up, nn).scale(sc.setScalar(S * 5.4)).setPosition(x + Math.cos(T.turn) * d, y, z + Math.sin(T.turn) * d), c]); };
  for (const T of list) { const [x, z, h] = T, K = T.K, S = Math.min(.5, h * .088), one = new THREE.Color(K.c[0]), two = new THREE.Color(K.c[1]), kind = KINDS.indexOf(K); T.y0 = ground(x, z);
    K.t.forEach(([yy, r, l], k) => { const R = h * r * 1.02, H = h * l, y0 = T.y0 + h * yy, prof = f => K.egg ? [Math.sin(f * 3.1416) * (1 + .06 * Math.cos(f * 3.1416)), .5 - .5 * Math.cos(f * 3.1416)] : [1 - f, f], L = K.egg ? (R + H / 2) * 1.55 : Math.hypot(R, H), rows = Math.round(L / (S * .62));
      for (let i = 0; i <= rows + (k > 2); i++) { const f = Math.min(K.egg ? .985 : 9, (i + .3) / rows), [p0, y1] = prof(f), [p2, y2] = prof(f + .02), rr = Math.max(.012 * h, R * p0), n = Math.max(4, Math.round(6.283 * rr / (S * .82))); for (let j = 0; j < n; j++) { const w = (j + (i % 2) * .5) / n * 6.283 + k, sw = Math.sin(w), cw = Math.cos(w); up.set(sw * (p2 - p0) * R, (y2 - y1) * H, cw * (p2 - p0) * R).normalize(); ax.set(cw, 0, -sw); nn.crossVectors(ax, up);
        const lies = f > K.f + .09 * Math.sin(w * 5) + .16 * Math.cos(w - 2.2), wool = kind === 1 ? i % 4 === 1 ? pale : (i >> 1) % 2 ? one : two : kind === 2 ? (j + i * 2) % 7 ? one : two : kind === 3 ? (j + i) % 3 ? one : two : kind === 4 ? (d => d < 1 ? rust : d < 2.2 ? two : one)(Math.abs(j % 8 - 4) + Math.abs(i % 8 - 4) - 1) : (i + j) % 5 ? one : two; loop1(T, x + sw * rr, y0 + y1 * H, z + cw * rr, S, lies ? snow : wool); } } });
    if (kind === 1) for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const a = (i + .5) / 4 * 3.14, w = j / 6 * 6.283 + i, sw = Math.sin(w), cw = Math.cos(w), q = .035 * h; up.set(sw * Math.cos(a), Math.sin(a), cw * Math.cos(a)).normalize(); ax.set(cw, 0, -sw); nn.crossVectors(ax, up); loop1(T, x + sw * Math.sin(a) * q, T.y0 + h * 1.02 - Math.cos(a) * q, z + cw * Math.sin(a) * q, S * .8, bob); } }
  const cold = stuff({ roughness: 1 }), old = cold.onBeforeCompile; cold.onBeforeCompile = (s, r) => { old.call(cold, s, r); s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('( NUM_POINT_LIGHTS > 0 )', '( 0 > 1 )')); }; cold.customProgramCacheKey = () => 'fir without the lamp'; // the lamp in the house does not shine through its wall on to the trees
  const im = new THREE.InstancedMesh(loops(4, 2), cold, all.length); all.forEach(([m, c], i) => { im.setMatrixAt(i, m); im.setColorAt(i, up2.copy(c).multiplyScalar(.9 + hash(i, 3) * .16)); }); im.computeBoundingSphere(); scene.add(im); near3 = im; }
// two needles working at the front of the bridge
const needles = [1, -1].map(s => { const g = new THREE.Group(); const m = cyl(.035, 1.9, '#c99a5b', 0, .55, 0, g); const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), stuff({ color: '#27475a' })); b.position.y = 1.5; g.add(b); g.userData.s = s; g.visible = false; scene.add(g); return g; });

// smoke says somebody lives there
const PUFFS = pick(54, 30), smoke = new THREE.InstancedMesh(TINY ? loops(3, 2) : loops(5, 4), stuff({ color: '#dccfcb', roughness: 1, emissive: '#8f7470', emissiveIntensity: .35 }), PUFFS); smoke.frustumCulled = false; scene.add(smoke); // in a world of wool it is wool too, a chain of loose stitches that curls away and ends
fuse(pipe); if (coarse) for (const g of [pipe, cap]) g.traverse(m => { m.castShadow = false; }); scene.add(pipe); const TOP = V(1.35, 5.55, HZ - 1.52);
function pipeStep() { const i = st.F2 > 0 ? st.limit - 1 - (st.F2 - AIR) : st.F1, y = clamp(HY[clamp(i, 0, N - 1) | 0] + 1.75, 2.55, 5.48); cap.position.y = lerp(cap.position.y, y, .12); TOP.y = cap.position.y + .07; pipe.scale.y = (cap.position.y + .02 - 1.03) / 4.4; }
function smokeStep(now) { const at = (a, v) => { const w = a * a * .62; return v.set(TOP.x + a * a * 2.9 + Math.sin(a * 11 - now * .7) * w, TOP.y - .1 + a * 3.1 + Math.sin(a * 9 - now * .55) * .22 * a, TOP.z + Math.cos(a * 11 - now * .7) * w * .8); }; for (let i = 0; i < PUFFS; i++) { const a = (i + now * .9 % 1) / PUFFS; at(a, P); at(Math.min(1, a + .01), T).sub(P).normalize(); q1.setFromUnitVectors(UP, T); smoke.setMatrixAt(i, m4.compose(P, q1, sc.setScalar(lerp(.62, 1.25, a) * smooth(clamp(Math.min(a * 14, (1 - a) * 3.2), 0, 1)) * pick(1, 1.5) + .001))); } smoke.instanceMatrix.needsUpdate = true; }
// falling snow
const flakes = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#fff', size: .075, transparent: true, opacity: .8, depthWrite: false, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#fffc'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })() })); { const a = []; for (let i = 0; i < pick(700, 200); i++) { let x = (rnd() - .5) * 36; const y = rnd() * 13 - 3, z = 8 - rnd() * 42; if (Math.abs(x) < HW + .6 && Math.abs(z - HZ) < HD + .6) x += x < 0 ? -6 : 6; a.push(x, y, z); } // none over the house, so none in the room
  flakes.geometry.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); flakes.frustumCulled = false; scene.add(flakes); }
// the lamp: a small flame inside the glass, and its glow
const wick = new THREE.Mesh(new THREE.SphereGeometry(.026, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff0b8', fog: false })); wick.scale.y = 1.9; wick.position.set(1.66, 1.16, .67); home.add(wick);
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: flakes.material.map, color: '#ff8b34', opacity: .3, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); halo.scale.setScalar(.95); halo.position.set(1.66, 1.17, .67); if (!TINY) home.add(halo);
// steam from the kettle
const steam = [0, 1].map(k => { const n = 7, s = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#fff4e6', size: k ? .2 : .11, transparent: true, opacity: k ? .13 : .26, depthWrite: false, map: flakes.material.map })); s.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); s.frustumCulled = false; scene.add(s); return s; });
function steamStep(now) { flame.value = now; steam.forEach((s, k) => { const q = s.geometry.attributes.position; for (let i = 0; i < 7; i++) { const a = (now * .42 + i / 7) % 1, h = (k + a) * .3; q.setXYZ(i, .885 - h * .16 + Math.sin(now * 1.3 + h * 9) * .05 * h * 2, 1.27 + h, HZ - 1.32 + Math.sin(now * .9 + h * 7) * .03); } q.needsUpdate = true; }); }


let shadeStep = () => {}; if (TINY) { const g = new THREE.BufferGeometry(), a = new THREE.Float32BufferAttribute(new Float32Array(18), 3); g.setAttribute('position', a); g.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5]); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#5f7ea8', transparent: true, opacity: .5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.frustumCulled = false; scene.add(m); let was = -1;
  shadeStep = () => { const h = Math.max(0, st.F2 > 0 ? st.F2 / (st.limit + AIR) : 1 - Math.max(0, st.F1 - AIR) / N) * 3.6, X = h * 1.5, Z = -h * 1.15, w = HW + .1, d = HD + .1; if (Math.abs(h - was) < .01) return; was = h; [[-w, d], [w, d], [w + X, d + Z], [w + X, -d + Z], [-w + X, -d + Z], [-w, -d]].forEach(([x, z], i) => a.setXYZ(i, x, .035, HZ + z)); a.needsUpdate = true; m.visible = h > .1; }; }
// ---------- sound, made on the spot
let ac, out, filmT = null; const aT = () => filmT ?? ac.currentTime;
function audio() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } if (Q.has('mute')) return; try { wire(new AudioContext()); } catch { ac = null; } }
const panner = p => { if (!ac.createStereoPanner) return null; const n = ac.createStereoPanner(); n.pan.value = p; return n; };
// Four loops, computed before they are needed, one at a time, so a slow headset never stops for them.
const HZ0 = 24000, TAU = 6.2832, rand = Math.random, pole = hz => Math.exp(-TAU * hz / HZ0), noise1 = () => rand() * 2 - 1, baked = {};
// the end is blended into the start, and each loop is set to a known loudness (in dB)
const bake = (sec, dB, fill) => { const L = Math.round(HZ0 * sec), X = Math.round(HZ0 * .5), n = new Float32Array(L + X), d = new Float32Array(L); fill(n); let e = 0; for (let i = 0; i < L; i++) { d[i] = i < X ? n[i] * Math.sin(i / X * 1.5708) + n[L + i] * Math.cos(i / X * 1.5708) : n[i]; e += d[i] * d[i]; } const k = 10 ** (dB / 20) / 1.9 / Math.sqrt(e / L); for (let i = 0; i < L; i++) d[i] *= k; return d; };
const recipes = {
  // dark, slow air
  wind: () => bake(7, -40, n => { const A = pole(120), B = pole(380), C = pole(190); let a = 0, b = 0, c = 0; for (let i = 0; i < n.length; i++) { a = a * A + noise1() * (1 - A); b = b * B + a * (1 - B); c = c * C + b * (1 - C); n[i] = b - c; } }),
  // the kettle simmers: small bubbles in uneven runs
  kettle: () => bake(11, -43, n => { let t = .05, run = 0; while (t < n.length / HZ0 - .2) { if (run-- < 0) { run = 3 + rand() * 9; t += .2 + rand() * .5; } t += .035 + rand() ** 2 * .16; const f0 = 230 + rand() * 260, d = .014 + rand() * .02, o = t * HZ0 | 0, v = .3 + rand() * .7; let ph = 0; for (let i = 0; i < d * 6 * HZ0 && o + i < n.length; i++) { const x = i / HZ0; ph += f0 * (1 + x * 1.5) / HZ0; n[o + i] += Math.sin(ph * TAU) * Math.exp(-x / d) * Math.min(1, i / 110) * v * .22; } } }),
};
const loopOf = k => baked[k] ??= recipes[k]();
function warmUp(keys = Object.keys(recipes)) { const k = keys.shift(); if (k) setTimeout(() => { loopOf(k); warmUp(keys); }, 160); }
function wire(ctx) {
  ac = ctx; out = ac.createGain(); out.gain.value = 1.9; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 12; lim.knee.value = 6; lim.attack.value = .003; lim.release.value = .16; out.connect(lim).connect(ac.destination);
  rec = ac.createGain(); rec.gain.value = 1.9; rec.connect(ac.destination); const place = (sec, hz, v) => { const n = Math.round(ac.sampleRate * sec), b = ac.createBuffer(2, n, ac.sampleRate), c = ac.createConvolver(), a = Math.exp(-TAU * hz / ac.sampleRate); let e = 0; for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { l = l * a + noise1() * (1 - a); d[i] = l * Math.min(1, i / ac.sampleRate / .008) * Math.exp(-5.5 * i / n); e += d[i] * d[i]; } } const s = v / Math.sqrt(e / 2); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] *= s; } c.normalize = false; c.buffer = b; c.connect(rec); return c; };
  room = place(.32, 2600, .8); open = place(.9, 1500, .7); const bed = ac.createGain(), bed2 = ac.createGain(); bed.connect(out); bed2.connect(rec); // what is computed, what is recorded
  const buffer = k => { const d = loopOf(k), b = ac.createBuffer(1, d.length, HZ0); b.getChannelData(0).set(d); return b; };
  const loop = k => { const s = ac.createBufferSource(), g = ac.createGain(), p = panner(0); s.buffer = buffer(k); s.loop = true; g.gain.value = 0; s.connect(g); (p ? g.connect(p) : g).connect(bed); s.start(); mixer[k] = g.gain; mixer[k + 'Pan'] = p?.pan; };
  mixer = { now: {}, beds: [bed.gain, bed2.gain] }; loop('kettle'); for (const k of ['fire', 'purr', 'yarn']) { const g = ac.createGain(), p = panner(0); g.gain.value = 0; (p ? g.connect(p) : g).connect(bed2); mixer[k] = g.gain; mixer[k + 'Pan'] = p?.pan; tracks[k] = g; }
  ready = recordings().then(b => { kit = b; for (const k in tracks) { const s = ac.createBufferSource(), v = ac.createGain(), [a, d] = CUTS[k]; s.buffer = kit; s.loop = true; s.loopStart = a; s.loopEnd = a + d; v.gain.value = LOUD[k]; s.connect(v).connect(tracks[k]); s.start(0, a); } }, () => {}); // without the recordings the game simply stays quieter
  // wind: three slow waves that never line up make the gusts
  const s = ac.createBufferSource(), gust = ac.createGain(), tone = ac.createBiquadFilter(), walls = ac.createBiquadFilter(), wind = ac.createGain(), lull = ac.createGain(); s.buffer = buffer('wind'); s.loop = true; tone.type = walls.type = 'lowpass'; tone.frequency.value = 640; tone.Q.value = .4; walls.frequency.value = 5000; walls.Q.value = .3; gust.gain.value = .72; wind.gain.value = 1; const low = ac.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 340; low.Q.value = .6; s.connect(low).connect(tone).connect(gust).connect(walls).connect(wind).connect(lull).connect(bed); s.start(); mixer.lull = lull.gain;
  for (const [hz, loud, bright] of [[.061, .3, 130], [.137, .17, 70], [.023, .16, 60]]) { const o = ac.createOscillator(), a = ac.createGain(), q = ac.createGain(); o.frequency.value = hz; a.gain.value = loud; q.gain.value = bright; o.connect(a).connect(gust.gain); o.connect(q).connect(tone.frequency); o.start(); }
  mixer.wind = wind.gain; mixer.walls = walls.frequency;
  hiss = ac.createBuffer(1, HZ0, HZ0); { const h = hiss.getChannelData(0); for (let i = 0; i < HZ0; i++) h[i] = noise1(); }
}
let mixer = null, hiss = null, kit = null, ready = null, rec = null, room = null, open = null; const VOL = { snow: .052, wool: .1, puff: .034, tap: .05, mew: .1, flap: .07 }, tracks = {}, LOUD = { fire: .15, purr: .15, yarn: .09 }, CUTS = {"fire":[0.14,8.5],"purr":[8.86,4.0],"yarn":[13.08,11.5],"snow0":[24.72,0.52],"snow1":[25.3,0.52],"snow2":[25.88,0.52],"snow3":[26.46,0.52],"snow4":[27.04,0.52],"snow5":[27.62,0.52],"snow6":[28.2,0.52],"snow7":[28.78,0.52],"snow8":[29.36,0.52],"snow9":[29.94,0.52],"snow10":[30.52,0.52],"wool0":[31.1,0.44],"wool1":[31.6,0.44],"wool2":[32.1,0.44],"wool3":[32.6,0.44],"wool4":[33.1,0.44],"wool5":[33.6,0.44],"wool6":[34.1,0.44],"wool7":[34.6,0.44],"tap0":[35.1,0.172],"tap1":[35.332,0.172],"tap2":[35.564,0.172],"tap3":[35.796,0.172],"tap4":[36.028,0.172],"tap5":[36.26,0.172],"tap6":[36.492,0.172],"tap7":[36.724,0.172],"tap8":[36.956,0.172],"tap9":[37.188,0.172],"mew0":[37.42,0.6128],"mew1":[38.0928,0.6071],"mew2":[38.7599,0.5759],"flap0":[39.3957,0.75],"flap1":[40.2058,0.75],"flap2":[41.0157,0.75]};
const recordings = async () => { const b = window.__recordings ?? await (await fetch(new URL('sound.mp3', document.baseURI))).arrayBuffer(); return new Promise((ok, no) => ac.decodeAudioData(typeof b === 'string' ? raw64(b, Uint8Array).buffer : b.slice(0), ok, no)); };
// how far to the left or right of you a sound is
const sideOf = (x, z) => { const yaw = renderer.xr.isPresenting ? headYaw() : me.yaw, dx = x - head.x, dz = z - head.z; return clamp((dx * Math.cos(yaw) - dz * Math.sin(yaw)) / (Math.hypot(dx, dz) + .6), -1, 1) * .75; };
const level = (k, v) => { const m = mixer.now; if (!mixer[k]) return; if (m[k] !== undefined && Math.abs(m[k] - v) < Math.max(.004, Math.abs(m[k]) * .02)) return; m[k] = v; mixer[k].setTargetAtTime(v, aT(), .3); };
// one soft breath of filtered noise: wool sliding, a paw, a step
function puff(f, v, d, wait = 0, pan = 0, rise = .01, Q = .8) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(), p = panner(pan), t = aT() + wait; s.buffer = hiss; q.type = Q < 0 ? 'lowpass' : 'bandpass'; q.frequency.setValueAtTime(f, t); q.frequency.exponentialRampToValueAtTime(f * .6, t + rise + d); q.Q.value = Math.abs(Q); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + rise); g.gain.exponentialRampToValueAtTime(.0003, t + rise + d); s.connect(q).connect(g); (p ? g.connect(p) : g).connect(out); s.start(t, Math.random() * .7); s.stop(t + rise + d + .01); }
const pat = (v, pan, wait = 0) => { const c = pickOne('wool') || 'wool' + (Math.random() * TAKES.wool | 0); play(c, VOL.wool * v, pan, wait, .82 * near5(), .7); }; // paws and doors: something soft on wool
// a stretch of wall lets go: loops slip out one after another, quicker and quicker
function unzip(v, pan) { if (!kit) return; for (let i = 0; i < 9; i++) play('wool' + (Math.random() * TAKES.wool | 0), VOL.wool * v * (.5 + i * .07), pan, .5 * (1 - (1 - i / 9) ** 1.6), 1.15 + i * .1, .5); }
// the heavy door meets its frame: wood on wood, with a low body, and the latch after it
function thud(pan) { const t = aT(); for (const [f, v, d] of [[92, .11, .24], [171, .06, .13], [318, .034, .08]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(f * 1.25, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .02); } puff(520, .07, .09, 0, pan, .003, .7); pat(1.1, pan, .02); tick(1.7, pan, .13); tick(1.1, pan, .2); }
let foot = 0; function step(kind) { const w = .8 + Math.random() * .4, side = (foot = 1 - foot) * .16 - .08; if (kind === 'snow') { const c = foot ? pickOne('snow') : null; c ? play(c, VOL.snow * w, side, 0, near5(), .25) : puff(430 * w, VOL.puff * w, .16, 0, side, .05, .7); } else if (kind === 'wool') { const c = pickOne('wool'); c ? play(c, VOL.wool * w, side, 0, near5(), .5) : puff(300 * w, VOL.puff * w, .14, 0, side, .05, .6); } else { const c = pickOne('wool'); if (c) play(c, VOL.wool * .7 * w, side, 0, .88 * near5(), .8); puff(260 * w, .05 * w, .13, 0, side, .05, -.6); } }
document.addEventListener('visibilitychange', () => { if (!ac || ac.startRendering || renderer.xr.isPresenting) return; document.hidden ? ac.suspend() : ac.resume(); });
window.__sound = { loud: LOUD, vol: VOL, cuts: CUTS, play: (n, v, pan, far) => play(n, v, pan, 0, 1, far), note: (k, v, how) => note(k, v, how), step: k => step(k), puff: () => puff(430, VOL.puff, .16, 0, 0, .05, .7), level: (k, v) => { mixer.now = {}; level(k, v); }, inn: v => { me.inn = v; }, start: (sec, rate = 48000) => { wire(new OfflineAudioContext(2, Math.ceil(sec * rate), rate)); return ready; }, at: s => filmT = s, only: k => { for (const n of ['wind', 'fire', 'purr', 'kettle', 'yarn']) mixer[n].value = n === k ? 1 : 0; }, end: async () => { const b = await ac.startRendering(), h = new Int16Array(b.length * 2); let k = 0; for (let c = 0; c < 2; c++) { const f = b.getChannelData(c); for (let i = 0; i < f.length; i++) { k = Math.max(k, Math.abs(f[i])); h[i * 2 + c] = clamp(f[i], -1, 1) * 32767; } } let s = ''; const u = new Uint8Array(h.buffer); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return { peak: k, pcm: btoa(s) }; } };
// knitting: a rustle of yarn, and only now and then two needles touching. Heard from where the stitches land; it dies away while the walls grow
let knitAt = 0, restAt = 0;
function knitting(now) {
  if (!ac) return; const building = st.F2 > 0, B = building ? slots[clamp(st.limit - 1 - (st.F2 - AIR), 0, N - 1) | 0].p : null, q = path[clamp(front(), 0, path.length - 1) | 0]; if (!q || st.rate < 40) { level('yarn', 0); if (st.held && deckY(head.z) < 1 && head.z < -1 && head.z > -GAP + 1 && now > restAt) { if (restAt) { const w = Math.random() - .5; pat(2 + Math.random(), w); if (Math.random() < .6) tick(1.8, -w, .5 + Math.random() * .4); } restAt = now + (restAt ? .55 + Math.random() * .7 : .3); } return; } restAt = 0; if (!building && now > (unzip.at || 0)) { unzip(.95, sideOf(0, HZ)); unzip.at = now + 1.9 + Math.random() * .9; } const x = B ? B.x : q.x, z = B ? B.z : q.z, d = Math.hypot(x - head.x, z - head.z);
  const v = clamp(st.rate / 300, .3, 1) / (1 + (d / 3.4) ** 2) * (building ? .4 * clamp(1 - st.F2 / (st.limit + AIR) / .38, 0, 1) : 1), pan = sideOf(x, z); level('yarn', v); level('yarnPan', pan);
  if (building || now < knitAt) return; if (knitAt && v > .1) { const w = .8 + Math.random() * .5; tick(v * w, pan); if (Math.random() < .25) tick(v * w * .5, pan, .16 + Math.random() * .16); } knitAt = now + 3.2 + Math.random() * 4.5;
}

// ---------- walking
const me = { x: -.35, z: 3.9, yaw: 0, pitch: .0, inn: 0 }, keys = {}, stick = { x: 0, y: 0 }, head = V();
rig.position.set(me.x, 0, me.z);
let at = 0; // the row you stand on
function nearest(x, z) { let best = 1e9, i = 0; for (let k = Math.max(0, at - 30); k < Math.min(path.length, at + 30); k++) { const p = path[k], d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < best) { best = d; i = k; } } return [i, Math.sqrt(best)]; }
const front = () => clamp((st.F1 - AIR) / ACROSS, 0, path.length); // rows really finished
function allowed(x, z) {
  if (z > 0) return Math.abs(x) < 6 && z < 9 && !(Math.hypot(x - .62, z - .75) < .28);
  if (z > -GAP) { if (!st.held || st.F2 > 1) return false; const [i, d] = nearest(x, z); return d < .78 && i < front() - 3; }
  if (Math.abs(x) > 7 || z < HZ - 6) return false;
  const u = Math.abs(x), w = z - HZ, onWall = Math.abs(u - HW) < .65 && Math.abs(w) < HD + .65 || Math.abs(Math.abs(w) - HD) < .65 && u < HW + .65;
  if (onWall && !(w > 0 && u < .45)) return false;
  if (u < HW && Math.abs(w) < HD) { if (x < -.85 && w < .2) return false; if (x > .75 && w < -.85) return false; if (x > .85 && w > .2) return false; }
  return true;
}
function move(dx, dz) {
  const p = rig.position, x = head.x, z = head.z, go = (a, b) => allowed(x + a, z + b) && (p.x += a, p.z += b, true), d = Math.hypot(dx, dz);
  if (allowed(x, z)) me.ok = [x, z]; else if (me.ok && renderer.xr.isPresenting) { const a = me.ok[0] - x, b = me.ok[1] - z, l = Math.hypot(a, b) || 1; p.x += a / l * Math.min(d, l); p.z += b / l * Math.min(d, l); return; } // stepped off in your real room: the stick brings you back
  if (go(dx, dz)) return;
  if (dz < 0 && z > -.1 && z < .6 && st.held && path.length) { const q = path.find(r => r.z < z - .25); if (q && Math.abs(q.x - x) > .05 && Math.abs(q.x - x) < 2.5 && go(Math.sign(q.x - x) * Math.min(d, Math.abs(q.x - x)), 0)) return; }
  if (z < .4 && z > -GAP - .2 && st.held) { const r = path[Math.min(nearest(x, z)[0] + (dz < 0 ? 3 : -3), path.length - 1)] ?? path[0]; if (r) { const a = r.x - x, b = r.z - z, l = Math.hypot(a, b) || 1; if (a * dx + b * dz > 0 && go(a / l * d * .8, b / l * d * .8)) return; const q = path[nearest(x, z)[0]], tx = -Math.sin(q.h), tz = -Math.cos(q.h), f = dx * tx + dz * tz, ox = q.x - x, oz = q.z - z, m = Math.hypot(ox, oz) || 1; if (Math.abs(f) > d * .15 && go(tx * f * .85 + ox / m * d * .35, tz * f * .85 + oz / m * d * .35)) return; } } // against the edge in a bend: glide along the bridge
  if (Math.abs(z - HZ - HD) < .8 && Math.abs(x) > .2 && Math.abs(x) < 1.3 && go(-Math.sign(x) * d * .8, 0)) return;
  go(0, dz) || go(dx, 0);
}
const fwd = V(), START = { x: -.35, z: 3.9 }, firstYaw = () => innerWidth < innerHeight && !renderer.xr.isPresenting ? -.1 : 0; me.yaw = firstYaw(); me.aim = true;
const headYaw = () => { cam.getWorldDirection(fwd); return Math.atan2(-fwd.x, -fwd.z); };
function spin(a) { const p = rig.position, x = p.x - head.x, z = p.z - head.z, c = Math.cos(a), s = Math.sin(a); rig.rotation.y += a; p.x = head.x + x * c + z * s; p.z = head.z - x * s + z * c; } // turn round your own head, not round the room
function place(x, z, yaw) { if (renderer.xr.isPresenting) { spin(yaw - headYaw()); rig.position.x += x - head.x; rig.position.z += z - head.z; } else { rig.position.x = x; rig.position.z = z; me.yaw = yaw; me.pitch = 0; } head.x = x; head.z = z; me.ok = null; }
let veil = 0, then = null; // a short fade to dark hides every jump
function again() { if (!me.end || then === reset) return; then = reset; }
// ---------- the last view: left alone at the end, you are carried out through the door to see the house from outside. Any input brings you back
const tour = { on: false, done: false, t: 0, inn: 1, hop: 0, p: V(), p0: V(), q0: new THREE.Quaternion(), way: null, aim: V() }, still = matchMedia('(prefers-reduced-motion: reduce)').matches, eyeM = new THREE.Object3D();
const INSIDE = V(0, 1.62, HZ + 1.2), AHEAD = V(0, 1.05, HZ - 3);
function startTour() {
  if (!coarse && !lite) dress();
  cam.updateWorldMatrix(true, false); cam.getWorldPosition(tour.p0); cam.getWorldQuaternion(tour.q0); Object.assign(tour, { on: true, done: true, t: 0, inn: me.inn, hop: 0 }); const tall = cam.aspect < 1;
  const last = cat.state ? tall ? V(.9, 1.7, HZ + 9.6) : V(2.4, 1.8, HZ + 8.4) : tall ? V(2.6, .6, CAT.z + 3.9) : V(2.2, .4, CAT.z + 3.6); // without the cat, from behind its rock
  tour.aim.copy(cat.state ? V(.15, tall ? 1.1 : 1.35, HZ) : tall ? V(2.2, -.2, HZ) : V(3.2, -1.25, HZ));
  tour.way = new THREE.CatmullRomCurve3([INSIDE, V(0, 1.64, HZ + HD + .9), V(last.x * .12, 1.7, HZ + HD + 2.6), V(last.x * .5, lerp(1.8, last.y, .5), lerp(HZ + HD + 2.6, last.z, .5)), last], false, 'centripetal');
}
function tourStep(dt) {
  const a = tour, t = a.t += dt, u = smooth(clamp(t / 2.6, 0, 1)); a.way.getPointAt(smooth(clamp((t - 1.8) / 11, 0, 1)), a.p).sub(INSIDE); P.lerpVectors(a.p0, INSIDE, u); a.p.add(P);
  eyeM.position.copy(a.p); T.lerpVectors(AHEAD, a.aim, smooth(clamp((t - 3.5) / 8, 0, 1))); m4.lookAt(a.p, T, UP); q1.setFromRotationMatrix(m4); cam.quaternion.slerpQuaternions(a.q0, q1, u); cam.position.copy(a.p).sub(rig.position);
  a.inn = lerp(a.inn, clamp(1.6 - Math.max(Math.abs(a.p.x) - 1.2, Math.abs(a.p.z - HZ) - 1.2), 0, 1), Math.min(1, dt * 2)); a.hop = clamp(a.hop + (shutDoor === 1 && a.p.z > HZ + HD + 2 ? dt / 1.1 : 0), 0, 1);
}
const endTour = () => { if (tour.on && !then) then = () => { tour.on = false; }; };
function reset() {
  Object.assign(st, { F1: 0, F2: 0, held: false, rate: 0, limit: N }); path.length = 0; landed = 0; at = 0; dirty = true; line.visible = tail.visible = true; $('#t').style.opacity = 1;
  Object.assign(cat, { mode: '', hop: null, row: 0, call: 0, state: 0, t: 0, sit: 0, still: 0 }); cat.g.position.copy(CAT); cat.g.rotation.set(0, -.7, 0); shutDoor = 0; knitAt = 0; Object.assign(me, { home: false, homeT: 0, end: false, last: null, inn: 0 }); place(START.x, START.z, firstYaw()); me.aim = true; me.back = false; tour.on = tour.done = false; rig.position.y = 0;
}
const canTake = () => !st.held && !keep.open && !lost.gust && Math.hypot(head.x - .62, head.z - .75) < 2.6;
function take() { if (!canTake()) return false; st.held = true; line.visible = tail.visible = false; $('#t').style.opacity = 0; return true; }
addEventListener('keydown', e => { keys[e.code] = 1; audio(); if (me.end && (e.code === 'Enter' || e.code === 'KeyR')) { e.preventDefault(); again(); } else if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') take(); if (/^Arrow|Space/.test(e.code)) e.preventDefault(); });
// ---------- one place on the shelf is empty and there is wool left: knit something of yours. The picture is read here, on this device, and goes nowhere
const keep = { asked: false, can: false, open: false, k: 0, thing: null, work: null, busy: false }, KB = $('#k'), MINE = [.42, 0, 0], museum = ['1', '2', '3', '4', '5'];
const keepSay = (state, text, small = '') => { KB.dataset.s = state; $('#k p').textContent = text; $('#k small').textContent = small; };
function keepAsk() { // offered only where it can work, and only at the end
  keep.asked = true; if (TINY || location.protocol === 'file:' || !window.Worker || !window.OffscreenCanvas || !window.WebAssembly || !window.createImageBitmap) return;
  fetch(new URL('keepsake/find.onnx', document.baseURI), { method: 'HEAD' }).then(a => { if (a.ok) { keep.can = true; keepButton(); } }, () => {});
}
const keepButton = () => { if (keep.can) $('#e .y').style.display = 'inline-block'; };
const keepOffer = () => { const on = keep.can && !st.held && !keep.open && !lost.gust && !renderer.xr.isPresenting; if (on !== keep.offered) { keep.offered = on; $('#y').style.display = on ? 'block' : 'none'; } };
function keepOpen() {
  if (keep.open || lost.gust || !(me.end || !st.held) || renderer.xr.isPresenting) return; keep.open = true; document.body.classList.add('keep'); if (tour.on) endTour(); for (const c in keys) keys[c] = 0;
  if (!$('#k .r').children.length) for (const n of museum) { const b = document.createElement('button'), u = new URL('keepsake/' + n + '.jpg', document.baseURI).href; b.style.backgroundImage = `url(${u})`; b.setAttribute('aria-label', 'Museum photograph ' + n); b.onclick = () => keepWork(fetch(u).then(a => a.blob())); $('#k .r').append(b); }
  keepPick();
}
const keepPick = (text, how) => { keepView(null); $('#k .h').classList.toggle('on', !!how); keepSay('pick', text || (me.end ? 'There is wool left. Show me something you love.' : 'Show me something you love.'), 'Your picture never leaves this device.' + (keep.work ? '' : ' The first time loads 23 MB.') + (coarse ? '' : ' You can also drop one here.')); $('#k .f').textContent = 'Choose a picture'; $('#k .n').textContent = 'Not now'; };
// what it is thinking, as three small pictures side by side and then the wool: your picture, what it cuts out of it, how round it guesses the thing to be. Nothing here is made up, all of it is what the needles work from
const view = { on: false, t: 0, at: 0, got: [], now: '', cell: 0 }, SHOWN = { cut: 1.0, depth: 1.0, wool: 1.0 }; // each for a second, or nobody sees it
function keepView(pic) {
  view.on = !!pic; $('#k .v').classList.toggle('on', !!pic); if (!pic) return; const k = 230 / Math.max(pic.width, pic.height), w = Math.max(8, Math.round(pic.width * k)), h = Math.max(8, Math.round(pic.height * k)), c = [...document.querySelectorAll('#k .v canvas')].map(c => { c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); });
  c[0].drawImage(pic, 0, 0, w, h); c[1].globalAlpha = .45; c[1].drawImage(pic, 0, 0, w, h); c[1].globalAlpha = 1; $('#k .w').textContent = ''; Object.assign(view, { c, w, h, d: c[0].getImageData(0, 0, w, h).data, t: 0, at: 0, got: [], now: '', cell: 0, balls: 0 }); [1, 2].forEach(i => $(`#k .v figure:nth-child(${i + 1})`).classList.remove('in'));
}
const keepGot = (what, d) => view.got.push([what, d]);
function keepViewStep(dt) {
  if (!view.on || !keep.busy) return; const v = view, { c, w, h } = v; v.t += dt; v.at += dt;
  if ((!v.now || v.at >= SHOWN[v.now]) && v.got.length) {
    const [what, d] = v.got.shift(); if (what === 'done') return d(); v.now = what; v.at = 0; v.x = d; if (ac) pluck(hz({ cut: 64, depth: 67, wool: 72 }[what]), 0, .45);
    if (what === 'cut') { v.cut = d; v.edge = []; for (let y = 1; y < d.h - 1; y++) for (let x = 1; x < d.w - 1; x++) { const a = (q, r) => d.d[(r * d.w + q) * 4 + 3] > 127; if (a(x, y) && !(a(x - 1, y) && a(x + 1, y) && a(x, y - 1) && a(x, y + 1))) v.edge.push(x, y); } $('#k .v figure:nth-child(2)').classList.add('in'); }
    if (what === 'depth') $('#k .v figure:nth-child(3)').classList.add('in');
    keepSay('work', { cut: 'This is it. The rest can go.', depth: 'And how round is it? I have to guess.', wool: `${WORDS[d.length] || d.length} ${d.length === 1 ? 'wool' : 'wools'} will do. Needles!` }[what]); $('#k .b i').style.width = { cut: '91%', depth: '95%', wool: '100%' }[what];
  }
  const u = clamp(v.at / .7, 0, 1);
  if (!v.now) { // still looking: stitches in the colours of the picture, row by row, slower and slower
    const A = 8, B = 6, cols = Math.floor(w / A), rows = Math.floor(h / B), to = Math.floor(cols * rows * (1 - Math.exp(-v.t / 5))), x1 = c[1], d = v.d; x1.lineCap = 'round'; x1.lineWidth = 4.1;
    for (; v.cell < to; v.cell++) { const i = v.cell % cols, j = rows - 1 - (v.cell / cols | 0), x = i * A + A / 2 + (w - cols * A) / 2, y = j * B + B / 2, q = (Math.min(h - 1, y | 0) * w + Math.min(w - 1, x | 0)) * 4; x1.fillStyle = `rgb(${d[q] * .55 | 0},${d[q + 1] * .55 | 0},${d[q + 2] * .55 | 0})`; x1.fillRect(x - A / 2, y - B / 2, A, B); x1.strokeStyle = `rgb(${d[q]},${d[q + 1]},${d[q + 2]})`; x1.beginPath(); x1.moveTo(x - 2.6, y - 2.4); x1.lineTo(x, y + 2); x1.lineTo(x + 2.6, y - 2.4); x1.stroke(); }
  } else if (v.now === 'cut') { // everything around it falls away, and a thread is laid along its edge
    const m = v.cut, o = c[1].createImageData(m.w, m.h), a = o.data, k = 1 - u * u; for (let i = 0; i < a.length; i += 4) { const on = m.d[i + 3] / 255, g = on + (1 - on) * k * .8; a[i] = 28 + (m.d[i] - 28) * g; a[i + 1] = 43 + (m.d[i + 1] - 43) * g; a[i + 2] = 49 + (m.d[i + 2] - 49) * g; a[i + 3] = 255; }
    if (m.w !== w || m.h !== h) { c[1].canvas.width = m.w; c[1].canvas.height = m.h; } c[1].putImageData(o, 0, 0); c[1].fillStyle = '#ffd76a'; const low = m.h * (1 - u * 1.02); for (let i = 0; i < v.edge.length; i += 2) if (v.edge[i + 1] > low) c[1].fillRect(v.edge[i] - 1, v.edge[i + 1] - 1, 2.6, 2.6);
  } else if (v.now === 'depth') { // like the lines on a map of hills: dark at the rim, light where it comes towards you
    const m = v.cut, o = c[2].createImageData(m.w, m.h), a = o.data, z = v.x, W = m.w; for (let i = 0; i < z.length; i++) { const on = z[i] > .03, t = Math.min(z[i], u * 1.02), low = z[i] > u * 1.02, gx = low ? 0 : ((z[i - 2] || 0) - (z[i + 2] || 0)) * 7, gy = low ? 0 : ((z[i - 2 * W] || 0) - (z[i + 2 * W] || 0)) * 7, sh = clamp((.72 + gx * -.35 + gy * -.6) / Math.hypot(1, gx, gy) * 1.32, .25, 1.12), line = t < .96 && t * 8 % 1 < .1 && t > .08; for (let q = 0; q < 3; q++) a[i * 4 + q] = on ? lerp([38, 84, 112][q], [255, 226, 160][q], t * t) * sh * (line ? .7 : 1) : [28, 43, 49][q]; a[i * 4 + 3] = 255; }
    c[2].canvas.width = m.w; c[2].canvas.height = m.h; c[2].putImageData(o, 0, 0);
  } else for (const n = Math.ceil(clamp(v.at / .55, 0, 1) * v.x.length); v.balls < n; v.balls++) { const [r, g, b] = v.x[v.balls], e = document.createElement('i'); e.style.color = `rgb(${r},${g},${b})`; $('#k .w').append(e); if (ac) tick(.5, 0, .02); }
}
const WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
function keepClose() { keep.open = false; document.body.classList.remove('keep'); me.used = worldT; }
async function keepWorker(from) { if (keep.work) return keep.work; const a = await fetch(from + 'work.js'); if (!a.ok) throw 0; const u = URL.createObjectURL(new Blob([await a.text()], { type: 'text/javascript' })); return keep.work ??= new Worker(u); }
async function keepWork(file) { audio(); if (ac) { pat(1.2, 0); pluck(hz(67), 0, .8); pluck(hz(72), .14, .8); }
  if (keep.busy) return; keep.busy = true; if (me.end) then = reset; const bar = $('#k .b i'); bar.style.width = '0'; keepSay('work', 'Finding my glasses…');
  const fail = (text, how) => { keep.busy = false; keepPick(text, how); };
  let pic; try { pic = await createImageBitmap(await file); } catch { return fail('I cannot open that one. Try a photo, JPG or PNG.'); } keepView(pic);
  const from = new URL('keepsake/', document.baseURI).href; // the code is fetched and started from memory: strict hosts give the page no origin, and then a worker by address is refused
  try { await keepWorker(from); } catch { return fail('My needles did not arrive. Please try again.'); }
  const w = keep.work; let late = 0; const wait = () => { clearTimeout(late); late = setTimeout(() => { w.terminate(); keep.work = null; fail('That took too long on this device. The others are still here.'); }, 90000); }, end = () => clearTimeout(late); wait(); // 90 seconds without any sign of life
  w.onerror = () => { end(); w.terminate(); keep.work = null; fail('My needles did not arrive. Please try again.'); };
  w.onmessage = ({ data: d }) => {
    wait();
    if (d.load !== undefined) { bar.style.width = d.load * 82 + '%'; return; }
    if (d.seen) keepGot('cut', d.seen); if (d.depth) return keepGot('depth', d.depth); if (d.wool) return keepGot('wool', d.wool); if (d.step) { if (d.step === 'look') { bar.style.width = '88%'; keepSay('work', 'Looking at it closely…'); } return; }
    end(); if (d.error) return w.onerror(); if (d.done.fail) return fail('This one won\u2019t knit well. Try it from the side, with one thing in the picture.', true);
    keepGot('done', () => { keep.busy = false; keepShow(d.done); keepSay('done', 'Yours, row by row.'); $('#k .f').textContent = 'Another picture'; $('#k .n').textContent = 'Done'; });
  };
  w.postMessage({ pic, from, opt: coarse || lite ? { rows: 64, size: .43, grid: 116, fine: 288 } : { rows: 76, size: .43, grid: 138, fine: 320 } }, [pic]);
}
function keepThing(k) { // the stitches, and under them the filling in the colour of the wool above it, with the button eyes
  const g = new THREE.Group(), im = new THREE.InstancedMesh(lite || coarse ? loops(4, 2) : loops(5, 3), softly(woolMat), k.p.length), X = V(), Y = V(), Z = V(), tint = new THREE.Color(), wools = k.dye.map(c => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace));
  k.p.forEach((p, i) => { Y.set(...k.u[i]); Z.set(...k.n[i]); X.crossVectors(Y, Z).normalize(); Y.crossVectors(Z, X); im.setMatrixAt(i, m4.makeBasis(X, Y, Z).scale(sc.setScalar(k.s)).setPosition(p[0], p[1], p[2])); im.setColorAt(i, tint.copy(wools[k.c[i]]).multiplyScalar(.95 + hash(i, 7) * .1)); });
  const core = new THREE.BufferGeometry(), v = Float32Array.from(k.core.v.flat()), n = v.length / 3, bits = [], under = new Float32Array(n * 3), paint = (q, c) => { const a = new Float32Array(q.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) c.toArray(a, i); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.deleteAttribute('uv'); bits.push(q); };
  k.core.c.forEach((c, i) => tint.copy(wools[c]).multiplyScalar(.62).toArray(under, i * 3)); core.setAttribute('position', new THREE.BufferAttribute(v, 3)); core.setAttribute('color', new THREE.BufferAttribute(under, 3)); core.setIndex(new THREE.BufferAttribute((n > 65535 ? Uint32Array : Uint16Array).from(k.core.f.flat()), 1)); core.computeVertexNormals(); bits.push(core);
  for (const [p, d, r] of k.eyes) { paint(new THREE.SphereGeometry(r, 16, 12).translate(p[0], p[1], p[2]), new THREE.Color('#14181a')); paint(new THREE.SphereGeometry(r * .27, 8, 6).translate(p[0] + d[0] * r * .78 - r * .3, p[1] + d[1] * r * .78 + r * .42, p[2] + d[2] * r * .78), new THREE.Color('#fff')); }
  if (k.nose) { const [p, d, r] = k.nose; paint(new THREE.SphereGeometry(r, 16, 12).scale(1.15, .8, .8).rotateY(Math.atan2(d[0], d[2])).translate(p[0], p[1], p[2]), new THREE.Color('#1d1716')); }
  const fill = new THREE.Mesh(mergeGeometries(bits), softly(dark)); im.receiveShadow = true; im.computeBoundingSphere(); soft.bend.value.set(0, 0, 0); g.add(im, fill); const wide = Math.max(...k.p.map(p => Math.abs(p[0]))) * 2, foot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: flakes.material.map, color: '#1a0d06', transparent: true, opacity: .55, depthWrite: false })); foot.scale.set(wide * 1.25, 1, .2); foot.position.y = .0025; g.add(foot); // its shadow on the wood: it stands there
  g.userData = { im, fill, foot, wide, rows: k.r, tall: k.core.l, high: Math.max(...k.p.map(p => p[1])), place: k.p, kind: k.c, wools }; return g;
}
// the wool for it: a ball beside the empty place, a strand to the stitch being made, two small needles; the ball gets smaller, and what is left stays there
const KNITS_IN = 5.2; let ballOf = null;
function woolBall() {
  const g = new THREE.Group(), ball = new THREE.Group(), mat = stuff({ color: '#c23a2c', roughness: 1 }); for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.047 - (i % 3) * .003, .0085, 6, 26), mat); t.rotation.set(i * 1.13, i * 2.4, i * .7); ball.add(t); } ball.add(new THREE.Mesh(new THREE.SphereGeometry(.046, 14, 10), mat));
  const n = 40, geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, 1, 0)]), n, .0042, 6), line = new THREE.Mesh(geo, mat); line.frustumCulled = false; const pins = [1, -1].map(s => { const p = new THREE.Group(); p.add(new THREE.Mesh(new THREE.CylinderGeometry(.0034, .0034, .17, 7).translate(0, .075, 0), stuff({ color: '#c99a5b', roughness: .7 })), new THREE.Mesh(new THREE.SphereGeometry(.0085, 10, 8).translate(0, .162, 0), stuff({ color: '#27475a' }))); p.userData.s = s; g.add(p); return p; });
  g.add(ball, line); shelf.add(g); return ballOf = { g, ball, mat, line, pins, n, at: V(), a: V(), b: V(), c: V(), to: V(), turn: 0, had: 0 };
}
function woolStep(g, n) {
  const w = ballOf || woolBall(), u = g.userData, busy = n > 0 && n < u.n, f = n / u.n, R = lerp(1, .5, f); if (!busy && w.had === n) { w.line.visible = false; for (const p of w.pins) p.visible = false; return; }
  const near = Math.max(MINE[0] + u.wide / 2 + .07, .56); w.ball.position.set(Math.min(near, .7), .05 * R, .07); w.ball.scale.setScalar(R); w.turn += (n - w.had) * .02; w.had = n; w.ball.rotation.set(w.turn * .3, w.turn, 0); w.g.visible = true; w.line.visible = busy; for (const p of w.pins) p.visible = busy; if (!busy) return;
  w.at.fromArray(u.place[n]); g.localToWorld(w.at); shelf.worldToLocal(w.at); if (!w.to.lengthSq() || w.to.distanceTo(w.at) > .6) w.to.copy(w.at); w.to.lerp(w.at, .3); w.mat.color.lerp(u.wools[u.kind[n]], .12); // hands follow a little behind, so nothing jitters
  w.a.copy(w.ball.position); w.a.y += .05 * R; w.a.x += .02 * Math.sin(w.turn * 2); w.b.copy(w.at); const L = w.a.distanceTo(w.b), q = w.line.geometry, P2 = q.attributes.position, N2 = q.attributes.normal, S = 7; let o = 0; const sag = .05 + .02 * Math.sin(worldT * 5);
  for (let i = 0; i <= w.n; i++) { const t = i / w.n, m = 4 * t * (1 - t), bend = (x, v) => v.set(lerp(w.a.x, w.b.x, x) + Math.sin(x * 9 - worldT * 7) * .006 * 4 * x * (1 - x), lerp(w.a.y, w.b.y, x) - sag * 4 * x * (1 - x) * Math.min(1, L * 3) + .05 * Math.sin(Math.PI * x) * (1 - x), lerp(w.a.z, w.b.z + .012, x) + .05 * 4 * x * (1 - x)); bend(t, P); bend(Math.min(1, t + .01), T); if (t > .99) T.copy(w.b); T.sub(P).normalize(); w.c.set(-T.y, T.x, 0).normalize(); q1.setFromAxisAngle(T, 0); const e = V(0, 0, 0).crossVectors(T, w.c); if (P.y < .006) P.y = .006;
    for (let k = 0; k < S; k++, o++) { const a = k / 6 * 6.283, x = Math.cos(a), y = -Math.sin(a); N2.setXYZ(o, w.c.x * x + e.x * y, w.c.y * x + e.y * y, w.c.z * x + e.z * y); P2.setXYZ(o, P.x + N2.getX(o) * .0042, P.y + N2.getY(o) * .0042, P.z + N2.getZ(o) * .0042); } }
  P2.needsUpdate = N2.needsUpdate = true; for (const p of w.pins) { const s = p.userData.s; p.position.copy(w.to); p.position.z += .014; p.rotation.set(.62 + .1 * Math.sin(worldT * 15 + s), 0, -s * (.72 + .13 * Math.sin(worldT * 15 + s * 1.6))); }
}
function bestWool({ kind, wools }) { // three of its wools: first the one there is much of and that cannot be mistaken for the red of the bridge
  const n = wools.map(() => 0); for (const c of kind) n[c]++; const far = (a, b) => Math.hypot(a.r ** .45 - b.r ** .45, a.g ** .45 - b.g ** .45, a.b ** .45 - b.b ** .45), out = []; for (let k = 0; k < 3; k++) { let best = null, top = 0; wools.forEach((w, i) => { const v = Math.sqrt(n[i]) * Math.min(...(k ? out : [C.red, C.navy]).map(c => far(w, c)), .35); if (v > top && n[i] > kind.length * .02) { top = v; best = w; } }); out.push(best || out[0] || wools[0]); } return out;
}
function keepShow(k) { // stitch by stitch on to the empty place
  if (keep.thing) { const g = keep.thing; g.removeFromParent(); g.userData.im.geometry.dispose(); g.userData.im.dispose(); g.userData.fill.geometry.dispose(); g.userData.foot.geometry.dispose(); g.userData.foot.material.dispose(); lost.on = false; things.splice(things.indexOf(g), 1); small_.splice(small_.indexOf(g.userData.im), 1); }
  const g = keepThing(k), { im, fill } = g.userData; im.count = 0; fill.visible = false; g.position.set(...MINE); g.rotation.y = -.12; shelf.add(g); Object.assign(g.userData, { n: k.p.length, i: 6, born: worldT + .5 }); things.push(g); small_.push(im); keep.thing = g; lost.wool = bestWool(g.userData); return g;
}
const KEYE = V(.42, 1.26, HZ - .62), KSEE = V(.3, .74, HZ - 2), KNEAR = V(.36, 1.12, HZ - 1.12), KFIG = V(.38, .5, HZ - 2);
function keepStep(dt, vr, moving) { // your eyes go to the shelf while it happens; any step gives them back
  if (vr) { if (keep.open) keepClose(); keep.k = 0; return; } if (keep.open) me.used = worldT; if (moving > .05 && !keep.busy) { if (keep.open) keepClose(); }
  keep.k = clamp(keep.k + (keep.open && !tour.on ? dt : -dt) / (Math.abs(head.z - HZ) > 4 ? 1.8 : 1.1), 0, 1); const u = smooth(keep.k); if (tour.on || !u) return; // and closer, once the stitches start
  keep.near = clamp((keep.near || 0) + (KB.dataset.s === 'done' ? dt : -dt) / 1.6, 0, 1); const nr = smooth(keep.near); P.copy(KEYE).lerp(KNEAR, nr); if (cam.aspect < 1) P.z += lerp(.5, .3, nr); m4.lookAt(P, T.copy(KSEE).lerp(KFIG, nr), UP); q1.setFromRotationMatrix(m4); cam.quaternion.slerp(q1, u); P.sub(rig.position); cam.position.lerp(P, u);
}
function gustView(moving) { // your eyes go with it, out of the door and back to where you stand; a step ends it at once
  if (moving > .05 && lost.gust > .8) { landLost(); return; } gustEye(lost.gust); m4.lookAt(gw.eye, gw.to, UP); q1.setFromRotationMatrix(m4); cam.quaternion.copy(q1); cam.position.copy(gw.eye).sub(rig.position); }
// a picture can also be dropped into the window
{ const over = on => document.body.classList.toggle('over', on && keep.open && !keep.busy); let gone = 0; addEventListener('dragover', e => { e.preventDefault(); clearTimeout(gone); if (!keep.open) keepOpen(); over(true); }); addEventListener('dragleave', () => { clearTimeout(gone); gone = setTimeout(over, 120, false); }); addEventListener('drop', e => { e.preventDefault(); over(false); const f = e.dataTransfer.files[0]; if (f && (me.end || !st.held)) { audio(); keepOpen(); keepWork(f); } }); }
for (const b of ['#e .y', '#y']) $(b).addEventListener('click', () => { audio(); keepOpen(); }); $('#k .n').addEventListener('click', keepClose); $('#k .f').addEventListener('click', () => { if (KB.dataset.s === 'done') return keepPick(); $('#k input').click(); const from = new URL('keepsake/', document.baseURI).href; keepWorker(from).then(w => { if (!keep.busy) w.postMessage({ from }); }, () => {}); });
$('#k input').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) keepWork(f); });
$('#e button').addEventListener('click', () => { audio(); again(); });
addEventListener('keyup', e => keys[e.code] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
let drag = null; el.addEventListener('pointerdown', e => { audio(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; el.setPointerCapture(e.pointerId); });
el.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.d += Math.abs(dx) + Math.abs(dy); me.yaw += dx * .0036; me.pitch = clamp(me.pitch + dy * .0024, -1.15, .6); me.looked = performance.now(); if (drag.d > 8) me.aim = false; });
el.addEventListener('pointerup', () => { if (drag && drag.d < 9) take(); drag = null; }); el.addEventListener('pointercancel', () => drag = null);
const S = $('#s'), nub = $('#s i'); let sid = null;
const sm = e => { const r = S.getBoundingClientRect(); let x = (e.clientX - r.left) / 56 - 1, y = (e.clientY - r.top) / 56 - 1; const l = Math.max(1, Math.hypot(x, y)); stick.x = x / l; stick.y = y / l; nub.style.transform = `translate(${stick.x * 34}px,${stick.y * 34}px)`; };
S.addEventListener('pointerdown', e => { audio(); sid = e.pointerId; S.setPointerCapture(sid); sm(e); }); S.addEventListener('pointermove', e => { if (e.pointerId === sid) sm(e); });
for (const n of ['pointerup', 'pointercancel']) S.addEventListener(n, () => { sid = null; stick.x = stick.y = 0; nub.style.transform = ''; });

// ---------- headset
if (navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then(ok => { if (!ok) return; const b = $('#x'); b.style.display = 'block'; b.onclick = async () => {
  audio(); let s; try { s = await navigator.xr.requestSession('immersive-vr', { requiredFeatures: ['local-floor'], optionalFeatures: ['hand-tracking'] }); } catch { say('The headset did not start. Please try once more.'); return; }
  if (!Q.has('full')) setLite(); try { if (s.supportedFrameRates?.includes(72)) s.updateTargetFrameRate(72).catch(() => {}); } catch {} me.enter = true; await renderer.xr.setSession(s); }; }).catch(() => {});
renderer.xr.addEventListener('sessionend', () => { me.yaw = headYaw(); me.pitch = 0; rig.rotation.y = 0; rig.position.x = head.x; rig.position.z = head.z; board.visible = tunnel.visible = false; for (const h of ctl) h.held = false; size(); });
const ctl = [0, 1].map(i => { const c = renderer.xr.getController(i); c.add(new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 9), woolRed)); const ray = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, 1.6, 5), new THREE.MeshBasicMaterial({ color: '#fff3da' })); ray.rotation.x = Math.PI / 2; ray.position.z = -.8; ray.visible = false; c.add(ray); rig.add(c);
  const h = { c, ray, held: false, turned: false, on: false }; for (const n of ['selectstart', 'squeezestart']) c.addEventListener(n, () => { if (n === 'selectstart') h.held = true; if (me.end) { if (h.on) again(); } else take(); }); c.addEventListener('selectend', () => h.held = false); c.addEventListener('disconnected', () => { h.held = false; }); return h; });
// darkness at the edge of the view while the stick moves you, measured in each eye; and the fade
const shade = (geo, frag, order) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, fog: false, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float k;varying vec3 v;void main(){' + frag + 'gl_FragColor=vec4(.03,.055,.085,a);}' })); m.renderOrder = order; m.frustumCulled = false; m.visible = false; cam.add(m); return m; };
const tunnel = shade(new THREE.SphereGeometry(.4, 32, 10, 0, 6.2832, .38, 1.7).rotateX(-Math.PI / 2), 'float a=k*smoothstep(.48,.8,acos(clamp(-normalize(v).z,-1.,1.)));', 997), curtain = shade(new THREE.SphereGeometry(.4, 12, 8), 'float a=k;', 1000);
// the page's words are not visible in a headset, so they hang in the air on a small board
const sheet = document.createElement('canvas'); sheet.width = 1280; sheet.height = 512; const pen = sheet.getContext('2d'), sheetMap = new THREE.CanvasTexture(sheet); sheetMap.colorSpace = THREE.SRGBColorSpace; sheetMap.anisotropy = 4;
const board = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .56), new THREE.MeshBasicMaterial({ map: sheetMap, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false })); board.renderOrder = 998; board.visible = false; board.rotation.order = 'YXZ'; rig.add(board);
const slab = (x, a, b, w, h, r) => { x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
let drawn = '', boardYaw = 0, chaseYaw = false; const beam = new THREE.Raycaster();
function write(text, button, lit) {
  const key = text + button + lit; if (key === drawn) return; drawn = key; const x = pen, big = 58; x.clearRect(0, 0, 1280, 512); x.font = big + 'px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const lines = ['']; for (const w of text.split(' ')) { const s = (lines[lines.length - 1] + ' ' + w).trim(); if (x.measureText(s).width > 1080) lines.push(w); else lines[lines.length - 1] = s; }
  const h = lines.length * 74 + 56 + (button ? 150 : 0), w = Math.max(button ? 560 : 0, ...lines.map(l => x.measureText(l).width)) + 100, y0 = 256 - h / 2; x.fillStyle = '#1c2b31e6'; x.beginPath(); slab(x, 640 - w / 2, y0, w, h, 22); x.fill(); x.fillStyle = '#fff8ec'; lines.forEach((l, i) => x.fillText(l, 640, y0 + 28 + 37 + i * 74));
  if (button) { const y = y0 + 28 + lines.length * 74 + 14; x.fillStyle = lit ? '#ffd76a' : '#fff8ec'; x.beginPath(); slab(x, 640 - 230, y, 460, 108, 16); x.fill(); x.fillStyle = '#1c2b31'; x.fillText(button, 640, y + 56); } sheetMap.needsUpdate = true;
}
function boardStep(dt) {
  for (const h of ctl) { h.on = false; h.ray.visible = me.end; if (me.end && board.visible) { beam.ray.origin.setFromMatrixPosition(h.c.matrixWorld); beam.ray.direction.set(0, 0, -1).transformDirection(h.c.matrixWorld); h.on = beam.intersectObject(board).length > 0; } }
  const text = me.end ? lastLine() : hint; if (!text) { board.visible = false; return; } write(text, me.end ? 'Walk again' : '', ctl.some(h => h.on));
  const want = headYaw() - rig.rotation.y, d = Math.atan2(Math.sin(want - boardYaw), Math.cos(want - boardYaw)); if (!board.visible) boardYaw = want; else { if (Math.abs(d) > (me.end ? .9 : .45)) chaseYaw = true; if (Math.abs(d) < .06) chaseYaw = false; if (chaseYaw) boardYaw += d * Math.min(1, dt * 3.5); }
  const p = cam.position; T.set(p.x - Math.sin(boardYaw) * 1.75, p.y - (me.end ? .12 : .66), p.z - Math.cos(boardYaw) * 1.75); if (!board.visible) board.position.copy(T); else board.position.lerp(T, Math.min(1, dt * 7)); board.rotation.set(me.end ? -.05 : -.32, boardYaw, 0); board.visible = true;
}

const lastLine = () => cat.state ? 'The kettle is on. Goodnight, both of you.' : 'Goodnight. Somebody is still out in the snow.';
let hint = ''; const say = t => { if (t !== hint) { hint = t; $('#h').textContent = t; $('#h').style.opacity = t ? 1 : 0; } };
let lean = 0, shown = false, seen = 0, tickNo = 0, baseFov = 58, last = 0, worldT = 0, autoT = 0, slow = 0, ratio = renderer.getPixelRatio();
function chase(v, to, max, dt) { const d = to - v; return Math.abs(d) < .5 ? to : v + clamp(d * Math.min(1, dt * 5), -max * dt, max * dt); }
const sideZ = () => lerp(-GAP * .62, -GAP * .85, clamp(-head.z / GAP, 0, 1));
function frame(ms) {
  const now = ms / 1000, raw = now - last, dt = clamp(raw || .016, .001, .05); last = now; worldT += dt; const vr = renderer.xr.isPresenting;
  if (vr) { renderer.xr.updateCamera(cam); if (me.enter && renderer.xr.getFrame()?.getViewerPose(renderer.xr.getReferenceSpace())) { const x = rig.position.x, z = rig.position.z; me.enter = false; cam.getWorldPosition(head); place(x, z, me.yaw); cam.updateWorldMatrix(true, false); } cam.getWorldPosition(head); }
  else { cam.position.set(0, 1.62, 0); cam.rotation.set(me.pitch, me.yaw, 0); head.copy(rig.position); }
  let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - stick.y, r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + stick.x;
  const turning = (keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0); me.yaw += turning * dt * 1.6; if (turning) me.aim = false;
  if (me.aim && st.held && !vr) me.yaw -= me.yaw * Math.min(1, dt * 1.6);
  if (vr) { // left stick walks, right stick turns in steps (and walks forward and back, for one-handed play); without sticks, hold to walk
    const all = [...renderer.xr.getSession().inputSources], sticks = all.filter(s => s.gamepad?.axes.length > 3);
    for (const s of sticks) { const [, , x, y] = s.gamepad.axes, h = ctl[all.indexOf(s)] ?? ctl[0], walks = s.handedness === 'left' && sticks.length > 1; if (Math.abs(y) > .15) f -= y; if (walks) { if (Math.abs(x) > .15) r += x; } else { if (Math.abs(x) < .4) h.turned = false; else if (!h.turned && Math.abs(x) > .7 && Math.abs(x) > Math.abs(y)) { h.turned = true; spin(-Math.sign(x) * Math.PI / 6); rig.updateMatrixWorld(true); } } if (me.end && s.gamepad.buttons[4]?.pressed) again(); }
    if (!sticks.length && st.held && !me.end && ctl.some(h => h.held)) f += 1; if (!sticks.length && !st.held && !canTake() && ctl.some(h => h.held)) f += 1; }
  if (Q.has('auto')) { // a walk for the film: post, cat, home, turn round
    autoT += window.__hold > worldT ? 0 : dt; let to = null, tilt = cat.state && head.z > -GAP - 3 ? -.13 : -.05;
    if (window.__hold > worldT) ; else if (autoT > 1 && !st.held) { if (head.z > 1.3) to = [0, 0]; else if (take()) autoT = 100; }
    else if (st.held && autoT > 100.9) { to = Q.has('nocat') || Q.has('straight') ? (head.z > HZ + .35 ? [0, HZ + .2] : null) : film && !blue.on && !cat.state ? [BALL.x + .7, BALL.z] : head.z > -.8 && !cat.state ? [.3, -3] : !cat.state ? [CAT.x - 1.3, CAT.z - .4] : head.z > -GAP - .5 ? [0, -GAP - 1.2] : head.z > HZ + .35 ? [0, HZ + .2] : null; if (cat.state && cat.t < 2.5) to = null; }
    if (to) { const w = -Math.atan2(to[0] - head.x, head.z - to[1]), a = w - me.yaw; me.yaw += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * (film ? 2.6 : 1.8)); f = Math.abs(a) < .9 ? .8 : .3; }
    else if (cat.state && head.z > -GAP) { const w = Math.atan2(head.x - cat.g.position.x, head.z - cat.g.position.z), a = Math.atan2(Math.sin(w - me.yaw), Math.cos(w - me.yaw)); me.yaw += a * Math.min(1, dt * 3.2); tilt = -.2; }
    else if (head.z < HZ + .5) { const w = me.homeT > 1.5 ? 1.35 : 2.75; me.yaw += clamp(w - me.yaw, -.75 * dt, .75 * dt); tilt = me.homeT > 1.5 ? -.36 : -.1; }
    me.pitch += (tilt - me.pitch) * Math.min(1, dt * 2);
  }
  const l = Math.hypot(f, r); if (l > .05 || drag || turning) { me.used = worldT; endTour(); } if (vr) tour.on = false;
  if (l > .05 && !vr && !Q.has('auto') && !drag && performance.now() - (me.looked || 0) > 900) me.pitch += (-.06 - me.pitch) * Math.min(1, dt * 1.1);
  if (l > .05) { const v = (vr ? 1.6 : 2) * dt * Math.min(1, l) / l; if (vr) cam.getWorldDirection(fwd); else fwd.set(-Math.sin(me.yaw), 0, -Math.cos(me.yaw)); fwd.y = 0; fwd.normalize(); move((fwd.x * f - fwd.z * r) * v, (fwd.z * f + fwd.x * r) * v); }
  // where you stand decides where the wool is
  const o1 = st.F1, o2 = st.F2, dh = Math.hypot(head.x, head.z - HZ);
  if (st.held && st.F2 <= 0) {
    if (head.z > .2) at = 0; else if (head.z > -GAP) at = nearest(head.x, head.z)[0]; else if (landed) at = Math.max(at, landed - 16);
    const want = head.z > .5 ? Math.max(4, Math.round(LEAD - (head.z - .5) * 11)) : at + LEAD; // step back and even the first rows come undone
    if (landed && want < landed - 22) { landed = 0; st.limit = N; st.F1 = Math.min(st.F1, path.length * ACROSS + AIR); }
    if (!landed) {
      if (vr) cam.getWorldDirection(fwd); const yaw = vr ? Math.atan2(-fwd.x, -fwd.z) : Math.atan2(Math.sin(me.yaw), Math.cos(me.yaw)), ahead = Math.abs(yaw) < 1.5;
      if (path.length > want + 1) path.length = Math.max(want, Math.ceil((st.F1 - AIR) / ACROSS)), dirty = true;
      while (path.length < Math.min(want, ROWS) && (ahead || !path.length)) { addRow(clamp(yaw, -1.2, 1.2)); dirty = true; const l = path[path.length - 1]; if (l.z < -GAP - .5 && Math.abs(l.x) < 6.4) { landed = Math.min(ROWS, path.length + 14); while (path.length < landed) addRow(0); st.limit = landed * ACROSS; break; } }
    }
    st.F1 = chase(st.F1, landed ? st.limit + AIR : Math.min(want, path.length) * ACROSS + AIR, 1500, dt);
  }
  const done1 = landed && st.F1 >= st.limit + AIR - 1; if (!done1) me.lock = false; else { if (st.F2 >= st.limit + AIR - 1) me.lock = true; if (head.z > HZ + HD + .8) me.lock = false; st.F2 = chase(st.F2, me.lock ? st.limit + AIR : head.z < -GAP - .3 ? clamp((4.6 - dh) / 2.1, 0, 1) * (st.limit + AIR) : 0, 640, dt); }
  st.rate = (Math.abs(st.F1 - o1) + Math.abs(st.F2 - o2)) / dt; layout(now); knitting(now);
  const onB = st.held && head.z < Z0 && head.z > -GAP - .7, y = onB ? Math.max(deckY(head.z) + .05, head.z > 0 || head.z < -GAP ? 0 : -9) : Math.abs(head.x) < HW && Math.abs(head.z - HZ) < HD ? .13 : ground(head.x, head.z);
  if (!me.pose && (!vr || allowed(head.x, head.z))) rig.position.y = lerp(rig.position.y, y, Math.min(1, dt * 12));
  const show = st.held && st.F2 <= 0 && st.F1 > AIR && !done1; for (const n of needles) { n.visible = show; if (show) { const s = n.userData.s, q = path[Math.min(path.length - 1, front() | 0)], w = Math.sin(now * 11 * s + s) * Math.min(1, st.rate / 200); n.position.set(q.x + Math.cos(q.h) * s * .3, deckY(q.z) + .1, q.z - Math.sin(q.h) * s * .3); n.rotation.set(-.25 + w * .12, q.h, -s * (.95 + w * .14)); } }
  catStep(dt, now); lostStep(dt, now); birdStep(dt, now); blanketStep(); smokeStep(now); steamStep(now); doorStep(dt); windowStep(); thingStep(); pipeStep(); keepViewStep(dt);
  const homeNow = landed && st.F2 >= st.limit + AIR - 1, vinn = () => tour.on ? tour.inn : lost.gust ? clamp(1.6 - Math.max(Math.abs(gw.eye.x) - 1.2, Math.abs(gw.eye.z - HZ) - 1.2), 0, 1) : Math.max(me.inn, smooth(keep.k));
  if (ac) {
    const inn = vinn(), dh = tour.on ? Math.hypot(tour.p.x, tour.p.z - HZ) : keep.k > .6 ? 1.2 : Math.hypot(head.x, head.z - HZ), nearFire = clamp(1.25 - dh / 5, 0, 1), built = landed ? clamp(st.F2 / (st.limit + AIR), 0, 1) : 0, shut = inn * built, cd2 = Math.hypot(head.x - cat.g.position.x, head.z - cat.g.position.z), sits = cat.state && !lost.on && cat.still > .4 && dh < 4 && inn > .3;
    { const g = lost.gust, w = g ? smooth(clamp(g / .8, 0, 1)) * (1 - smooth(clamp((g - 3.6) / 1.9, 0, 1))) : 0; level('wind', lerp(.62 * lerp(1, me.end ? .16 : .24, shut), 1.35, w)); }
    { const k = !st.held ? -1 : homeNow ? me.note : st.F2 > 0 ? 100 + (st.F2 / 290 | 0) : front() / 7 | 0; if (k !== me.note) { if (k > (me.note ?? -1) && k !== 0 && k !== 100) note(k > 99 ? (me.base ?? 0) + k - 100 : me.base = k, k > 99 ? .5 : .55); me.note = k; }
      if (homeNow) { const q = me.homeT < 2.2 ? -1 : (me.homeT - 2.2) / .56 | 0; if (q !== me.coda) { me.coda = q; if (q >= 0 && q < 24) note(q, .42); if (q === 24) { [48, 55, 60, 64, 67, 72].forEach((m, i) => pluck(hz(m), i * .07, .6)); hum([48, 55, 64], .012, 3.2); } } } else me.coda = -1; } level('walls', lerp(5000, 330, Math.sqrt(shut))); level('fire', nearFire * lerp(.3, 1, Math.min(1, inn * 1.6))); level('kettle', clamp(1.3 - dh / 4, 0, 1) * shut); level('purr', sits ? clamp(1.5 / (1 + cd2 * cd2 * .4), .12, 1) : 0);
    level('firePan', sideOf(1.35, HZ - 1.4)); level('purrPan', sideOf(cat.g.position.x, cat.g.position.z));
    const w = l => rig.position.distanceToSquared(l); if (!me.last) me.last = rig.position.clone(); if (w(me.last) > .5) { me.last.copy(rig.position); step(onB ? 'wool' : dh < 2.6 ? 'wood' : 'snow'); }
  }
  if (homeNow && !me.home && ac) [262, 330, 392, 523, cat.state ? 659 : 392].forEach((f, i) => pluck(f, .15 + i * .19)); me.home = homeNow;
  if (homeNow) me.back = true; if (!homeNow) tour.done = false; me.homeT = homeNow ? (me.homeT || 0) + dt : 0; me.end = me.homeT > 6.5; $('#e').className = me.end ? 'on' : ''; if (me.end) $('#e p').textContent = lastLine();
  if (me.end && !tour.done && !then && !vr && !side && !TINY && !still && worldT - (me.used || 0) > 2.5) startTour(); if (!me.end) tour.on = false; if (tour.on) tourStep(dt); if (tour.was !== tour.on) { tour.was = tour.on; document.body.classList.toggle('tour', tour.on); if (st.held) $('#t').style.opacity = tour.on ? 1 : 0; }
  if ((me.end || worldT > .2) && !keep.asked) keepAsk(); keepOffer(); if (keep.open || keep.k > 0) keepStep(dt, vr, l); if (lost.gust && !vr) gustView(l);
  const dusk = me.dusk = lerp(me.dusk || 0, homeNow ? 1 : 0, Math.min(1, dt * (homeNow ? .35 : 1.5))); day.value = lerp(1, .5, dusk); scene.fog.color.copy(HAZE).multiplyScalar(lerp(1, .55, dusk)); skyLight.intensity = lerp(1.45, .85, dusk); sun.intensity = lerp(2.9, 1.1, dusk);
  if (then || veil > 0) { veil = clamp(veil + (then ? dt : -dt) / .5, 0, 1); if (veil === 1 && then) { then(); then = null; } } curtain.visible = veil > 0; curtain.material.uniforms.k.value = smooth(veil);
  if (vr) { const k = tunnel.material.uniforms.k; k.value = lerp(k.value, l > .05 ? .9 : 0, Math.min(1, dt * 7)); tunnel.visible = k.value > .02; }
  const inn = clamp(1.6 - Math.max(Math.abs(head.x) - 1.2, Math.abs(head.z - HZ) - 1.2), 0, 1); me.inn = lerp(me.inn || 0, inn, Math.min(1, dt * 2)); const fov = baseFov + (vr ? 0 : 16 * vinn()); if (!side && Math.abs(cam.fov - fov) > .05 && !vr) { cam.fov = fov; cam.updateProjectionMatrix(); } lamp.color.setRGB(1, lerp(.34, .58, vinn()), lerp(.07, .3, vinn()));
  lamp.intensity = lerp(30, 13, vinn()) * (tour.on ? 1 - .8 * smooth(shutDoor) * clamp(tour.p.z - HZ - HD, 0, 1) * (1 - smooth(clamp(tour.hop * 1.6 - .4, 0, 1))) + .9 * smooth(clamp(tour.hop * 1.6 - .4, 0, 1)) : 1) + Math.sin(now * 7) * .5 + Math.sin(now * 13.7) * .4;
  const a = flakes.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * (.35 + (i % 5) * .07); if (y < -4) y += 13; a.setY(i, y); } a.needsUpdate = true;
  say(me.end || lost.gust ? '' : !st.held ? canTake() ? vr ? 'Pull a trigger to take the loose end' : coarse ? 'Tap to take the loose end' : 'Click, or press E, to take the loose end' : vr ? 'Your house is over there. Left stick walks, right stick turns.' : coarse ? (lost.on ? 'The wind took it. Bring it home. ' : 'Your house is over there. ') + 'Walk to the post. Drag to look.' : (lost.on ? 'The wind took it. Bring it home. ' : 'Your house is over there. ') + 'Walk to the post: W, or arrow up. Drag to look.' : head.z > -.5 && st.F2 === 0 ? 'Now walk home. Your house is becoming your bridge.' : st.F2 >= st.limit + AIR - 1 ? (cat.state ? 'Home, both of you. Your walk is on the blanket.' : 'Home. Your walk is on the blanket. But who is still out there?') : path.length >= ROWS && !landed && at > ROWS - LEAD - 2 ? 'Out of wool. Go back a little and take a shorter way.' : head.z > -GAP && st.held && !landed && at > 12 && at < 44 ? cat.state || !cat.g.visible ? 'It goes where you look. A detour costs more of the house.' : lost.on ? 'It goes where you look. Fetch what you love.' : 'It goes where you look. A detour to the cat costs more of the house.' : landed && st.F2 < 1 && head.z < -GAP ? me.back ? 'Your house is your bridge again.' : 'That was your house. Look back, then go in to the stove.' : landed && head.z < -GAP && st.rate === 0 ? 'Step inside.' : '');
  if (vr) boardStep(dt);
  if (TINY) { sun.intensity *= 1 - .7 * me.inn * clamp(st.F2 > 0 ? st.F2 / (st.limit + AIR) : 1 - st.F1 / N, 0, 1); shadeStep(); }
  if (raw > 0 && raw < .5 && !Q.has('film') && ++seen > 20) { slow = slow * .94 + raw * .06; if (vr && lite && !lean && seen > 150 && slow > .0165) lean = 1; if (seen > 50 && slow > .028) { seen = 0; slow = .016; if (!lite && !Q.has('full')) setLite(); else if (!vr && ratio > 1) { ratio = Math.max(1, ratio - .25); renderer.setPixelRatio(ratio); } } }
  if (near && (sorted === null || tickNo % 6 === 0)) sortStitches();
  const shot = side ? { p: innerWidth < innerHeight ? [-4.4, 6.2, 9.6] : [-13, 3.9, sideZ() + 5.5], at: innerWidth < innerHeight ? [.1, -.2, -GAP * .6] : [1, .5, sideZ() - .8], fov: innerWidth < innerHeight ? 60 : 58 } : film ? window.__shot?.(now, dt) : null; if (side || film) {
    const hugs = cat.state === 1 && cat.t < 2.7, gone = Math.min(.3, Math.hypot(rig.position.x - (walker.px ?? rig.position.x), rig.position.z - (walker.pz ?? rig.position.z))), w = gone > .002, h = Math.max(dt, .001); walker.px = rig.position.x; walker.pz = rig.position.z; walker.visible = !!shot && Math.hypot(shot.p[0] - rig.position.x, shot.p[2] - rig.position.z) > 1.1; walker.position.copy(rig.position); walker.rotation.y = me.yaw; const sw = walker.sw = lerp(walker.sw || 0, w ? 1 : 0, 1 - Math.exp(-dt * 7)), knits = walker.kn = lerp(walker.kn || 0, st.held && st.F2 <= 0 && !hugs ? .25 + .75 * sw : 0, .08), hug = walker.hug = lerp(walker.hug || 0, hugs ? 1 : 0, .1), awe = walker.awe = lerp(walker.awe || 0, st.F2 > 0 && !me.home ? 1 : 0, .05);
    // the step follows the ground covered, not the clock: the standing leg is straight and carries, the other bends at the knee; the hips go over the leg that carries, the shoulders turn against them
    const f = walker.f = (walker.f || 0) + gone * STEP, s1 = Math.sin(f), c1 = Math.cos(f), A = .4 * sw, turn = clamp((me.yaw - (walker.yw ?? me.yaw)) / h, -3, 3); walker.yw = me.yaw; feet.forEach((g, i) => { const d = i ? -1 : 1, lift = Math.max(0, d * Math.cos(f + .35)); g.rotation.x = d * s1 * A + lift * .34 * sw + .02; g.rotation.z = -.035 * c1 * sw; g.shin.rotation.x = -(lift ** 1.4 * 1.0 + .06) * sw; g.position.y = .82 + d * c1 * .012 * sw; });
    const drop = -.9 * (1 - Math.cos(s1 * A)) * 1.1 - .008 * sw; walker.position.y += drop; walker.position.x += Math.cos(me.yaw) * -c1 * .03 * sw; walker.position.z += Math.sin(me.yaw) * c1 * .03 * sw; walker.hips.rotation.set(-.075 * sw - .02 * Math.cos(2 * f) * sw, .1 * s1 * sw, .05 * c1 * sw + .015 * Math.sin(now * .8) * (1 - sw) - turn * .03 * sw);
    hands.forEach((g, i) => { const d = i ? -1 : 1; g.rotation.x = .42 * knits - d * Math.sin(f - .25) * lerp(.5, .12, knits) * sw + .03 * Math.sin(now * 1.6 + i) + awe * .1 + hug * (i ? .1 : .62 + .22 * Math.sin(now * 5)); g.rotation.z = d * (.16 + awe * .12 + .03 * sw * Math.cos(2 * f)); g.fore.rotation.x = lerp(.3 + .16 * sw * (1 - d * s1), 1.05, knits) + knits * .16 * Math.sin(now * 9 + i * 3.14) + hug * .2; }); walker.hips.rotation.x -= hug * .2;
    walker.noddle.rotation.set(.05 * sw + .025 * Math.cos(2 * f + .6) * sw, (1 - sw) * (.42 * Math.sin(now * .9) + .14 * Math.sin(now * 2.1)) - .07 * s1 * sw, -.04 * c1 * sw); if (hug > .01) { const a = Math.atan2(rig.position.x - cat.g.position.x, rig.position.z - cat.g.position.z) - me.yaw; walker.noddle.rotation.y = lerp(walker.noddle.rotation.y, clamp(Math.atan2(Math.sin(a), Math.cos(a)), -1.1, 1.1), hug); walker.noddle.rotation.x += hug * .1; }
    // scarf and bobble hang on springs: they come after the body, and go on a little when it stops
    const wag = walker.wag ??= [0, 0, 0, 0, 0, 0, 0, 0], pull = (i, to, k, c) => { for (let n = 0; n < 2; n++) { wag[i + 1] += ((to - wag[i]) * k - wag[i + 1] * c) * h / 2; wag[i] += wag[i + 1] * h / 2; } return wag[i]; }, go = gone / h, bump = Math.cos(2 * f) * sw;
    walker.tail[0].rotation.set(Math.min(-.02, pull(0, -.07 - Math.min(.34, go * .13) - bump * .13 - .02 * Math.sin(now * 1.7), 60, 5)), 0, pull(2, -c1 * .16 * sw + turn * .2, 50, 4)); walker.tail[1].rotation.set(clamp(wag[0] * .6 - wag[1] * .09, -.7, .12), 0, wag[2] * .5 - wag[3] * .06); walker.pom.rotation.set(pull(4, -.12 * sw - bump * .2, 130, 6), 0, pull(6, -c1 * .2 * sw + turn * .16, 130, 6)); walker.scale.y = 1.12 * (1 + .006 * Math.sin(now * 2.2));
    if (shot) { cam.position.set(...shot.p).sub(rig.position); cam.up.set(0, 1, 0); cam.lookAt(...shot.at); if (cam.fov !== shot.fov) { cam.fov = shot.fov; cam.updateProjectionMatrix(); } shelf.visible = film; }
  }
  tickNo++; if (coarse || lite) { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = tickNo % (lean ? 9 : 3) === 0 || tickNo < 3; }
  if (tour.hop > 0 && tour.on && cat.state) { // once the doors are shut the cat is up on the table, looking out of the window; only drawn there, it never leaves its place by the bed
    const own = lost.on, g = own ? keep.thing : cat.g, p = P.copy(g.position), y = g.rotation.y, h = cat.head.rotation.y, u = tour.hop, ks = g.scale.x; if (own) { g.scale.setScalar(1.5); g.userData.foot.visible = false; } g.position.set(own ? 1.74 : 1.54, lerp(.35, own ? 1.0 : .87, 1 - (1 - u) ** 2), HZ + 1.28); g.rotation.y = .12; cat.head.rotation.y = .1 + .55 * Math.sin(Math.max(0, tour.t - 7) * 1.3); woolMat.emissive.set('#6b3514'); const w = feet.length > 0, wv = walker.visible, wp = w && walker.position.toArray(), wy = walker.rotation.y, t = tour.t;
    if (w) { const hi = smooth(clamp(Math.sin(t * .55 - .4) * 3, 0, 1)); walker.visible = true; walker.position.set(-1.8, lerp(-.62, -.24, u), HZ + 1.6); walker.rotation.y = Math.PI + .3; walker.hips.rotation.set(0, 0, .02 * Math.sin(t)); walker.noddle.rotation.set(.04, .16 * Math.sin(t * .7), .05 * Math.sin(t * 1.1)); hands.forEach((g, i) => { g.rotation.x = i ? .2 : lerp(.2, 2.35, hi); g.rotation.z = (i ? -1 : 1) * lerp(.16, i ? .16 : .3, hi); g.fore.rotation.x = .5; g.fore.rotation.z = i ? 0 : hi * .4 * Math.sin(t * 8); }); } // and you are at the other window
    renderer.render(scene, cam); if (w) { walker.visible = wv; walker.position.fromArray(wp); walker.rotation.y = wy; } woolMat.emissive.set('#000'); g.position.copy(p); g.scale.setScalar(ks); g.rotation.y = y; cat.head.rotation.y = h;
  } else if (tour.on && !cat.state) { // left behind, it sits with its back to us and watches the lit house
    const g = lost.on ? keep.thing : cat.g, y = g.rotation.y, h = cat.head.rotation.y; g.rotation.y = -2.75; cat.head.rotation.y = Math.sin(now * .35) * .18; renderer.render(scene, cam); g.rotation.y = y; cat.head.rotation.y = h;
  } else renderer.render(scene, cam);
  if (!shown) { shown = true; document.body.classList.add('on'); if (!Q.has('mute')) warmUp(); }
}
function size() { if (renderer.xr.isPresenting) return; const w = innerWidth, h = innerHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.fov = baseFov = w < h ? 74 : 58; cam.updateProjectionMatrix(); } addEventListener('resize', size); size();
// read-only numbers for the tests, plus a way to stand somewhere
if (Q.has('lite') || TINY) setLite();
window.__world = { blue, BALL, teal: () => { const q = wool.instanceColor.array, c = C.teal; let n = 0; for (let j = 0; j < N; j++) if (Math.abs(q[j * 3] / c.r - q[j * 3 + 2] / c.b) < .02 && Math.abs(q[j * 3 + 1] / c.g - q[j * 3 + 2] / c.b) < .02) n++; return n; }, reset, firs: () => firs.map(T => [T[0], T[1], T.h, KINDS.indexOf(T.K)]), keepShow, keep, lost, lose: k => { keepShow(k); blow(); landLost(); }, fresh: () => { keepClose(); keep.k = 0; keep.busy = false; const g = keep.thing; if (g) { g.removeFromParent(); things.splice(things.indexOf(g), 1); small_.splice(small_.indexOf(g.userData.im), 1); keep.thing = null; } if (ballOf) ballOf.g.visible = false; Object.assign(lost, { on: false, gust: 0 }); if (lost.home) lost.home.removeFromParent(); lost.home = null; for (const c of cat.g.children) c.visible = true; reset(); }, eyes: (put, turn = 0, nod = 0) => { const was = cam.rotation.clone(); cam.rotation.x += nod; cam.rotation.y += turn; cam.updateMatrixWorld(); const p = cam.position.clone(), a = cam.aspect, f = cam.fov, X = V(1, 0, 0).applyQuaternion(cam.quaternion); cam.aspect = innerWidth / 2 / innerHeight; cam.fov = 84; cam.updateProjectionMatrix(); for (const s of [-1, 1]) { cam.position.copy(p).addScaledVector(X, s * .032); renderer.render(scene, cam); put(s); } cam.position.copy(p); cam.rotation.copy(was); cam.aspect = a; cam.fov = f; cam.updateProjectionMatrix(); renderer.render(scene, cam); }, things: () => things.map(g => g.userData.im.count / g.userData.n), setLite, path: i => path[i] && [path[i].x, path[i].z, path[i].h].map(v => +v.toFixed(2)), triangles: () => { const o = {}; scene.traverse(m => { if (!m.isMesh || !m.visible) return; const n = (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1); const k = [wool, near, far].includes(m) ? 'wool' : trees.includes(m) ? 'trees' : small_.includes(m) ? 'rug, blanket, cat' : m === strand ? 'strand' : 'rest'; o[k] = Math.round((o[k] || 0) + n * (m.castShadow ? 2 : 1)); }); return o; }, N, GAP, HZ, AIR, ROWS, CAT: [CAT.x, CAT.z], state: () => ({ eyeY: head.y, ...st, lite, lean, tiny: TINY, lock: !!me.lock, ac: ac?.state, mix: mixer?.now, end: !!me.end, dusk: me.dusk, board: board.visible && drawn, tunnel: tunnel.visible && tunnel.material.uniforms.k.value, eye: cam.getWorldPosition(new THREE.Vector3()).y, yaw: headYaw(), geos: renderer.info.memory.geometries, pitch: me.pitch, t: worldT, at, landed, rows: path.length, cat: cat.state, catAt: cat.g.position.toArray().map(v => +v.toFixed(2)), catMode: cat.hop ? 'leap' : cat.mode, door: shutDoor, pane, lids: cat.lids.visible, snowIn: (() => { const q = flakes.geometry.attributes.position; let n = 0; for (let i = 0; i < q.count; i++) if (Math.abs(q.getX(i)) < HW && Math.abs(q.getZ(i) - HZ) < HD) n++; return n; })(), x: head.x, y: rig.position.y, z: head.z, hint, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, ratio }), touring: () => tour.on && tour.t, stand: (x, z) => { tour.on = false; me.pose = false; rig.position.set(x, 0, z); me.yaw = 0; me.pitch = 0; }, nearCat: () => { me.pose = true; const g = cat.g; rig.position.set(g.position.x + Math.sin(g.rotation.y + .6) * 1.3, g.position.y - .85, g.position.z + Math.cos(g.rotation.y + .6) * 1.3); me.yaw = g.rotation.y + .6; me.pitch = -.3; }, look: (yaw, pitch) => { tour.on = false; me.aim = false; me.yaw = yaw; me.pitch = pitch; } };
if (Q.has('film')) window.__frame = frame; else renderer.setAnimationLoop(frame); // film: the recorder asks for each frame
