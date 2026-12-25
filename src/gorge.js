// The gorge: basalt columns, but every column is a knitted cable. Strands really twist round each other, columns break off at
// different heights like at a real basalt wall, and the wool lies in folded layers, as rock does. One mesh, one small picture for the colours.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ST = .15, SR = .115, ROWS = 128, WIDE = 8;

// the depth is full of mist that glows a little where the evening gets in. Everything down there fades into the same mist
export const MISTY = `vec3 misty(vec3 p, float t) { float a = sin(p.x * .31 + 1.7 * sin(p.z * .43 + t * .06) + t * .05), b = sin(p.z * .8 - p.x * .22 + 1.3 * sin(p.x * .5 - t * .07)); return mix(vec3(.225, .165, .27), vec3(.62, .35, .30), clamp(.45 + .3 * a + .2 * b, 0., 1.)); }`;

// layers from the top down: [rows, wool, second wool, motif]
const LAYERS = [[9, '#6f7d93'], [2, '#d6c8ae', '#6f7d93', 1], [14, '#4c6c80', '#557689', 3], [1, '#d9a552'], [3, '#94525c'], [13, '#74506a', '#7e5972', 3], [2, '#d6c8ae', '#a45c4e', 2], [10, '#5b5a86'], [1, '#7fa39a'], [15, '#41728a', '#4a7d93', 3], [2, '#c98a4e', '#8c4a55', 1], [16, '#5f4c7c', '#69568a', 3], [40, '#4b4f80']];
function layers() {
  const d = new Uint8Array(ROWS * WIDE * 4), c = new THREE.Color(); let r = 0; for (const [n, a, b, m] of LAYERS) for (let k = 0; k < n && r < ROWS; k++, r++) for (let x = 0; x < WIDE; x++) {
    const on = m === 1 ? (x + k) % 2 : m === 2 ? (k === (n >> 1) ? x % 4 !== 1 : x % 4 === 3) : m === 3 ? k % 4 === 1 && x % 4 === (k >> 2) % 2 * 2 : 0; c.set(on ? b : a).convertLinearToSRGB(); c.set(on ? b : a); const i = ((ROWS - 1 - r) * WIDE + x) * 4; d[i] = c.r ** (1 / 2.2) * 255; d[i + 1] = c.g ** (1 / 2.2) * 255; d[i + 2] = c.b ** (1 / 2.2) * 255; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, WIDE, ROWS); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

export function gorge({ scene, day, now, edges, ground, hash, noise, GAP, coarse, pillars, reach = 56 }) {
  const P = [], Nn = [], U = [], A = [], I = [], seg = coarse ? 4 : 6, step = coarse ? .36 : .2, DEEP = -11.6;
  const fold = (x, z) => 2.4 * noise(x * .11 + 3, z < -GAP / 2 ? 2 : 7) + .5 * noise(x * .43, z < -GAP / 2 ? 5 : 11); // how the layers were bent
  // one strand: at(y) gives [place, sideways, outwards], from y0 down to y1, r thick; ends are drawn together like a finger of a glove
  let slip = 0;
  function strand(y0, y1, r, frame, at, dark = 0, big = 1, shut = 3, calm = 1) {
    if (y1 < -10.4) { y1 = -11; shut &= 1; } const ends = coarse ? [0, .4] : [0, .12, .5], L = y0 - y1, m = Math.max(1, Math.round((L - r * 2) / (step * big * calm))), Y = []; for (const e of ends) if (shut & 1) Y.push(y0 - r * e); for (let i = 0; i <= m; i++) Y.push(lerp(shut & 1 ? y0 - r : y0, shut & 2 ? y1 + r : y1, i / m)); if (shut & 2) for (let i = ends.length; i--;) Y.push(y1 + r * ends[i]); // more points only where it bends
    const n = Y.length - 1, o = P.length / 3, sg = big > 1.5 ? 3 : seg;
    for (let i = 0; i <= n; i++) { const y = Y[i], [s, out, cx, cz, tx, tz, nx, nz] = at(y, frame), e = Math.min(shut & 1 ? (y0 - y) / r : 9, shut & 2 ? (y - y1) / r : 9), q = r * (e < 1 ? Math.sqrt(Math.max(.02, 1 - (1 - e) ** 2)) : 1), cap = e < 1 ? 1 - e : 0, up = (y0 - y) < (y - y1) ? cap : -cap; const lay = fold(cx + tx * s, cz);
      for (let k = 0; k <= sg; k++) { const a = (k / sg - .5) * 3.7, sa = Math.sin(a), ca = Math.cos(a), S = s + sa * q, O = out + ca * q * .92, l = Math.hypot(1, up); P.push(cx + tx * S + nx * O, y, cz + tz * S + nz * O); Nn.push((tx * sa + nx * ca) / l, up / l, (tz * sa + nz * ca) / l);
        U.push(a * r / ST, (y - 1.9 + lay + slip) / SR); A.push(clamp((.42 + .58 * Math.max(0, ca)) * (1 - dark), 0, 1)); } }
    for (let i = 0; i < n; i++) for (let k = 0; k < sg; k++) { const a = o + i * (sg + 1) + k, b = a + sg + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  }
  const caps = [], cap = (x, y, z, r, d) => caps.push([x, y, z, r, d]);
  // columns along one side. s: 1 the near wall, -1 the far one
  function wall(far) {
    const s = far ? -1 : 1, edge = x => (edges(x - .7)[far] + edges(x)[far] + edges(x + .7)[far]) / 3, salt = far ? 31 : 77; let x = -reach, c = 0, last = -1;
    while (x < reach) {
      const away = Math.abs(x), big = away > 26 ? 2.6 : away > 15 ? 1.5 : 1, H = k => hash(c * 1.7 + salt, k), w = (.8 + H(1) * .75) * (big > 2 ? 2.2 : big), D0 = (edge(x + .8) - edge(x)) / .8, run = w / Math.hypot(1, D0), X = x + run / 2; x += run; c++;
      const z = edge(X), dz = (edge(X + .4) - edge(X - .4)) / .8, l = Math.hypot(1, dz), tx = s / l, tz = s * dz / l, nx = s * dz / l, nz = -s / l; // out of the wall, into the gap
      const at = (u, q) => ground(X + tx * u - nx * q, z + tz * u - nz * q), mid0 = at(0, .6), solid = (u, q) => { const v = at(u, q); return v < mid0 - .9 ? 9 : v; }, lie = u => big > 1 ? Math.min(mid0 + .5, solid(u, .6), solid(u, 1.3)) : at(u, .6), /* far away the columns are wide and the snow has big faces: more places are asked, but not those in the gap round a bend */ top = Math.min(...(big > 1 ? [-.75, -.5, -.25, 0, .25, .5, .75] : [-.5, 0, .5]).map(u => lie(u * w))) - .2, f = [X, z, tx, tz, nx, nz], mid = away < 3.4; let kind = H(2) < .4 ? 0 : H(2) < .68 ? 1 : H(2) < .86 ? 2 : 3; if (kind === last) kind = (kind + 1) % 4; last = kind; slip = (H(30) - .5) * .5 + (H(31) < .16 ? .8 : 0);
      const column = (y0, y1, o, W, dark, kind) => { const ph = H(5) * 6.28, per = (kind === 1 ? 3.3 : 2.3) * (.85 + H(6) * .4) * Math.max(1, W * .9), g = 6.283 / per, put = (S, O) => [S, O, ...f];
        if (kind === 0) for (const k of [0, 1]) strand(y0 - k * .1, y1 + H(7 + k) * .5, W * .31, f, y => { const a = Math.sin(y * g + ph + k * 3.1416); return put(W * .27 * a / Math.sqrt(.3 + .7 * a * a), o + W * .17 * Math.cos(y * g + ph + k * 3.1416)); }, dark, big);
        else if (kind === 1) for (const k of [0, 1, 2]) strand(y0 - k * .07, y1 + H(7 + k) * .6, W * .25, f, y => { const t = y * g + ph + k * 2.0944; return put(W * .33 * Math.sin(t), o + W * .13 * Math.sin(2 * t)); }, dark, big);
        else if (kind === 2) for (const k of [-1, 0, 1]) strand(y0 - Math.abs(k) * .08, y1 + H(9 + k) * .7, W * .2, f, y => put(W * (.32 * k + .12 * Math.sin(y * g + ph)), o + (k ? 0 : .05)), dark, big, 3, 1.5);
        else for (const k of [-1, 1]) strand(y0, y1 + H(9 + k) * .4, W * .26, f, () => put(W * .25 * k, o - .04), dark, big, 3, 4); };
      column(top, DEEP, -.2 + H(3) * .16, w * 1.08, .1, kind); { const o = P.length / 3; for (const low of [0, 1]) for (const S of [-.62, .62]) { const y = low ? DEEP : big > 1 ? top + .12 : lie(S * w) - .03; P.push(X + tx * S * w - nx * .42, y, z + tz * S * w - nz * .42); Nn.push(nx, 0, nz); U.push(S * w / ST, (y - 1.9 + fold(X, z) + slip) / SR); A.push(.16); } I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
      if (big > 2) continue; const q = H(11), low = mid ? 3 : 0;
      if (q < .36) { const y = top - 1.1 - low - H(12) * 4.6, o = .5 + H(13) * .42, W = w * (.85 + H(14) * .3); column(y, DEEP, o - .12, W, 0, (kind + 1 + (H(15) * 2 | 0)) % 4); cap(X + nx * (o - .1), y, z + nz * (o - .1), W * .56, far); // a broken column with snow on it
        if (H(16) < .5) { const y2 = y - 1.2 - H(17) * 2, o2 = o + .55, W2 = W * .8, ff = f.slice(); f[0] += tx * w * .4; f[1] += tz * w * .4; column(y2, DEEP, o2, W2, 0, kind); cap(f[0] + nx * o2, y2, f[1] + nz * o2, W2 * .56, far); f.splice(0, 6, ...ff); } }
      else if (q < .6 && !mid) { const y = top - 1.3 - H(12) * 4.2; column(top - .15, y, .2 + H(13) * .2, w * .9, 0, (kind + 1) % 4); // it hangs from above and has come off below: loose ends
        if (!coarse || H(18) < .5) for (let k = 0; k < 2; k++) { const L = .8 + H(19 + k) * 1.7, a0 = H(22 + k) * 6, S0 = (k - .5) * w * .4; strand(y + .5, y - L, .034, f, v => { const t = clamp((y + .5 - v) / (L + .5), 0, 1); return [S0 + Math.sin(t * 7 + a0) * .13 * t, .42 + Math.cos(t * 6 + a0) * .11 * t, ...f]; }, 0, .7); } }
    }
  }
  wall(0); wall(1);
  const geo = () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('ao', new THREE.Float32BufferAttribute(A, 1)); g.setIndex(I.slice()); for (const a of [P, Nn, U, A, I]) a.length = 0; return g; };
  const mat = new THREE.MeshLambertMaterial({ map: layers() }); mat.onBeforeCompile = s => { s.uniforms.day = day; s.uniforms.now = now;
    s.vertexShader = 'attribute float ao; varying float vA; varying vec3 kP;\n' + s.vertexShader.replace('#include <uv_vertex>', `vMapUv = uv * vec2(${(1 / WIDE).toFixed(4)}, ${(1 / ROWS).toFixed(6)}); vA = ao;`).replace('#include <project_vertex>', '#include <project_vertex>\nkP = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = `uniform float day, now; varying float vA; varying vec3 kP; ${MISTY}\n` + s.fragmentShader.replace('#include <color_fragment>', `
      { vec2 p = vMapUv * vec2(${WIDE}., ${ROWS}.); vec2 w = fwidth(p); float f = 1. - smoothstep(.3, .85, max(w.x, w.y)); float x = abs(fract(p.x) - .5), v = fract(p.y - x * 1.1), st = sqrt(sin(3.1416 * v)) * smoothstep(0., .13, x) * smoothstep(.5, .37, x); diffuseColor.rgb *= vA * mix(.86, .42 + .72 * st, f); }`)
      .replace('#include <opaque_fragment>', `{ float far = smoothstep(4.5, 15., length(vViewPosition)), l = dot(outgoingLight, vec3(.3, .55, .15)); outgoingLight = mix(outgoingLight, mix(vec3(l), vec3(.30, .245, .33) * day, .62), far * .42); /* what is far away steps back, so that the thread and the animal stand out */ float h = smoothstep(-1.5, -10.6, kP.y); outgoingLight = mix(outgoingLight, misty(kP, now) * day, h * (.35 + .65 * h)); }\n#include <opaque_fragment>`); };
  const m = new THREE.Mesh(geo(), mat); m.receiveShadow = true; m.frustumCulled = false; scene.add(m);
  // the rocks in the gap are thick ropes
  for (const [x, z, top, rad] of pillars) { slip = hash(x, 9) * 3; const n = 5, tw = (hash(x, z) < .5 ? -1 : 1) * .46, a0 = hash(z, x) * 6; for (let k = 0; k < n; k++) { const f = []; strand(top - .1, -11, rad * .6, f, y => { const R = rad * (.52 + (top - y) * .04), a = a0 + k / n * 6.283 + (top - y) * tw, c = Math.cos(a), s = Math.sin(a); return [0, R, x, z, -s, c, c, s]; }, 0, 1, 1); } }
  const ropes = new THREE.Mesh(geo(), mat); ropes.receiveShadow = true; ropes.castShadow = !coarse; ropes.frustumCulled = false; scene.add(ropes);
  // the mist itself: one sheet, drifting slowly
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2 * reach + 30, GAP + 14).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ fog: false, uniforms: { day, now }, vertexShader: 'varying vec3 p; void main() { vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform float day, now; varying vec3 p; ${MISTY}\nvoid main() { gl_FragColor = vec4(misty(p, now) * day, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); sheet.position.set(0, -10.8, -GAP / 2); scene.add(sheet);
  // snow on the broken columns
  const one = new THREE.LatheGeometry([[.74, -.3], [1.02, -.24], [1.08, -.08], [.96, .08], [.6, .2], [0, .25]].map(([r, y]) => new THREE.Vector2(r, y)), coarse ? 8 : 12);
  return { mesh: m, ropes, snow: mergeGeometries(caps.map(([x, y, z, r, d]) => one.clone().applyMatrix4(new THREE.Matrix4().makeRotationY(x * 3).scale(new THREE.Vector3(r, .55 + r * .5, r * .9)).setPosition(x, y + .03, z)))) , count: m.geometry.index.count / 3 };
}
