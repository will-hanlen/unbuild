// A building in detail: every plate as a net of triangles, every joint point by point as drawn, springs with play at both skins. Slower than a quick look and closer to the drawing.
// sheets: [{ piece, at: 4 corners, or 3, n: way it faces, skin: mm on each side, half: mm from the middle to the skins, bend: [along, across] part of the full stiffness, along: way the webs run, grid: [pieces of the first side, of the second], joined: shares its first side with the sheet before it }]
// locks: [{ kind, name, a, b, at, axes: [out, up, across], points: [[x, y, z]], lim: { '+x': [play, kN a mm, kN], ... } for the whole lock, how }]. b null: the ground. A way that is missing is free
// belts: [{ a, p, b, q, k, most }]: rods that only pull
// SAME STEPS as sim/explore/jigsaw_check/bendy2.py of the old project, which tests/python-hive.json holds it to, with old: the stiffer triangles of that program. Not counted: plates that buckle, holes, friction, creep
import { System } from './rest.js';
import { dot, sub, plus, mul, cross, len, unit, triangle, turned } from './wood.js';
export const PLY = { E: 8500, G: 620, NU: 0.1 }; // N/mm2, as WOOD in look.js
const { E, G, NU } = PLY, { abs, hypot, max, min, sqrt } = Math, AXES = ['x', 'y', 'z'];
export class Detail {
  constructor({ sheets, locks, belts = [] }, wasm, old) {
    this.X = []; this.old = old; this.of = {}; this.sheets = sheets; this.missed = 0; const parts = this.parts = []; let row;
    for (const s of sheets) { const r = this.net(s, s.joined ? row : null); row = r.row; }
    for (const i in this.of) this.of[i] = [...new Set(this.of[i])];
    const rows = this.rows = []; for (const l of locks) this.lock(l);
    for (const { a, p, b, q, k, most } of belts) { const u = unit(sub(q, p)), at = (i, v) => this.of[i].reduce((m, n) => (len(sub(this.X[n], v)) < len(sub(this.X[m], v)) ? n : m)); rows.push({ ends: [[at(a, p), -1, [0, 0, 0]], [at(b, q), 1, [0, 0, 0]]], way: u, lim: [0, k * 1e3, most, 0, 0, 0], key: ['belt', a, b, 'x', 0, 0].join('|'), kind: 'belt', a, b, q: 'x' }); }
    const B = []; for (const { n } of parts) for (const a of n) for (const b of n) if (a < b) B.push(a, b); for (const { ends } of rows) for (const [a] of ends) for (const [b] of ends) if (a < b) B.push(a, b);
    const S = this.sys = new System(this.X.length, B, wasm, this.X); for (const { n, K } of parts) S.add(n.flatMap(a => [0, 1, 2, 3, 4, 5].map(q => 6 * a + q)), K); for (let c = 0; c < S.n; c++) S.K0[S.p[c]] += 1e-4;
    const m = rows.length, ptr = new Int32Array(m + 1); rows.forEach((r, k) => ptr[k + 1] = ptr[k] + 6 * r.ends.length); const idx = new Int32Array(ptr[m]), val = new Float64Array(ptr[m]), lim = new Float64Array(6 * m);
    rows.forEach((r, k) => { lim.set(r.lim, 6 * k); let at = ptr[k]; for (const [n, w, arm] of r.ends) { const v = [...r.way, ...cross(arm, r.way)]; for (let q = 0; q < 6; q++) { idx[at] = 6 * n + q; val[at++] = w * v[q]; } } }); S.springs(ptr, idx, val, lim);
  }
  node(p) { return this.X.push(p) - 1; }
  net(s, have) {
    let q = s.at; const { X } = this, [a, b] = s.grid; if (have && len(sub(q[0], X[have[0]])) > 1) q = [q[1], q[0], q[3], q[2]]; const N = [], T = [];
    if (q.length === 4) { for (let i = 0; i <= a; i++) { N.push([]); for (let j = 0; j <= b; j++) N[i].push(have && !j ? have[i] : this.node([0, 1, 2].map(k => (q[0][k] * (1 - i / a) + q[1][k] * i / a) * (1 - j / b) + (q[3][k] * (1 - i / a) + q[2][k] * i / a) * j / b))); }
      for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const p = N[i][j], u = N[i + 1][j], v = N[i + 1][j + 1], w = N[i][j + 1]; T.push(...((i + j) % 2 ? [[p, u, v], [p, v, w]] : [[p, u, w], [u, v, w]])); } }
    else { const u = sub(q[1], q[0]), v = sub(q[2], q[0]); for (let i = 0; i <= a; i++) { N.push([]); for (let j = 0; j <= a - i; j++) N[i].push(this.node(plus(plus(q[0], u, i / a), v, j / a))); } for (let i = 0; i < a; i++) for (let j = 0; j < a - i; j++) { T.push([N[i][j], N[i + 1][j], N[i][j + 1]]); if (j < a - 1 - i) T.push([N[i + 1][j], N[i + 1][j + 1], N[i][j + 1]]); } }
    const [e1, e2] = s.bend, m = sqrt(e1 * e2), w = 1 - NU * NU, f = 2 * s.skin * s.half ** 2 / w, t = 2 * s.skin, D0 = [[e1 * E * f, m * NU * E * f, 0], [m * NU * E * f, e2 * E * f, 0], [0, 0, m * G * w * f]], C0 = [[E / w * t, NU * E / w * t, 0], [NU * E / w * t, E / w * t, 0], [0, 0, G * t]], al = unit(s.along); s.area = new Map();
    for (let t of T) {
      if (dot(cross(sub(X[t[1]], X[t[0]]), sub(X[t[2]], X[t[0]])), s.n) < 0) t = [...t].reverse(); const x = unit(sub(X[t[1]], X[t[0]])), y = cross(s.n, x), c = dot(x, al), d = dot(y, al), h = hypot(c, d), A = c / h, B = d / h, Z = [[A * A, B * B, A * B], [B * B, A * A, -A * B], [-2 * A * B, 2 * A * B, A * A - B * B]], to = M => [0, 1, 2].map(r => [0, 1, 2].map(s => { let v = 0; for (let p = 0; p < 3; p++) for (let u = 0; u < 3; u++) v += Z[p][r] * M[p][u] * Z[u][s]; return v; }));
      const e = triangle(t.map(n => { const v = sub(X[n], X[t[0]]); return [dot(v, x), dot(v, y)]; }), to(C0), to(D0), this.old); this.parts.push({ n: t, K: turned(e.K, 18, [x, y, s.n]) }); for (const n of t) s.area.set(n, (s.area.get(n) ?? 0) + e.A / 3);
    }
    s.whole = [...s.area.values()].reduce((p, q) => p + q); (this.of[s.piece] ??= []).push(...N.flat()); return { row: N.map(r => r[0]) };
  }
  // where a joint point hangs on a piece: on one node, or shared by the two it lies between, never on the turning of a single node, which has hardly any stiffness
  hang(i, y) {
    const { X } = this, l = this.of[i].map(n => [len(sub(X[n], y)), n]).sort((a, b) => a[0] - b[0]).slice(0, 14); if (l[0][0] <= 1) return [[l[0][1], 1]]; let best = null;
    for (let g = 0; g < l.length; g++) for (let h = g + 1; h < l.length; h++) { const L = len(sub(X[l[g][1]], X[l[h][1]])); if (l[g][0] + l[h][0] - L < 0.05 && (!best || L < best[0] - 1e-6)) best = [L, g, h]; }
    if (!best) { this.missed++; return [[l[0][1], 1]]; } const [L, g, h] = best; return [[l[g][1], l[h][0] / L], [l[h][1], l[g][0] / L]];
  }
  // how: 'seam' points at both skins, their arm across the plate counts; 'back' two flanges back to back, held on their backs, half apart; otherwise no arm
  lock({ kind, name = kind, a, b, at, axes, points, lim, how, half }) {
    const n = points.length; points.forEach((p, h) => {
      const x = AXES.reduce((s, _, k) => plus(s, axes[k], p[k]), at), ends = []; for (const [i, s] of [[a, 1], [b, -1]]) { if (!i) continue; let y = plus(at, axes[0], p[0]), arm = how === 'seam' ? mul(axes[2], p[2]) : [0, 0, 0]; if (how === 'back') { arm = mul(axes[1], s * half); y = sub(x, arm); } for (const [j, part] of this.hang(i, y)) ends.push([j, part * s, arm]); }
      AXES.forEach((q, k) => { const u = lim['+' + q], v = lim['-' + q]; if (!u && !v) return; const one = l => (l ? [l[0], l[1] / n * 1e3, l[2] / n] : [0, 0, 0]); this.rows.push({ ends, way: axes[k], lim: [...one(u), ...one(v)], kind, a, b, q, key: [kind + name, a, b, q, how === 'seam' && kind === 'seam' ? h >> 2 : 0, h % 2].join('|') }); });
    });
  }
  // push: kN on every sheet, in the order of sheets. lean: part of the weight that also pushes sideways, x and z
  run(push, lean = [0, 0]) {
    const N = this.X.length, f = new Float64Array(6 * N); this.sheets.forEach((s, k) => { for (const [n, a] of s.area) for (let q = 0; q < 3; q++) f[6 * n + q] += push[k][q] * a / s.whole * 1e3; }); for (let n = 0; n < N; n++) { const d = min(f[6 * n + 1], 0); f[6 * n] -= lean[0] * d / 200; f[6 * n + 2] -= lean[1] * d / 200; }
    const { U, F, ok, steps, left } = this.sys.rest(f), sums = new Map(), both = new Map(), top = {}; F.forEach((v, r) => { const { key, kind, a, b, q, lim } = this.rows[r], o = sums.get(key) ?? { v: 0, s: 0, kind, a, b, q }; o.v += v / 1e3; o.s += v > 0 ? lim[2] : lim[5]; sums.set(key, o); });
    for (const [key, o] of sums) if (o.s) { const k = key.split('|'); k.splice(3, 1); const j = k.join('|'), e = both.get(j) ?? { kind: o.kind, a: o.a, b: o.b, sq: 0 }; e.sq += (o.v / o.s) ** 2; both.set(j, e); }
    for (const e of both.values()) if (!top[e.kind] || sqrt(e.sq) > top[e.kind].share) top[e.kind] = { share: sqrt(e.sq), a: e.a, b: e.b };
    return { rest: ok, steps, left, U, F, top, share: max(...Object.values(top).map(t => t.share)) };
  }
  // most that any node moved, by piece. from: an earlier answer to count from
  moved(U, from) { return Object.fromEntries(Object.entries(this.of).map(([i, l]) => [i, max(...l.map(n => hypot(...[0, 1, 2].map(q => U[6 * n + q] - (from ? from[6 * n + q] : 0)))))])); }
}
