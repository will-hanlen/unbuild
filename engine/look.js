// A quick look at a form: plates, sticks and cloth in, an answer in seconds. For finding out what is worth more work, NOT for calling anything safe.
// form (mm, y is up):
//   plates { name: { at: [corners in order, no inward corners], kind } }   sticks { name: { at: [p, q], kind } }   covers { name: { at: [corners] } }: cloth or light boards, they only pass their load on
//   kinds  { kind: { skin: mm of plywood on each side, deep: mm over all, web: share of the stiffness across, along: direction of the webs } or { size: [wide, high] }, kg, floor: true for people on it and no wind }
//   lock: what one meter of seam does, joint: what one stick joint does, foot: what a meter of foot or one stick foot does. Defaults below, each can be changed in part
//   locks  { 'kind|kind', in the order of the alphabet: what differs in seams between these two }
//   seam(a, b, way of the line): what differs in this one seam, for example by the number of its keys
//   apart(a, b): [the ways from plate a to plate b in which nothing holds them when they are pulled straight apart], as with plain pins
// It finds by itself where edges touch, where sticks meet, and what stands on the ground (y < 1).
// COUNTED: bending of plates and sticks; joints with play that only then push back; storms from eight sides that press and that lift, snow all over and on one half, with safety on them; a lean of 1 in 200; sticks that buckle.
// NOT COUNTED: plates and whole shells that buckle, holes and cuts in the wood, friction, creep, people who climb, pieces that collide, how anything is put together. Joint strengths are guesses until somebody has drawn the joint.
import { System } from './rest.js';
import { delaunay } from './delaunay.js';
import { dot, sub, plus, mul, cross, len, unit, mean, triangle, turned, beam as stick } from './wood.js';
const beam = (p, q, k) => stick(p, q, { E: ES, G: GS, ...k });
// Every number here is explained in memory/numbers.md under the same name
export const WOOD = { E: 8500, G: 620, NU: 0.1, ES: 11000, GS: 690, BEND: 14, PRESS: 9, SKIN: 12 }; // N/mm2: birch plywood with half its plies each way; spruce sticks: stiffness, and what bending and pressing may use; what a skin may use
export const LOCK = { play: 0.3, pull: [15, 13.5], push: [15, 33], slide: [15, 9], out: [10, 3.2], both: true }; // kN a mm and kN, for one meter. both: grips at both skins, so the seam also bends; false: a hinge
export const JOINT = { play: 1, hold: [5, 6], turn: null }; // one stick joint, every way. turn: [kNm a radian, kNm], null: a hinge
export const FOOT = { play: 0.3, down: [100, 200], up: [15, 10], side: [20, 10] };
export const WEATHER = { Q: 0.7, OWN: 0.35, SNOW: 1.2 }; // kN/m2 without safety: peak wind at 3 m; skin and wool on the frame; snow on the roof
export const CP = [[0, 1], [20, 0.7], [40, -0.1], [75, -1.1], [100, -0.7], [120, -0.5], [180, -0.5]]; // wind pressure on a wall, by degrees away from the wind: that of a round drum
const { E, G, NU, ES, GS, BEND, PRESS, SKIN } = WOOD, { Q, OWN, SNOW } = WEATHER, { PI, abs, atan2, ceil, cos, hypot, max, min, sin, sqrt } = Math;
export const LOADS = [0, 45, 90, 135, 180, 225, 270, 315].flatMap(w => [`presses ${w}`, `lifts ${w}`]).concat('snow 0', 'half 0', 'half 90');
// where a line of springs is held, as parts of its length, each with the same share. Pairs of points at the places of Gauss: they give way to a turn exactly as a line of springs does, two of them already. One point in the middle would be a hinge. old: as in Python
const spots = (L, fine, old) => { if (old) { const m = max(1, even(L / fine)); return Array.from({ length: m }, (_, h) => (h + 0.5) / m); } const n = max(1, Math.round(L / 2 / min(fine, 280))), g = 0.5 / sqrt(3); return Array.from({ length: 2 * n }, (_, h) => ((h >> 1) + 0.5 + (h % 2 ? g : -g)) / n); };
const even = v => { const r = Math.round(v); return abs(v % 1) === 0.5 && r % 2 ? r - 1 : r; }; // halves go to the even number, as in Python
export const cp = t => { const a = abs((((t * 180 / PI + 180) % 360) + 360) % 360 - 180); let k = 1; while (k < CP.length - 1 && a > CP[k][0]) k++; const [x, y] = CP[k - 1], [u, v] = CP[k]; return y + (v - y) * min(1, max(0, (a - x) / (u - x))); };
const normal = q => { let n = [0, 0, 0]; const c = q[0]; for (let k = 1; k + 1 < q.length; k++) n = plus(n, cross(sub(q[k], c), sub(q[k + 1], c))); return unit(n); };
// where two straight lines come closest: parts of the way along both, distance
function near(p, q, r, s) { const d1 = sub(q, p), d2 = sub(s, r), w = sub(p, r), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, w), c = dot(d1, w), b = dot(d1, d2), m = a * e - b * b, clip = v => min(1, max(0, v)); let u = m > 1e-9 * a * e ? clip((b * f - c * e) / m) : 0; const v = clip((b * u + f) / e); u = clip((b * v - c) / a); return [u, v, len(sub(plus(p, d1, u), plus(r, d2, v)))]; }

export class Look {
  // fine: size of the net, mm. gone: names of pieces left out. wasm: bytes of numbers.wasm. nets: triangles by plate, old: stiffer triangles and a lighter skin, both only for comparing with the Python program
  constructor(form, { fine = 200, gone = [], wasm, nets, old } = {}) {
    const t0 = performance.now(), keep = D => Object.fromEntries(Object.entries(form[D] ?? {}).filter(([i]) => !gone.includes(i)).map(([i, v]) => [i, { ...v, k: form.kinds?.[v.kind] ?? {} }])); Object.assign(this, { form, fine, nets, old, P: keep('plates'), S: keep('sticks'), C: keep('covers'), lock: { ...LOCK, ...form.lock }, joint: { ...JOINT, ...form.joint }, foot: { ...FOOT, ...form.foot }, X: [], of: {}, parts: [], rows: [], warn: [], kg: {}, areas: [], wasm });
    const all = [this.P, this.S, this.C].flatMap(D => Object.values(D).flatMap(v => v.at)); if (!all.length) throw new Error('no pieces'); const lo = [0, 1, 2].map(k => min(...all.map(p => p[k]))), hi = [0, 1, 2].map(k => max(...all.map(p => p[k]))); this.mid = form.inside ?? [(lo[0] + hi[0]) / 2, lo[1] + 0.3 * (hi[1] - lo[1]), (lo[2] + hi[2]) / 2];
    this.plates(); this.sticks(); this.seams(); this.stickJoints(); this.covers(); if (!this.rows.length) throw new Error('nothing touches anything: are edges that should meet within 1 mm?');
    const B = []; for (const { n } of this.parts) for (const a of n) for (const b of n) if (a < b) B.push(a, b); for (const { ends } of this.rows) for (const [a] of ends) for (const [b] of ends) if (a < b) B.push(a, b);
    const s = this.sys = new System(this.X.length, B, wasm, this.X); for (const { n, K } of this.parts) s.add(n.flatMap(a => [0, 1, 2, 3, 4, 5].map(q => 6 * a + q)), K); for (let c = 0; c < s.n; c++) s.K0[s.p[c]] += 1e-4;
    const m = this.rows.length, ptr = new Int32Array(m + 1); this.rows.forEach((r, k) => ptr[k + 1] = ptr[k] + 6 * r.ends.length); const idx = new Int32Array(ptr[m]), val = new Float64Array(ptr[m]), lim = new Float64Array(6 * m);
    this.rows.forEach((r, k) => { lim.set(r.lim, 6 * k); let at = ptr[k]; for (const [n, w, arm] of r.ends) { const v = r.turn ? [0, 0, 0, ...r.way] : [...r.way, ...cross(arm, r.way)]; for (let q = 0; q < 6; q++) { idx[at] = 6 * n + q; val[at++] = w * v[q]; } } }); s.springs(ptr, idx, val, lim); this.took = performance.now() - t0;
  }
  node(p, i) { this.X.push(p); (this.of[i] ??= []).push(this.X.length - 1); return this.X.length - 1; }
  plates() {
    const { fine } = this; for (const [i, v] of Object.entries(this.P)) {
      const q = v.at, k = v.k, c = mean(q); let nr = normal(q); if (dot(nr, sub(c, this.mid)) < 0) nr = mul(nr, -1); const off = max(...q.map(p => abs(dot(sub(p, c), nr)))), x = unit(sub(q[1], q[0])), y = cross(nr, x); v.n = nr; v.c = c; if (off > 5) this.warn.push(`${i}: corners are ${off.toFixed(0)} mm out of one plane`);
      const xy = q.map(p => [dot(sub(p, c), x), dot(sub(p, c), y)]), pts = []; v.edges = []; xy.forEach((p, a) => { const r = xy[(a + 1) % xy.length], m = max(1, ceil(hypot(r[0] - p[0], r[1] - p[1]) / fine - 0.01)); for (let e = 0; e < m; e++) pts.push([p[0] + (r[0] - p[0]) * e / m, p[1] + (r[1] - p[1]) * e / m]); v.edges.push([q[a], q[(a + 1) % q.length]]); }); const rim = pts.length;
      const lo = [0, 1].map(a => min(...xy.map(p => p[a]))), hi = [0, 1].map(a => max(...xy.map(p => p[a]))), o = Math.sign(xy.reduce((s, p, a) => { const r = xy[(a + 1) % xy.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0)), grid = a => { const m = max(2, even((hi[a] - lo[a]) / fine) + 1); return Array.from({ length: m }, (_, e) => lo[a] + (hi[a] - lo[a]) * e / (m - 1)); };
      for (const a of grid(0)) for (const b of grid(1)) if (xy.every((p, e) => { const r = xy[(e + 1) % xy.length]; return o * ((r[0] - p[0]) * (b - p[1]) - (r[1] - p[1]) * (a - p[0])) / hypot(r[0] - p[0], r[1] - p[1]) > 0.4 * fine; })) pts.push([a, b]);
      const T = this.nets?.[i] ?? delaunay(pts).filter(([a, b, d]) => abs((pts[b][0] - pts[a][0]) * (pts[d][1] - pts[a][1]) - (pts[b][1] - pts[a][1]) * (pts[d][0] - pts[a][0])) > 1e-3 * fine ** 2), ids = pts.map(p => this.node(plus(plus(c, x, p[0]), y, p[1]), i)); v.rim = ids.slice(0, rim);
      const H = (k.deep - k.skin) / 2, al = k.along ?? sub(q[q.length - 1], q[0]), g = atan2(dot(al, y), dot(al, x)), a = cos(g), b = sin(g), Z = [[a * a, b * b, a * b], [b * b, a * a, -a * b], [-2 * a * b, 2 * a * b, a * a - b * b]], e1 = 0.9, e2 = 0.9 * (k.web ?? 0.3), m = sqrt(e1 * e2), w = 1 - NU * NU, to = M => Z[0].map((_, r) => Z[0].map((_, s) => { let t = 0; for (let p = 0; p < 3; p++) for (let u = 0; u < 3; u++) t += Z[p][r] * M[p][u] * Z[u][s]; return t; })), tk = k.solid ? k.deep : 2 * k.skin;
      const f = k.solid ? k.deep ** 3 / 12 / w : 2 * k.skin * H * H / w, D = to(k.solid ? [[E * f, NU * E * f, 0], [NU * E * f, E * f, 0], [0, 0, G * w * f]] : [[e1 * E * f, m * NU * E * f, 0], [m * NU * E * f, e2 * E * f, 0], [0, 0, m * G * w * f]]), C = to([[E / w * tk, NU * E / w * tk, 0], [NU * E / w * tk, E / w * tk, 0], [0, 0, G * tk]]), R = [x, y, nr]; let area = 0; v.tri = [];
      for (const t of T) { const e = triangle(t.map(a => pts[a]), C, D, this.old), n = t.map(a => ids[a]); this.parts.push({ n, K: turned(e.K, 18, R) }); v.tri.push({ n, b: e.b, c: e.c, A: e.A }); area += e.A / 1e6; this.areas.push({ n, a: e.A / 1e6, nr, g: mean(n.map(a => this.X[a])), floor: k.floor, bare: k.bare }); }
      v.C = C; v.R = R; v.Z = Z; v.area = area; this.kg[i] = k.kg ?? area * (tk * 0.68 + (k.solid ? 0 : 1.6)); // 680 kg/m3, webs and fill about 1.6 kg a m2
    } }
  sticks() {
    const N = Object.entries(this.S), { fine } = this; this.meet = []; for (const [, v] of N) { v.cuts = new Set([0, 1]); v.L = len(sub(v.at[1], v.at[0])); v.wide = max(...v.k.size); }
    N.forEach(([i, v], a) => { for (const [j, w] of N.slice(a + 1)) { if ([0, 1, 2].some(k => max(min(w.at[0][k], w.at[1][k]) - max(v.at[0][k], v.at[1][k]), min(v.at[0][k], v.at[1][k]) - max(w.at[0][k], w.at[1][k])) > v.wide + w.wide)) continue; const [e, f, d] = near(...v.at, ...w.at), r = u => +u.toFixed(5); if (d < (v.wide + w.wide) / 2 + 5) { v.cuts.add(r(e)); w.cuts.add(r(f)); this.meet.push([i, r(e), j, r(f)]); } } });
    for (const [i, v] of N) { const [p, q] = v.at, c = [0]; for (const e of [...v.cuts].sort((a, b) => a - b)) { const a = c[c.length - 1]; if (e - a > 20 / v.L) { const m = ceil((e - a) * v.L / (3 * fine)); for (let h = 0; h < m; h++) c.push(a + (e - a) * (h + 1) / m); } else if (e === 1) c[c.length - 1] = 1; }
      const ids = c.map(e => this.node(plus(p, sub(q, p), e), i)); v.beams = []; for (let a = 0; a + 1 < ids.length; a++) { const b = beam(this.X[ids[a]], this.X[ids[a + 1]], v.k), n = [ids[a], ids[a + 1]]; this.parts.push({ n, K: b.K }); v.beams.push({ n, ...b }); } this.kg[i] = v.k.kg ?? v.k.size[0] * v.k.size[1] * v.L * 450e-9; }
  }
  // ends: [node, share, arm from the node], first those of a (+), then of b (-)
  row(ends, way, lim, key, turn) { if (key[0] === 'seam') for (const d of this.form.apart?.(key[1], key[2]) ?? []) { const s = dot(way, d); if (abs(s) > 0.9) { lim = [...lim]; lim[s > 0 ? 3 : 0] = 1e4; } } this.rows.push({ ends, way, lim, key, turn }); }
  // a point near a plate's edge hangs between the two nodes it lies between; on a stick on the nearest node
  hang(i, x, sign) {
    const plate = i in this.P, n = plate ? this.P[i].rim : this.of[i], X = n.map(a => this.X[a]), d = X.map(p => len(sub(p, x))); let a = 0; d.forEach((v, k) => v < d[a] - 1e-6 && (a = k));
    if (plate && d[a] > 1) { let best = 5, at; d.forEach((v, k) => { const l = (k + 1) % n.length, more = v + d[l] - len(sub(X[k], X[l])); if (more < best - 1e-6) { best = more; at = [k, l]; } }); if (at) { const [k, l] = at, t = d[k] + d[l]; return [[n[k], sign * d[l] / t, [0, 0, 0]], [n[l], sign * d[k] / t, [0, 0, 0]]]; } }
    return [[n[a], sign, sub(x, X[a])]];
  }
  seams() {
    const { fine, foot: F } = this, list = Object.entries(this.P).flatMap(([i, v]) => v.edges.map(([p, q]) => ({ i, p, q }))), tol = this.form.near ?? 1, two = (d, m) => [d[0] * 1e3 * m, d[1] * 1e3 * m], shift = (l, z) => l.map(([n, w, r]) => [n, w, plus(r, z)]); this.length = {};
    list.forEach(({ i, p, q }, a) => { const u = unit(sub(q, p)), L = len(sub(q, p)), v = this.P[i], H = v.k.deep / 2;
      if (max(p[1], q[1]) < 1) { const at = spots(L, fine, this.old), m = at.length, g = L / 1e3 / m / 2, dn = two(F.down, g), up = two(F.up, g), sd = two(F.side, g); for (let h = 0; h < m; h++) for (const z of [-H, H]) { const e = shift(this.hang(i, plus(p, sub(q, p), at[h]), 1), mul(v.n, z)), key = ['foot', i, 'ground', a, h]; this.row(e, [0, 1, 0], [F.play, ...up, 0, ...dn], key); this.row(e, [1, 0, 0], [F.play, ...sd, F.play, ...sd], key); this.row(e, [0, 0, 1], [F.play, ...sd, F.play, ...sd], key); } return; }
      for (let b = a + 1; b < list.length; b++) { const { i: j, p: r, q: t } = list[b]; if (i === j || [0, 1, 2].some(k => min(r[k], t[k]) > max(p[k], q[k]) + tol || max(r[k], t[k]) < min(p[k], q[k]) - tol) || abs(dot(unit(sub(t, r)), u)) < 1 - 1e-4 || len(cross(sub(r, p), u)) > tol) continue;
        const x0 = dot(sub(r, p), u), x1 = dot(sub(t, p), u), lo = max(0, min(x0, x1)), hi = min(L, max(x0, x1)); if (hi - lo < 20) continue; const w = this.P[j], K = { ...this.lock, ...this.form.locks?.[[v.kind ?? '', w.kind ?? ''].sort().join('|')], ...this.form.seam?.(i, j, u) }, nb = dot(w.n, v.n) >= -0.2 ? w.n : mul(w.n, -1), nm = unit(plus(v.n, nb)), h_ = K.both ? min(H, w.k.deep / 2) : 0; let o = cross(u, nm); if (dot(o, sub(w.c, v.c)) <= 0) o = mul(o, -1);
        const at = spots(hi - lo, fine, this.old), m = at.length, zs = K.both ? [-h_, h_] : [0], name = [v.kind ?? '', w.kind ?? ''].sort().join(' | '), g = (hi - lo) / 1e3 / m / zs.length, push = two(K.push, g), pull = two(K.pull, g), sl = two(K.slide, g), ou = two(K.out, g), y = K.play; this.length[name] = (this.length[name] ?? 0) + (hi - lo) / 1e3; // a goes toward b: pressed
        for (let h = 0; h < m; h++) for (const z of zs) { const x = plus(p, u, lo + (hi - lo) * at[h]), e = shift([...this.hang(i, x, 1), ...this.hang(j, x, -1)], mul(nm, z)), key = ['seam', i, j, b, h + (z > 0 ? '+' : '-')]; this.row(e, o, [y, ...push, y, ...pull], key); this.row(e, u, [y, ...sl, y, ...sl], key); this.row(e, nm, [y, ...ou, y, ...ou], key); } } });
  }
  stickJoints() {
    const { joint: J, foot: F } = this, two = (d, k = 1e3) => [d[0] * k, d[1] * k], A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], tie = (i, x, j, y, name) => { const e = [...this.hang(i, x, 1), ...this.hang(j, y, -1)], { R } = beam(...this.S[i].at, this.S[i].k), h = two(J.hold); for (const w of R) { this.row(e, w, [J.play, ...h, J.play, ...h], ['joint', i, j, name, 0]); if (J.turn) this.row(e, w, [0, ...two(J.turn, 1e6), 0, ...two(J.turn, 1e6)], ['joint turns', i, j, name, 0], true); } };
    this.meet.forEach(([i, e, j, f], n) => { const [p, q] = this.S[i].at, [r, t] = this.S[j].at; tie(i, plus(p, sub(q, p), e), j, plus(r, sub(t, r), f), n); });
    for (const [i, v] of Object.entries(this.S)) v.at.forEach((x, h) => { if (x[1] < 1) { const e = this.hang(i, x, 1), key = ['foot', i, 'ground', h, 0], sd = two(F.side); this.row(e, A[1], [F.play, ...two(F.up), 0, ...two(F.down)], key); for (const g of [0, 2]) this.row(e, A[g], [F.play, ...sd, F.play, ...sd], key); }
      for (const [j, w] of Object.entries(this.P)) { const d = min(...this.of[j].map(a => len(sub(this.X[a], x)))); if (abs(dot(sub(x, w.c), w.n)) < v.wide + w.k.deep && d < 150 && min(...w.edges.map(([p, q]) => { const u = unit(sub(q, p)), t = dot(sub(x, p), u); return t >= 0 && t <= len(sub(q, p)) ? len(cross(sub(x, p), u)) : 1e9; })) < v.wide + 30) tie(i, x, j, x, 'p' + h); } });
  }
  covers() {
    const on = Object.keys(this.S).flatMap(i => this.of[i]), W = on.length ? on : this.X.map((_, k) => k); const Z = 500, at = new Map(), cell = p => p.map(v => Math.floor(v / Z)); for (const n of W) { const k = cell(this.X[n]).join(); (at.get(k) ?? at.set(k, []).get(k)).push(n); }
    const near1 = g => { const c = cell(g); let best = W[0], d = Infinity; for (let r = 0; r < 200 && d > (r - 1) * Z; r++) for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) { if (max(abs(x), abs(y), abs(z)) < r) continue; for (const n of at.get([c[0] + x, c[1] + y, c[2] + z].join()) ?? []) { const e = len(sub(this.X[n], g)); if (e < d || (e === d && n < best)) { d = e; best = n; } } } return best; }; for (const [i, v] of Object.entries(this.C)) {
      const q = v.at, c = mean(q), half = (a, b) => mul(plus(a, b), 0.5); let nr = normal(q), T = q.slice(1, -1).map((p, a) => [q[0], p, q[a + 2]]); if (dot(nr, sub(c, this.mid)) < 0) nr = mul(nr, -1); const kg = v.kg ?? v.k.kg_m2 ?? 1.5; this.kg[i] = 0;
      while (max(...T.flatMap(t => [len(sub(t[0], t[2])), len(sub(t[1], t[0])), len(sub(t[2], t[1]))])) > 1.5 * this.fine) T = T.flatMap(([a, b, d]) => { const x = half(a, b), y = half(b, d), z = half(a, d); return [[a, x, z], [b, y, x], [d, z, y], [x, y, z]]; });
      for (const t of T) { const g = mean(t), a = len(cross(sub(t[1], t[0]), sub(t[2], t[0]))) / 2e6; const best = near1(g); this.areas.push({ n: [best], a, nr, g, floor: v.k.floor }); this.kg[i] += a * kg; }
    } }
  // N at each node. The same storm and snow for every form
  loads(name, factor = 1) {
    const [kind, side] = name.split(' '), w = +side * PI / 180, f = new Float64Array(6 * this.X.length), storm = kind === 'presses' || kind === 'lifts', own = kind === 'lifts' ? 0.9 : 1.35, to = [cos(w), 0, -sin(w)];
    for (const [i, m] of Object.entries(this.kg)) for (const a of this.of[i] ?? []) f[6 * a + 1] -= own * m * 9.81 / this.of[i].length;
    for (const { n, a, nr, g, floor, bare } of this.areas) { let F = [0, 0, 0]; const steep = abs(nr[1]) < 0.5;
      if (floor) F[1] -= (kind === 'lifts' ? 0 : 1.5 * 2 * (storm ? 0.7 : 1)) * a;
      else if (!bare) { F[1] -= own * OWN * (this.old ? 0.3 : 1) * a; const v = hypot(nr[0], nr[2]) > 0.01 ? nr : sub(g, this.mid), az = hypot(v[0], v[2]) ? atan2(-v[2], v[0]) : 0, rel = cos(az - w), q = 1.5 * 1.11 * Q * a * (this.old ? 1 : max(1, g[1] / 3000) ** 0.3); // wind grows with height: 1.5 times at 12 m
        // skin and insulation hang on it
        if (storm && steep) F = plus(F, nr, -(cp(az - w) + (kind === 'presses' ? 0.3 : -0.2)) * q); else if (kind === 'lifts') F = plus(F, nr, ((rel > 0.7 ? 1.1 : 0.8) + 0.2) * q); else if (kind === 'presses') F = plus(F, nr, -((rel > 1e-9 ? 0.5 : -0.4) + 0.3) * q);
        if (kind !== 'lifts' && nr[1] > 0.1) F[1] -= 1.5 * SNOW * a * nr[1] * min(1, max(0, (60 - Math.acos(min(1, nr[1])) * 180 / PI) / 30)) * (storm ? 0.5 : kind === 'snow' || dot(sub(g, this.mid), to) > 1e-6 ? 1 : 0.5); }
      for (const p of n) for (let k = 0; k < 3; k++) f[6 * p + k] += F[k] * 1e3 / n.length; }
    const s = storm ? -1 : 1; for (let k = 0; k < f.length; k += 6) { const down = min(f[k + 1], 0) / -200; f[k] += down * to[0] * s; f[k + 2] += down * to[2] * s; } return factor === 1 ? f : f.map(v => v * factor); // out of plumb. Wind that comes from w pushes the other way
  }
  // A building that leans is pushed further by what it carries (P-delta). The forces this adds when it stands moved by U: every triangle and every stick pulls or pushes along the direction it has now, not the one it had before
  // whole: every plate tilts as one piece here, instead of bending along
  lean(U, whole) {
    const f = new Float64Array(U.length);
    for (const v of Object.values(this.P)) { const [x, y] = v.R, C = v.C, T = [0, 0, 0, 0, 0, 0]; let all = 0; if (whole) for (const { n, b, c, A } of v.tri) { all += A; for (let d = 0; d < 3; d++) for (let a = 0; a < 3; a++) { T[d] += A * b[a] * U[6 * n[a] + d]; T[3 + d] += A * c[a] * U[6 * n[a] + d]; } } for (const { n, b, c, A } of v.tri) { let ex = 0, ey = 0, g = 0; for (let a = 0; a < 3; a++) { const k = 6 * n[a], p = x[0] * U[k] + x[1] * U[k + 1] + x[2] * U[k + 2], q = y[0] * U[k] + y[1] * U[k + 1] + y[2] * U[k + 2]; ex += b[a] * p; ey += c[a] * q; g += c[a] * p + b[a] * q; }
      const [sx, sy, s] = C.map(r => A * (r[0] * ex + r[1] * ey + r[2] * g)); for (let d = 0; d < 3; d++) { let gx = 0, gy = 0; if (whole) { gx = T[d] / all; gy = T[3 + d] / all; } else for (let a = 0; a < 3; a++) { gx += b[a] * U[6 * n[a] + d]; gy += c[a] * U[6 * n[a] + d]; } for (let a = 0; a < 3; a++) f[6 * n[a] + d] -= b[a] * (sx * gx + s * gy) + c[a] * (s * gx + sy * gy); } } }
    for (const v of Object.values(this.S)) for (const { n: [a, b], R: [x], L, local } of v.beams) { let e = 0; for (let k = 0; k < 3; k++) e += x[k] * (U[6 * b + k] - U[6 * a + k]); const N = local[0] * e / L; for (let k = 0; k < 3; k++) { const d = N * (U[6 * b + k] - U[6 * a + k] - x[k] * e); f[6 * a + k] += d; f[6 * b + k] -= d; } }
    return f;
  }
  // rest, and again with the push of the lean, until that no longer changes. If the change grows, it takes half the step: a plate in tension would else be thrown from side to side. If it grows with the smallest step too: it runs away.
  // Then once more with plates that tilt as wholes: thin plates held at few points of a coarse net twist away on their own, while the building stands. Those are named (bulge). If it still runs away, the building falls
  settle(f, o) {
    const first = this.sys.rest(f, o); if (this.old) return first; const tol = 5 * (o.tol ?? 1); let steps = first.steps, bulge = [], r = first;
    for (const whole of [false, true]) {
      r = first; let was = null, last = Infinity, up = 0, step = 1;
      for (let k = 0; k < 100 && r.ok; k++) {
        const g = this.lean(r.U, whole), d = n => { let m = 0; for (let q = 0; q < 3; q++) m = max(m, abs(g[6 * n + q] - (was ? was[6 * n + q] : 0))); return m; }; let most = 0; for (let n = 0; n < this.X.length; n++) most = max(most, d(n));
        if (most < tol) return { ...r, steps, rounds: k, bulge };
        if (most > last) { step = max(step / 2, 1 / 16); up = step > 1 / 16 ? 0 : up + 1; } last = most; if (up > 5) { if (!whole) bulge = Object.keys(this.P).filter(i => this.of[i].some(n => d(n) > most / 10)); break; }
        was = was ? was.map((v, i) => v + step * (g[i] - v)) : g; const F = f.map((v, i) => v + was[i]); let next = this.sys.rest(F, { ...o, from: r.U }); if (!next.ok) next = this.sys.rest(F, o); r = next; steps += r.steps;
      }
      if (!bulge.length) break;
    }
    return { ...r, ok: false, steps, bulge };
  }
  run(name, { factor = 1, tol = 1 } = {}) {
    const t0 = performance.now(), { U, F, ok, steps, left, bulge } = this.settle(this.loads(name, factor), { tol, extra: 1e-9 }), sums = new Map(), top = {}, pieces = {}, put = (what, share, a, b) => { if (share > (top[what]?.share ?? 0)) top[what] = { share, a, b }; for (const i of [a, b]) if (i && i !== 'ground') pieces[i] = max(pieces[i] ?? 0, share); };
    this.rows.forEach(({ lim, key }, k) => { const h = F[k] > 0 ? lim[2] : lim[5], id = key.join('\n'); let s = sums.get(id); if (!s) sums.set(id, s = { key, v: 0 }); s.v += h ? (F[k] / h) ** 2 : 0; }); for (const { key, v } of sums.values()) put(key[0], sqrt(v), key[1], key[2]);
    const part = (n, R, o) => { for (let a = 0; a < 3; a++) o[a] = R[a][0] * U[n] + R[a][1] * U[n + 1] + R[a][2] * U[n + 2]; return o; }, mv = [0, 0, 0], tn = [0, 0, 0];
    for (const [i, v] of Object.entries(this.P)) for (const z of [-v.k.deep / 2, v.k.deep / 2]) { const S = v.tri.map(({ n, b, c }) => { let ex = 0, ey = 0, g = 0; for (let a = 0; a < 3; a++) { part(6 * n[a], v.R, mv); part(6 * n[a] + 3, v.R, tn); const x = mv[0] + z * tn[1], y = mv[1] - z * tn[0]; ex += b[a] * x; ey += c[a] * y; g += c[a] * x + b[a] * y; } return max(...[0, 1].map(r => abs(v.Z[r][0] * ex + v.Z[r][1] * ey + v.Z[r][2] * g))) * E; }).sort((a, b) => a - b), q = 0.95 * (S.length - 1), l = Math.floor(q); put('skin', (S[l] + ((S[l + 1] ?? S[l]) - S[l]) * (q - l)) / SKIN, i); } // the highest twentieth is left out: points where a force goes in
    for (const [i, v] of Object.entries(this.S)) { const [b, h] = v.k.size, I = min(b, h) ** 3 * max(b, h) / 12; let best = 0, low = Infinity; for (const { n, local, R } of v.beams) { const u = n.flatMap(a => [...part(6 * a, R, [0, 0, 0]), ...part(6 * a + 3, R, [0, 0, 0])]), q = a => { let s = 0; for (let k = 0; k < 12; k++) s += local[12 * a + k] * u[k]; return s; }, N = q(6), M = [4, 5].map(a => max(abs(q(a)), abs(q(a + 6)))); best = max(best, abs(N) / b / h / PRESS + (M[0] / (b * h * h / 6) + M[1] / (h * b * b / 6)) / BEND); low = min(low, N); }
      const c = [...v.cuts].sort((a, b) => a - b), span = max(...c.slice(1).map((e, k) => e - c[k])) * v.L; put('stick', max(best, -min(low, 0) / (PI ** 2 * (v.k.E ?? ES) * 0.67 * I / span ** 2) + (low < 0 ? best : 0)), i); }
    let moves = 0, at = 0; for (let k = 0; k < this.X.length; k++) { const d = hypot(U[6 * k], U[6 * k + 1], U[6 * k + 2]); if (d > moves) { moves = d; at = k; } }
    return { load: name, rest: ok, bulge, steps, left, share: max(0, ...Object.values(top).map(t => t.share)), top, pieces, moves, where: Object.keys(this.of).find(i => this.of[i].includes(at)), ms: performance.now() - t0, U };
  }
  count() { const o = {}; for (const D of [this.P, this.S, this.C]) for (const [i, v] of Object.entries(D)) { const c = o[v.kind ?? 'cover'] ??= { n: 0, heaviest: 0, kg: 0 }; c.n++; c.heaviest = max(c.heaviest, this.kg[i]); c.kg += this.kg[i]; } return o; }
}
