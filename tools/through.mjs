// Do pieces run through each other when a slider is moved? Every drawing with a slider, from 0 to 1, with the shapes as they are drawn: slanted, turned, hollow, with notches and holes.
// node tools/through.mjs                     all drawings
// node tools/through.mjs hang batwing/leave  one set, or one drawing. Locks: hang/locks/hook, pieces: hive/pieces/corner-key, prior art: prior/yurt
// node tools/through.mjs prove               the small made-up cases that must hit and that must not
//
// How it works. Pieces that move together are one body. For two bodies, the way of one seen from the other is cut into straight stretches, and each stretch is followed as a whole, not step by step:
// so a thin piece cannot jump over another between two steps. Each step is also looked at once in between (at MID, not in the middle, where an S would lie on the line): where the way leaves the straight line
// by more than BENT mm, because of a corner or because two pieces move at different speeds, it is halved again and again until it is straight. Only where something turns or changes its shape, steps are taken, so small that nothing moves more than 1.5 mm in one.
// What counts. A hit is a ball of wood that lies inside both pieces and that neither of them had to do with in the built state: this wood of the one was not in the other, and the other way round. So a pin in a
// hole that is not drawn may be pulled out, and a tongue may leave a groove that is left out, but the same pin may not go on into the next board. `deep` is the width of the largest such ball.
// It is also a hit when two pieces that are drawn in each other from the start get deeper into each other, by more than LIMIT.
//
// LIMIT was chosen before the first run and is not to be loosened: 4 mm, as in tools/leave.mjs. Our joints have 1 to 3 mm of play, and sketches are rounded to about as much, so less than 4 can be the drawing.
// More than 4 is a piece in another piece. For a thin piece (cloth, skins) it is half of its thickness: what goes halfway through it goes through it.
import { readFileSync, existsSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import * as T from '../lib/three.js'; import { begin, UNIT } from '../draw/base.js'; import { REACH } from '../draw/cut.js';
export const LIMIT = 4, NOISE = 0.2, FINE = 1.5, STEPS = 128, BENT = 0.25, MID = 0.382;
const { abs, max, min, hypot, ceil, round, sqrt } = Math, root = fileURLToPath(new URL('../', import.meta.url));

// ---- shapes: each is a set of cells without inward corners, { P: corners, N: [x, y, z, d] planes that hold it, E: directions of edges }, and the triangles of its skin
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = v => { const l = hypot(...v); return l < 1e-7 ? null : [v[0] / l, v[1] / l, v[2] / l]; };
const same = (list, v, both) => list.some(w => { const d = w[0] * v[0] + w[1] * v[1] + w[2] * v[2]; return both ? abs(d) > 0.99999 : d > 0.9999995; });
function cell(P, normals, edges) { const N = [], E = []; for (const n of normals) if (n && !same(N, n)) N.push(n); for (const e of edges) if (e && !same(E, e, true)) E.push(e); return { P, N: N.map(n => [...n, max(...P.map(p => p[0] * n[0] + p[1] * n[1] + p[2] * n[2]))]), E }; }
// a cell from two outlines with equally many corners, one above the other
function between(lo, hi) {
  const n = lo.length, P = [...lo, ...hi], mid = P.reduce((s, p) => [s[0] + p[0] / P.length, s[1] + p[1] / P.length, s[2] + p[2] / P.length], [0, 0, 0]), N = [], E = [];
  // not pushed straight: the sides can be twisted, so the planes are those of the hull around all corners
  const w = minus(hi[0], lo[0]); if (hi.some((p, i) => hypot(...minus(minus(p, lo[i]), w)) > 1e-3)) { for (let i = 0; i < 2 * n; i++) for (let j = i + 1; j < 2 * n; j++) { for (let k = j + 1; k < 2 * n; k++) { const v = unit(cross(minus(P[j], P[i]), minus(P[k], P[i]))); if (!v) continue; const d = v[0] * P[i][0] + v[1] * P[i][1] + v[2] * P[i][2]; let up = true, down = true; for (const p of P) { const h = v[0] * p[0] + v[1] * p[1] + v[2] * p[2] - d; if (h > 1e-3) up = false; if (h < -1e-3) down = false; if (!up && !down) break; } if (up) N.push(v); if (down) N.push(v.map(x => -x)); } } const c = cell(P, N, []), on = P.map(p => c.N.map((m, k) => (m[3] - m[0] * p[0] - m[1] * p[1] - m[2] * p[2] < 2e-3 ? k : -1)).filter(k => k >= 0)); // an edge lies in two planes
    return cell(P, N, P.flatMap((p, i) => P.slice(i + 1).map((q, j) => (on[i].filter(k => on[i + 1 + j].includes(k)).length > 1 ? unit(minus(q, p)) : null)))); }
  const face = (a, b, c) => { const v = unit(cross(minus(b, a), minus(c, a))); if (!v) return; const m = minus(a, mid); N.push(v[0] * m[0] + v[1] * m[1] + v[2] * m[2] < 0 ? v.map(x => -x) : v); };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(lo[i], lo[j], hi[j]); face(lo[i], hi[j], hi[i]); if (i && j) { face(lo[0], lo[i], lo[j]); face(hi[0], hi[i], hi[j]); } E.push(unit(minus(lo[j], lo[i])), unit(minus(hi[j], hi[i])), unit(minus(hi[i], lo[i]))); }
  return cell(P, N, E);
}
// neighbors among triangles are put together as long as no corner points inward: fewer and larger cells. faces: corner numbers, all the same way round; ok: may this outline be one cell?
function merged(faces, ok) {
  const F = faces.map(f => [...f]); for (let again = true; again;) { again = false; const side = new Map(); F.forEach((f, i) => f && f.forEach((a, k) => side.set(a + ',' + f[(k + 1) % f.length], i)));
    for (let i = 0; i < F.length; i++) for (let k = 0; F[i] && k < F[i].length; k++) { const a = F[i][k], b = F[i][(k + 1) % F[i].length], j = side.get(b + ',' + a); if (j === undefined || j === i || !F[j]) continue; const at = F[j].indexOf(b); if (at < 0 || F[j][(at + 1) % F[j].length] !== a) continue;
      const rest = []; for (let q = 1; q < F[j].length - 1; q++) rest.push(F[j][(at + 1 + q) % F[j].length]); const all = [...F[i].slice(0, k + 1), ...rest, ...F[i].slice(k + 1)]; if (new Set(all).size < all.length || !ok(all)) continue;
      F[i] = all; F[j] = null; for (let q = 0; q < all.length; q++) side.set(all[q] + ',' + all[(q + 1) % all.length], i); again = true; k = -1; } }
  return F.filter(Boolean);
}
const turnsOneWay = (ring, eps = 1e-3) => { let way = null; const n = ring.length, N = [0, 0, 0]; for (let i = 0; i < n; i++) { const c = cross(ring[i], ring[(i + 1) % n]); for (let k = 0; k < 3; k++) N[k] += c[k]; } const m = unit(N); if (!m) return false; for (let i = 0; i < n; i++) { const a = minus(ring[(i + 1) % n], ring[i]), b = minus(ring[(i + 2) % n], ring[(i + 1) % n]), c = cross(a, b), s = (c[0] * m[0] + c[1] * m[1] + c[2] * m[2]) / max(1e-9, hypot(...a) * hypot(...b)); if (s < -eps) return false; way = s; } return way !== null; };
const COULD_NOT = new Set(); // shapes that no rule below fits. They are taken as if they had no hollows, and named
const MADE = new WeakMap();
// geometry -> { cells, skin: triangles, thin }, in mm times `k`
export function shapeOf(g, k) {
  let by = MADE.get(g); if (by?.[k]) return by[k]; const p = g.attributes.position.array, I = g.index?.array, n = I ? I.length : p.length / 3, at = i => { const v = (I ? I[i] : i) * 3; return [p[v] * k, p[v + 1] * k, p[v + 2] * k]; }, cells = [], skin = [], Q = g.userData.parts;
  if (Q) { const h = max(g.userData.thick ?? 0, 2) / 2; for (const q of Q) { let m = null; for (let i = 2; i < q.length && !m; i++) m = unit(cross(minus(q[1], q[0]), minus(q[i], q[0]))); if (!m) continue; const s = d => q.map(c => [c[0] * k + m[0] * d, c[1] * k + m[1] * d, c[2] * k + m[2] * d]), a = s(-h), b = s(h); cells.push(between(a, b)); for (let i = 0; i < q.length; i++) { const j = (i + 1) % q.length; skin.push([a[i], a[j], b[j]], [a[i], b[j], b[i]]); if (i && j) skin.push([a[0], a[i], a[j]], [b[0], b[i], b[j]]); } } }
  else {
    const V = [], num = new Map(), id = Array.from({ length: n }, (_, i) => { const c = at(i), s = c.map(v => round(v * 50)).join(); let j = num.get(s); if (j === undefined) { num.set(s, (j = V.length)); V.push(c); } return j; }), done = new Uint8Array(n / 3);
    for (let i = 0; i < n; i += 3) if (id[i] !== id[i + 1] && id[i + 1] !== id[i + 2] && id[i + 2] !== id[i]) skin.push([V[id[i]], V[id[i + 1]], V[id[i + 2]]]);
    // shapes that say how they were pushed from an outline (draw/cut.js, loft): [first triangle, how many, lo and hi corners of each cell]
    for (const { from, count, lo, hi } of g.userData.cells ?? []) { done.fill(1, from / 3, (from + count) / 3); const L = lo.map(f => f.map(i => id[i + from])), up = new Map(); lo.forEach((f, i) => f.forEach((v, j) => up.set(id[v + from], id[hi[i][j] + from]))); for (const f of merged(L, r => turnsOneWay(r.map(i => V[i])) && turnsOneWay(r.map(i => V[up.get(i)])))) cells.push(between(f.map(i => V[i]), f.map(i => V[up.get(i)]))); }
    if (g.type === 'TubeGeometry' || g.type === 'TorusGeometry') { const q = g.parameters, [rings, r, step, next] = g.type === 'TubeGeometry' ? [q.tubularSegments, q.radialSegments, q.radialSegments + 1, 1] : [q.tubularSegments, q.radialSegments, 1, q.tubularSegments + 1], P = i => [p[i * 3] * k, p[i * 3 + 1] * k, p[i * 3 + 2] * k]; done.fill(1); for (let i = 0; i < rings; i++) cells.push(between(...[i, i + 1].map(a => Array.from({ length: r }, (_, j) => P(a * step + j * next))))); }
    // the rest: parts that hang together
    const top = V.map((_, i) => i), of = i => { while (top[i] !== i) i = top[i] = top[top[i]]; return i; }; 
    for (const [from, count] of g.userData.solids ?? [[0, n]]) { top.forEach((_, i) => (top[i] = i)); const to = from + count; for (let i = from; i < to; i += 3) if (!done[i / 3]) { top[of(id[i])] = of(id[i + 1]); top[of(id[i + 1])] = of(id[i + 2]); }
    const parts = new Map(); for (let i = from; i < to; i += 3) if (!done[i / 3]) { const t = [id[i], id[i + 1], id[i + 2]]; if (new Set(t).size < 3) continue; const r = of(t[0]); (parts.get(r) ?? parts.set(r, []).get(r)).push(t); }
    for (const F of parts.values()) solid(F, V, cells, g); }
  }
  const wide = c => min(...c.N.map(([x, y, z, d]) => d - min(...c.P.map(q => q[0] * x + q[1] * y + q[2] * z)))), S = { cells, skin: cells.length > 1 ? outside(skin, cells) : skin, thin: max(...cells.map(wide)), box: boxOf(cells.flatMap(c => c.P)) }; if (!by) MADE.set(g, (by = {})); return (by[k] = S);
}
// where the parts of a joined shape meet, their faces lie inside the wood. What counts as skin is only what has air on one side: a tenth of a millimeter in front of it, or behind it
function outside(skin, cells) {
  const boxes = cells.map(c => boxOf(c.P)), D = 0.1, cut = (F, n, d, in_) => { const out = []; for (let i = 0; i < F.length; i++) { const p = F[i], q = F[(i + 1) % F.length], x = (n[0] * p[0] + n[1] * p[1] + n[2] * p[2] - d) * in_, y = (n[0] * q[0] + n[1] * q[1] + n[2] * q[2] - d) * in_; if (x <= 0) out.push(p); if ((x < 0 && y > 0) || (x > 0 && y < 0)) { const f = x / (x - y); out.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]); } } return out; }, area = F => { let a = 0; for (let i = 2; i < F.length; i++) a += hypot(...cross(minus(F[i - 1], F[0]), minus(F[i], F[0]))) / 2; return a; };
  return skin.flatMap(t => { const m = unit(cross(minus(t[1], t[0]), minus(t[2], t[0]))); if (!m) return []; const kept = [];
    for (const s of [D, -D]) { const v = m.map(x => x * s), b = shifted(boxOf(t), [...v]); let left = [t], hurt = false;
      for (let k = 0; k < cells.length && left.length; k++) { if (apart([b[0] - 1e-3, b[1] - 1e-3, b[2] - 1e-3, b[3] + 1e-3, b[4] + 1e-3, b[5] + 1e-3], boxes[k])) continue; const next = [];
        for (let F of left) { if (cells[k].N.some(([x, y, z, d]) => { const e = d - (x * v[0] + y * v[1] + z * v[2]) - 0.01; return F.every(p => x * p[0] + y * p[1] + z * p[2] > e); })) { next.push(F); continue; } const parts = []; /* it only touches */ for (const [x, y, z, d] of cells[k].N) { const e = d - (x * v[0] + y * v[1] + z * v[2]), o = cut(F, [x, y, z], e, -1); if (o.length > 2 && area(o) > 1e-4) parts.push(o); F = cut(F, [x, y, z], e, 1); if (F.length < 3 || area(F) < 1e-4) { F = null; break; } } if (F) hurt = true; next.push(...parts); }
        left = next; }
      if (!hurt) return [t]; kept.push(...left); }
    return kept.flatMap(F => F.slice(2).map((p, i) => [F[0], F[i + 1], p])); });
}
// one closed part made of triangles: without hollows, or an outline pushed straight along
function solid(F, V, cells, g) {
  const own = [...new Set(F.flat())], N = F.map(t => unit(cross(minus(V[t[1]], V[t[0]]), minus(V[t[2]], V[t[0]])))), D = (n, i) => n[0] * V[i][0] + n[1] * V[i][1] + n[2] * V[i][2], E = F.flatMap(t => [0, 1, 2].map(j => unit(minus(V[t[(j + 1) % 3]], V[t[j]]))));
  if (F.every((t, i) => !N[i] || own.every(v => D(N[i], v) < D(N[i], t[0]) + 0.05))) { const flat = own.length < 40 ? E : []; return void cells.push(cell(own.map(i => V[i]), N, flat)); }
  for (const m of N) { if (!m) continue; const H = own.map(v => D(m, v)), lo = min(...H), hi = max(...H); if (!H.every(h => h < lo + 0.1 || h > hi - 0.1) || !N.every(q => !q || abs(abs(q[0] * m[0] + q[1] * m[1] + q[2] * m[2]) - 0.5) > 0.499)) continue;
    const cap = F.filter(t => t.every(v => D(m, v) > hi - 0.1)), up = i => V[i], down = i => { const h = D(m, i) - lo; return [V[i][0] - m[0] * h, V[i][1] - m[1] * h, V[i][2] - m[2] * h]; }; for (const f of merged(cap, r => turnsOneWay(r.map(up)))) cells.push(between(f.map(down), f.map(up))); return; }
  COULD_NOT.add(g); cells.push(cell(own.map(i => V[i]), N, E));
}
const boxOf = P => { const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (const p of P) for (let i = 0; i < 3; i++) { if (p[i] < b[i]) b[i] = p[i]; if (p[i] > b[i + 3]) b[i + 3] = p[i]; } return b; };

// ---- a drawing: every solid with its shape, its name, and where it is at each place of the slider
const HERE = new T.Matrix4(), ONE = new T.Matrix4(), TURN = new T.Matrix4();
// the whole drawing turned by some degrees around an upright line. The answer must not change: a test of this program (TURN=30 in front, or through the proof)
export const turnAll = deg => TURN.makeRotationY(deg * Math.PI / 180); turnAll(+(process.env.TURN ?? 0));
function look(view) {
  const G = begin(), tick = view.build() ?? (() => {}); let ground = null, L = null;
  // the place of a solid: a matrix of 16 numbers, still in the unit of the drawings
  const where = (m, i) => { m.updateMatrix(); if (m.isInstancedMesh) { m.getMatrixAt(i, ONE); HERE.multiplyMatrices(m.matrix, ONE); } else HERE.copy(m.matrix); return HERE.premultiply(TURN).elements; };
  const all = () => { const out = []; G.traverse(m => { if (!m.isMesh) return; if (m.userData.ground) return void (ground = m.position.y * UNIT); for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) { const q = m.userData.of?.[i] ?? m.userData.piece ?? {}; out.push({ m, i, id: q.id ?? out.length, name: q.name || (typeof q.shape === 'string' ? q.shape : q.shape !== undefined ? 'shape ' + q.shape : q.piece ? null : m.geometry.type.replace('Geometry', '').toLowerCase() + ' of ' + m.material.color.getHexString()), piece: q.piece }); } }); return out; };
  tick(0); L = all();
  // everything at t, in the order of the first list. In a drawing that is made anew each time, a piece can be missing: null
  const at = t => { tick(t); if (!view.fresh) return k => where(L[k].m, L[k].i); const by = new Map(all().map(s => [s.id, s])); return k => { const s = by.get(L[k].id); return s ? where(s.m, s.i) : null; }; };
  if (view.fresh) for (let i = 1; i <= 16; i++) { tick(i / 16); for (const s of all()) if (!L.some(q => q.id === s.id)) L.push({ ...s, e: [...where(s.m, s.i)] }); }
  const shape = t => { tick(t); const by = new Map(all().map(s => [s.id, s])); return k => { const s = by.get(L[k].id); return s ? { ...s, e: [...where(s.m, s.i)], wide: undefined } : null; }; };
  const called = new Map(L.filter(s => s.name && s.piece !== undefined).map(s => [s.piece, s.name])); for (const s of L) s.name ??= 'part of ' + (called.get(s.piece) ?? 'a piece');
  const now = at(0); L.forEach((s, k) => { const e = now(k); s.k = k; s.e = e ? [...e] : s.e; }); return { L, at, shape, ground: () => ground };
}
// what a solid is made of. The shapes of copies are in mm, others in the unit of the drawings
const own = s => shapeOf(s.m.userData.shape ?? s.m.geometry, s.m.isInstancedMesh ? 1 : UNIT), scale = s => (s.m.isInstancedMesh ? UNIT : 1);
// the shape in the world at the first place of the slider, in mm. Scale and turn go into the corners, so that afterwards everything is moved without changing its size
const placed = (s, p) => { const e = s.e, k = scale(s), [x, y, z] = p; return [k * (e[0] * x + e[4] * y + e[8] * z) + e[12] * UNIT, k * (e[1] * x + e[5] * y + e[9] * z) + e[13] * UNIT, k * (e[2] * x + e[6] * y + e[10] * z) + e[14] * UNIT]; };
function laid(s) {
  const S = own(s), L = s.e, q = [0, 4, 8].map(i => hypot(L[i], L[i + 1], L[i + 2]) || 1e-9), odd = abs(q[0] - q[1]) + abs(q[1] - q[2]) > 1e-4 * q[0], f = p => placed(s, p), dir = v => unit([L[0] * v[0] + L[4] * v[1] + L[8] * v[2], L[1] * v[0] + L[5] * v[1] + L[9] * v[2], L[2] * v[0] + L[6] * v[1] + L[10] * v[2]].map(x => x / max(...q)));
  // a direction that stands on a face, under a stretch along the axes of the shape
  const nor = v => dir(odd ? v.map((x, i) => x * (min(...q) / q[i]) ** 2) : v);
  const cells = S.cells.map(c => { const P = c.P.map(f); return { P, N: c.N.map(nor).filter(Boolean).map(v => { let d = -Infinity; for (const p of P) d = max(d, p[0] * v[0] + p[1] * v[1] + p[2] * v[2]); return [v[0], v[1], v[2], d]; }), E: c.E.map(dir).filter(Boolean), box: boxOf(P) }; });
  return { cells, skin: S.skin.map(t => { const c = t.map(f); return { q: c, box: boxOf(c) }; }), box: boxOf(cells.flatMap(c => c.P)) };
}
// is a point in a solid? And how deep: more than 0 inside, less outside
function holds(s, p) { for (const c of s.cells) { const b = c.box; if (p[0] < b[0] - 1e-5 || p[1] < b[1] - 1e-5 || p[2] < b[2] - 1e-5 || p[0] > b[3] + 1e-5 || p[1] > b[4] + 1e-5 || p[2] > b[5] + 1e-5) continue; let ok = true; for (const n of c.N) if (n[0] * p[0] + n[1] * p[1] + n[2] * p[2] > n[3] + 1e-6) { ok = false; break; } if (ok) return true; } return false; }
// least: a smaller answer than this is not needed exactly
function within(s, p, least = -Infinity) {
  const away = off2(s.box, p); if (away > 1e4) return -sqrt(away);
  const inside = !away && holds(s, p);
  if (!inside && least > 0) return -1e-3; const stop = inside && least > 0 ? least * least : 0; s.near ??= tree(s.skin); let near = Infinity;
  const down = t => { if (t.L) { for (const { q, box } of t.L) if (off2(box, p) < near) near = min(near, toTriangle(p, q)); return; } let u = t.a, v = t.b, x = off2(u.box, p), y = off2(v.box, p); if (y < x) { [u, v, x, y] = [v, u, y, x]; } if (x < near && near > stop) down(u); if (y < near && near > stop) down(v); };
  down(s.near); return inside ? sqrt(near) : -sqrt(near);
}
// square of the distance from a point to a box
function off2(b, p) { let d = 0; for (let i = 0; i < 3; i++) { const v = p[i] < b[i] ? b[i] - p[i] : p[i] > b[i + 3] ? p[i] - b[i + 3] : 0; d += v * v; } return d; }
function toTriangle(p, [a, b, c]) { // square of the distance, after Ericson
  const ab = minus(b, a), ac = minus(c, a), ap = minus(p, a), D = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], to = (o, u, s, w = null, t = 0) => { const x = p[0] - o[0] - u[0] * s - (w ? w[0] * t : 0), y = p[1] - o[1] - u[1] * s - (w ? w[1] * t : 0), z = p[2] - o[2] - u[2] * s - (w ? w[2] * t : 0); return x * x + y * y + z * z; };
  const d1 = D(ab, ap), d2 = D(ac, ap); if (d1 <= 0 && d2 <= 0) return D(ap, ap); const bp = minus(p, b), d3 = D(ab, bp), d4 = D(ac, bp); if (d3 >= 0 && d4 <= d3) return D(bp, bp); const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return to(a, ab, d1 / (d1 - d3 || 1));
  const cp = minus(p, c), d5 = D(ab, cp), d6 = D(ac, cp); if (d6 >= 0 && d5 <= d6) return D(cp, cp); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return to(a, ac, d2 / (d2 - d6 || 1)); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return to(b, minus(c, b), (d4 - d3) / (d4 - d3 + d5 - d6 || 1)); const s = 1 / (va + vb + vc); return to(a, ab, vb * s, ac, vc * s);
}
// two cells, the first moved along `way` from a to a + way. -> [from, to, deepest], the part of the way where they are in each other by more than NOISE on every line, or null
function meet(A, B, off, way) {
  let lo = 0, hi = 1; const tests = [], ask = (x, y, z) => { let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (const p of A.P) { const v = p[0] * x + p[1] * y + p[2] * z; if (v < a0) a0 = v; if (v > a1) a1 = v; } for (const p of B.P) { const v = p[0] * x + p[1] * y + p[2] * z; if (v < b0) b0 = v; if (v > b1) b1 = v; } const o = off[0] * x + off[1] * y + off[2] * z, w = way[0] * x + way[1] * y + way[2] * z;
    // a1 + o + w s - b0 > NOISE and b1 - a0 - o - w s > NOISE
    const p = a1 + o - b0, q = b1 - a0 - o; tests.push(p, w, q); if (abs(w) < 1e-9) return p > NOISE && q > NOISE; const s1 = (NOISE - p) / w, s2 = (q - NOISE) / w; if (w > 0) { if (s1 > lo) lo = s1; if (s2 < hi) hi = s2; } else { if (s1 < hi) hi = s1; if (s2 > lo) lo = s2; } return lo < hi || (lo === hi && lo === 0); };
  if (!ask(1, 0, 0) || !ask(0, 1, 0) || !ask(0, 0, 1)) return null; for (const n of A.N) if (!ask(n[0], n[1], n[2])) return null; for (const n of B.N) if (!ask(n[0], n[1], n[2])) return null;
  for (const e of A.E) for (const f of B.E) { const x = e[1] * f[2] - e[2] * f[1], y = e[2] * f[0] - e[0] * f[2], z = e[0] * f[1] - e[1] * f[0], l = hypot(x, y, z); if (l > 1e-3 && !ask(x / l, y / l, z / l)) return null; }
  const deep = s => { let d = Infinity; for (let i = 0; i < tests.length; i += 3) d = min(d, tests[i] + tests[i + 1] * s, tests[i + 2] - tests[i + 1] * s); return d; }; let a = lo, b = hi; for (let i = 0; i < 24; i++) { const u = a + (b - a) / 3, v = b - (b - a) / 3; if (deep(u) < deep(v)) a = u; else b = v; } return [lo, hi, (a + b) / 2, deep((a + b) / 2)];
}
// moves: [turn (9 numbers) or null, shift]: a point of the first body at the start -> where it is, seen from the second
const go = ([R, d], p) => (R ? [R[0] * p[0] + R[1] * p[1] + R[2] * p[2] + d[0], R[3] * p[0] + R[4] * p[1] + R[5] * p[2] + d[1], R[6] * p[0] + R[7] * p[1] + R[8] * p[2] + d[2]] : [p[0] + d[0], p[1] + d[1], p[2] + d[2]]), back = ([R, d], p) => { const x = p[0] - d[0], y = p[1] - d[1], z = p[2] - d[2]; return R ? [R[0] * x + R[3] * y + R[6] * z, R[1] * x + R[4] * y + R[7] * z, R[2] * x + R[5] * y + R[8] * z] : [x, y, z]; };
// the largest ball between planes [x, y, z, d], where a point p with x p0 + y p1 + z p2 <= d is on the good side: [radius, middle], less than 0 when there is no room at all.
// A linear program with four unknowns, solved exactly from the outside: four planes hold the ball, the plane that is hurt most takes the place of one of them
const FAR = 1e5, R3 = 1 / sqrt(3), TENT = [[R3, R3, R3, FAR], [R3, -R3, -R3, FAR], [-R3, R3, -R3, FAR], [-R3, -R3, R3, FAR]];
export const unsure = { n: 0, all: 0 }; // how often the answer could not be proved. Must stay 0
// planes that look the same way: only the nearest counts. The first `clean` ones have been through this already
function nearest(all, o, clean = 0) {
  const planes = [], D = []; for (const p of all) { const d = p[3] - p[0] * o[0] - p[1] * o[1] - p[2] * o[2]; let k = 0; if (planes.length < clean) k = planes.length; else while (k < planes.length && planes[k][0] * p[0] + planes[k][1] * p[1] + planes[k][2] * p[2] < 1 - 1e-7) k++; if (k === planes.length) { planes.push(p); D.push(d); } else if (d < D[k]) { planes[k] = p; D[k] = d; } }
  return [planes, D];
}
function between4(all, o, clean = 0) {
  const [planes, D] = nearest(all, o, clean);
  let low = -Infinity, at = null; unsure.all++;
  for (let go = 0; go < 6; go++) { // again with planes moved by less than a thousandth of a millimeter, if four planes meet so badly that the steps get lost
    const E = go ? D.map((d, i) => d + 1e-4 * go * ((i * 0.618034 + go * 0.37) % 1)) : D, hold = [...TENT], h = TENT.map(p => p[3]);
    // I: the inverse of the matrix whose rows are [normal, 1] of the four planes
    const I = [[R3, R3, -R3, -R3], [R3, -R3, R3, -R3], [R3, -R3, -R3, R3], [1, 1, 1, 1]].map((r, q) => r.map(v => (q === 3 ? 0.25 : v * 0.75))); let x, lost = true;
    for (let n = 0; n < 200; n++) {
      x = I.map(r => r[0] * h[0] + r[1] * h[1] + r[2] * h[2] + r[3] * h[3]); let worst = 1e-6, j = -1;
      for (let i = 0; i < planes.length; i++) { const p = planes[i], v = p[0] * x[0] + p[1] * x[1] + p[2] * x[2] + x[3] - E[i]; if (v > worst) { worst = v; j = i; } }
      if (j < 0) { lost = false; break; } const p = planes[j], w = [0, 1, 2, 3].map(k => p[0] * I[0][k] + p[1] * I[1][k] + p[2] * I[2][k] + I[3][k]), y = I[3]; let out = -1, least = Infinity;
      for (let k = 0; k < 4; k++) if (w[k] > 1e-7) { const f = max(0, y[k]) / w[k]; if (f < least - 1e-10 || (f < least + 1e-10 && w[k] > w[out])) { least = f; out = k; } } if (out < 0) break;
      for (const r of I) { const f = r[out] / w[out]; for (let k = 0; k < 4; k++) r[k] = k === out ? f : r[k] - w[k] * f; } hold[out] = p; h[out] = E[j];
    }
    // the proof: the ball that is really there, and no larger one, for the four planes that hold it allow none (their shares y are not negative)
    let real = Infinity; for (let i = 0; i < planes.length; i++) { const p = planes[i]; real = min(real, D[i] - p[0] * x[0] - p[1] * x[1] - p[2] * x[2]); } if (real > low) { low = real; at = x; }
    if (!lost && abs(real - x[3]) < 2e-3 && min(...I[3]) > -1e-6 && [0, 1, 2].every(q => abs(hold.reduce((t, p, k) => t + p[q] * I[3][k], 0)) < 1e-5)) return [real, [x[0] + o[0], x[1] + o[1], x[2] + o[2]]];
  }
  unsure.n++; return [low, at.slice(0, 3).map((v, i) => v + o[i])];
}
const AROUND1 = [-1, 0, 1].flatMap(x => [-1, 0, 1].flatMap(y => [-1, 0, 1].map(z => [x, y, z]))).filter(v => v.some(Boolean)).map(v => v.map(x => x / hypot(...v)));
const AROUND = [0, 1, 2].flatMap(k => { const a = 0.55 * k, b = 0.35 * k, c = Math.cos(a), s = Math.sin(a), e = Math.cos(b), f = Math.sin(b); return AROUND1.map(([x, y, z]) => { const X = x * c - y * s, Y = x * s + y * c; return [X * e + z * f, Y, z * e - X * f]; }); });
// the largest new ball in two cells at one moment. a, b: solids, A, B: all solids of the two pieces, built: the moves at which the drawing is a finished building. No chance in it: the same question has one answer
function ball(a, b, A, B, ca, cb, move, built, enough, limit = 0) {
  const x = ca.box, moved = move[0] ? boxOf(ca.P.map(p => go(move, p))) : shifted(x, [...move[1], ...move[1]]), lo = [0, 1, 2].map(i => max(moved[i], cb.box[i])), hi = [0, 1, 2].map(i => min(moved[i + 3], cb.box[i + 3])); if (hi.some((v, i) => v < lo[i])) return null; const mid = lo.map((v, i) => (v + hi[i]) / 2), here = [...lo, ...hi];
  // a plane that goes along with a move
  const along = ([R, d], n) => { const v = R ? go([R, [0, 0, 0]], n) : n; return [v[0], v[1], v[2], n[3] + v[0] * d[0] + v[1] * d[1] + v[2] * d[2]]; }, planes = nearest([...cb.N, ...ca.N.map(n => along(move, n))], mid)[0];
  // the wood that had to do with each other when it was built: cells, seen where they are now
  const old = []; for (const h of built) {
    for (const s of A) for (const c of s.cells) { if (!apart(h[0] ? boxOf(c.P.map(p => go(h, p))) : shifted(c.box, [...h[1], ...h[1]]), here)) old.push(c.N.map(n => along(h, n))); }
    const to = (p => go(move, back(h, p))), Z = to([0, 0, 0]), T3 = move[0] || h[0] ? [0, 1, 2].map(i => minus(to([0, 1, 2].map(k => +(k === i))), Z)) : null, m = [T3 && [0, 1, 2].flatMap(r => T3.map(c => c[r])), Z];
    for (const s of B) for (const c of s.cells) { if (!apart(m[0] ? boxOf(c.P.map(p => go(m, p))) : shifted(c.box, [...Z, ...Z]), here)) old.push(c.N.map(n => along(m, n))); } }
  // the ball must lie outside each old cell, so beyond one of its planes: all ways, the most roomy one first, and only those that can still be better than the best
  let best = 0.05, at = null; const first = between4(planes, mid, planes.length), todo = first[0] > best ? [[first, planes]] : [];
  for (let n = 0; todo.length && n < 600; n++) { let k = 0; for (let i = 1; i < todo.length; i++) if (todo[i][0][0] > todo[k][0][0]) k = i; const [[r, c], P] = todo.splice(k, 1)[0]; if (r <= best + 0.01) break;
    let deep = 0.01, hurt = null; for (const N of old) { let out = -Infinity; for (const q of N) out = max(out, q[0] * c[0] + q[1] * c[1] + q[2] * c[2] - q[3]); if (r - out > deep) { deep = r - out; hurt = N; } }
    if (!hurt) { best = r; at = c; break; } for (const q of hurt) { const N = [...P, [-q[0], -q[1], -q[2], -q[3]]], f = between4(N, mid, planes.length); if (f[0] > best + 0.01) todo.push([f, N]); } }
  if (!at) return null; if (best * 2 > enough || (a.cells.length === 1 && b.cells.length === 1 && !old.length)) return [best * 2, at];
  // a ball can reach over the border of two cells of one solid, and past an old corner: from here on in small steps to all sides
  const worth = p => { const q = back(move, p); let f = min(within(b, p, best), within(a, q, best)); if (f <= best) return f; for (const h of built) { const u = go(h, q), v = back(h, p); for (const s of B) { f = min(f, -within(s, u)); if (f <= best) return f; } for (const s of A) { f = min(f, -within(s, v)); if (f <= best) return f; } } return f; };
  for (let r = max(1, best), n = 0; r > 0.1 && n < 40; n++) { let better = false; for (let i = 0; i < (best * 4 > limit ? 78 : 26); i++) { const d = AROUND[i]; /* more directions where it comes near the limit */ const p = [at[0] + d[0] * r, at[1] + d[1] * r, at[2] + d[2] * r], f = worth(p); if (f > best + 0.01) { best = f; at = p; better = true; break; } } if (!better) r *= 0.5; if (best * 2 > enough) break; }
  return [best * 2, at];
}

// boxes in a tree, to find quickly what a moving box can touch
function tree(L) { if (!L.length) return null; const box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (const { box: b } of L) for (let i = 0; i < 3; i++) { box[i] = min(box[i], b[i]); box[i + 3] = max(box[i + 3], b[i + 3]); } if (L.length < 5) return { box, L }; let k = 0; for (let i = 1; i < 3; i++) if (box[i + 3] - box[i] > box[k + 3] - box[k]) k = i; const S = [...L].sort((a, b) => a.box[k] + a.box[k + 3] - b.box[k] - b.box[k + 3]), h = S.length >> 1; return { box, a: tree(S.slice(0, h)), b: tree(S.slice(h)) }; }
const apart = (a, b) => a[0] >= b[3] || b[0] >= a[3] || a[1] >= b[4] || b[1] >= a[4] || a[2] >= b[5] || b[2] >= a[5];
const ask = (t, box, f) => { if (!t || apart(t.box, box)) return; if (t.L) { for (const s of t.L) if (!apart(s.box, box)) f(s); } else { ask(t.a, box, f); ask(t.b, box, f); } };
const both = (s, u, box, f) => { if (!s || !u || apart(shifted(s.box, box), u.box)) return; if (s.L) { for (const a of s.L) ask(u, shifted(a.box, box), b => f(a, b)); } else { both(s.a, u, box, f); both(s.b, u, box, f); } };
// a box pushed along a way: d: [least shift, greatest shift]
const shifted = (b, d) => [b[0] + d[0], b[1] + d[1], b[2] + d[2], b[3] + d[3], b[4] + d[4], b[5] + d[5]];

// ---- the check of one drawing -> [{ a, b, from, at, deep, limit, n }]: two pieces, where on the slider it begins, where it is deepest, how deep in mm, how many such pairs, and where in the drawing, x y z in mm, seen from the second piece where it stands at the start
export function through(view) {
  if (!view.slide) return []; const look_ = look(view), { L, at } = look_, built = view.built ?? [0], Tm = Array.from({ length: STEPS + 1 }, (_, i) => i / STEPS), n = L.length, D = new Float32Array(n * Tm.length * 3), Dm = new Float32Array(n * Tm.length * 3), turns = new Uint8Array(n), soft = new Set();
  Tm.forEach((t, j) => { const e_ = at(t); for (let k = 0; k < n; k++) { const s = L[k], e = e_(k), o = (k * Tm.length + j) * 3; if (!e) { soft.add(s); continue; } for (let i = 0; i < 3; i++) D[o + i] = (e[12 + i] - s.e[12 + i]) * UNIT; if (soft.has(s)) continue; for (const c of [0, 4, 8]) if (abs(hypot(e[c], e[c + 1], e[c + 2]) - hypot(s.e[c], s.e[c + 1], s.e[c + 2])) > 1e-4 * hypot(s.e[c], s.e[c + 1], s.e[c + 2])) soft.add(s); /* it is squeezed */ if (turns[k]) continue; const big = max(hypot(s.e[0], s.e[1], s.e[2]), hypot(s.e[4], s.e[5], s.e[6]), hypot(s.e[8], s.e[9], s.e[10])); for (const c of [0, 1, 2, 4, 5, 6, 8, 9, 10]) if (abs(e[c] - s.e[c]) > 1e-5 * big) { turns[k] = 1; break; } }
    if (j < STEPS) { const m_ = at((j + MID) / STEPS); for (let k = 0; k < n; k++) { const e = m_(k), o = (k * Tm.length + j) * 3; for (let i = 0; i < 3; i++) Dm[o + i] = e ? (e[12 + i] - L[k].e[12 + i]) * UNIT : D[o + i]; } } });
  if (view.fresh) { const ends = [0, 0.37, 1].map(look_.shape); for (const s of L) { const l = ends.map(f => f(s.k)); if (l.some(q => !q || own(q) !== own(l[0])) || l.some(q => abs(hypot(q.e[0], q.e[1], q.e[2]) - hypot(s.e[0], s.e[1], s.e[2])) > 1e-5)) soft.add(s); } }
  return pairs(look_, L, L.filter(s => !soft.has(s)), [...soft], Tm, D, Dm, turns, built);
}
function pairs(look_, all, S, soft, Tm, D, Dm, turns, built) {
  const J = Tm.length, hits = new Map(), bodies = [];
  // what moves alike is one body
  for (const s of S) { const k = s.k; let b = null; if (!turns[k]) for (const q of bodies) { if (q.turns) continue; let ok = true; const a = k * J * 3, c = q.k * J * 3; for (let j = J * 3 - 1; j >= 0; j--) if (abs(D[a + j] - D[c + j]) > 0.05 || (j < J * 3 - 3 && abs(Dm[a + j] - Dm[c + j]) > 0.05)) { ok = false; break; } if (ok) { b = q; break; } } if (!b) bodies.push((b = { k, L: [], turns: !!turns[k] })); b.L.push(s); s.body = b; }
  for (const s of S) { const [x, y, z, X, Y, Z] = own(s).box, c = []; for (const a of [x, X]) for (const b of [y, Y]) for (const d of [z, Z]) c.push(placed(s, [a, b, d])); s.box = boxOf(c); }
  for (const s of all) Object.defineProperty(s, 'solid', { configurable: true, get() { const v = laid(s); Object.defineProperty(s, 'solid', { value: v }); return v; } });
  const pieces = new Map(); for (const s of S) { const key = (s.piece ?? 'solid ' + s.k) + '|' + s.body.k; s.key = key; (pieces.get(key) ?? pieces.set(key, []).get(key)).push(s); } for (const s of S) s.all = pieces.get(s.key);
  for (const b of bodies) { b.tree = tree(b.L); b.at = j => { const o = (b.k * J + j) * 3; return [D[o], D[o + 1], D[o + 2]]; }; b.mid = j => { const o = (b.k * J + j) * 3; return [Dm[o], Dm[o + 1], Dm[o + 2]]; }; }
  const note = (a, b, at, deep, limit, from = at, p) => { const key = [a.name, b.name].sort().join('|'), h = hits.get(key); if (!h) hits.set(key, { a: a.name, b: b.name, from, at, deep, limit, n: 1, where: p?.map(round) }); else { h.n++; h.from = min(h.from, from); if (deep > h.deep) { h.deep = deep; h.at = at; h.limit = limit; h.where = p?.map(round); } } }, seen = new Map();
  const todo = new Map(), eight = c => [0, 1, 2, 3, 4, 5, 6, 7].map(i => [c[i & 1 ? 3 : 0], c[i & 2 ? 4 : 1], c[i & 4 ? 5 : 2]]), kept = new Map(), pose = t => { let p = kept.get(t); if (!p) { const e = look_.at(t); p = new Map(bodies.map(b => [b, b.turns ? rel(all[b.k].e, e(b.k)) : [[1, 0, 0, 0, 1, 0, 0, 0, 1], [0, 1, 2].map(i => (e(b.k)[12 + i] - all[b.k].e[12 + i]) * UNIT)]])); kept.set(t, p); } return p; };
  const limitOf = (a, b) => min(LIMIT, thin(a) / 2, thin(b) / 2);
  const test = (a, b, ways, made, key) => { // ways: [[move at the beginning, shift along the stretch, part of the stretch -> place of the slider]]
    const limit = limitOf(a, b); let worst = null, begins = 1; const list = [];
    const far = (c, move, way) => { const m = go(move, c.mid), r = c.far; return apart([0, 1, 2].map(i => m[i] - r + min(0, way[i])).concat([0, 1, 2].map(i => m[i] + r + max(0, way[i]))), b.solid.box); }, round_ = c => { if (c.far === undefined) { const x = c.box; c.mid = [0, 1, 2].map(i => (x[i] + x[i + 3]) / 2); c.far = hypot(x[3] - x[0], x[4] - x[1], x[5] - x[2]) / 2 + 1e-6; } return c; }; // however a piece turns, it stays in the ball around it
    for (const [move, way, when] of ways) if (!move[0] || !far(round_(a.solid), move, way)) for (const ca of a.solid.cells) { if (move[0] && far(round_(ca), move, way)) continue; const A = move[0] ? turned(ca, move[0]) : ca, w = shifted(A.box, [0, 1, 2].map(i => move[1][i] + min(0, way[i])).concat([0, 1, 2].map(i => move[1][i] + max(0, way[i])))); if (apart(w, b.solid.box)) continue; for (const cb of b.solid.cells) { if (apart(w, cb.box)) continue; const r = meet(A, cb, move[1], way); if (r && r[3] > limit * 0.5) list.push([ca, cb, move, way, r, when]); } }
    list.sort((p, q) => q[4][3] - p[4][3]); const full = min(thin(a), thin(b)) * 0.9; let left = 400, was = null; // was: the largest ball in the overlap of the built state
    const first = () => { let d = 0; for (const m of made) for (const x of a.all) for (const y of b.all) for (const ca of x.solid.cells) for (const cb of y.solid.cells) { const r = meet(m[0] ? turned(ca, m[0]) : ca, cb, m[1], [0, 0, 0]); if (!r || r[3] <= d) continue; const w = ball(x.solid, y.solid, [], [], ca, cb, m, [], Infinity); if (w) d = max(d, w[0]); } return d; };
    for (const [ca, cb, move, way, [lo, hi, mid, d], when] of list) { if (left-- < 0) break; const some = way[0] || way[1] || way[2] ? [mid, lo + (hi - lo) * 0.02, lo + (hi - lo) * 0.12, lo + (hi - lo) * 0.25, lo + (hi - lo) * 0.5, lo + (hi - lo) * 0.75, lo + (hi - lo) * 0.88, hi - (hi - lo) * 0.02] : [0]; for (const s of some) { const m = [move[0], move[1].map((v, i) => v + way[i] * s)], t = when(s); let r = ball(a.solid, b.solid, a.all.map(x => x.solid), b.all.map(x => x.solid), ca, cb, m, made, full, limit);
      if (!(r?.[0] > limit) && d > limit) { was ??= first(); if (d > was * 1.05 + limit) { r = ball(a.solid, b.solid, [], [], ca, cb, m, [], Infinity); if (r) r = [r[0] - was * 1.05, r[1]]; } }
      if (r && r[0] > limit) { begins = min(begins, t); if (!worst || r[0] > worst[0]) worst = [r[0], t, r[1]]; } } if (worst && worst[0] > full) break; }
    return worst && { deep: worst[0], at: worst[1], from: begins, limit, p: worst[2] };
  };
  for (let p = 0; p < bodies.length; p++) for (let q = p + 1; q < bodies.length; q++) { const A = bodies[p].L.length > bodies[q].L.length ? bodies[q] : bodies[p], B = A === bodies[p] ? bodies[q] : bodies[p]; if (A.turns || B.turns) { turning(A, B); continue; }
    const R = Tm.map((_, j) => minus(A.at(j), B.at(j))), made = built.map(t => [null, R[round(t * STEPS)]]), bent = []; for (let i = 0; i + 1 < J; i++) if (aside(minus(A.mid(i), B.mid(i)), R[i], R[i + 1]) > BENT) bent.push([i, room([A.at(i), A.at(i + 1), A.mid(i)], [B.at(i), B.at(i + 1), B.mid(i)])]);
    const range = [0, 1, 2].map(i => min(...R.map(r => r[i]), ...bent.map(q => q[1][i]))).concat([0, 1, 2].map(i => max(...R.map(r => r[i]), ...bent.map(q => q[1][i + 3])))); const cand = []; both(A.tree, B.tree, range, (a, b) => cand.push([a, b])); if (!cand.length) continue; const W = []; let from = 0; for (const i of [...bent.map(q => q[0]), J - 1]) { if (i > from) for (const [p, q] of stretches(R.slice(from, i + 1))) W.push([p + from, q + from]); from = i + 1; }
    for (const [a, b] of cand) { const near = W.filter(([i, j]) => !apart(shifted(a.box, [0, 1, 2].map(k => min(R[i][k], R[j][k])).concat([0, 1, 2].map(k => max(R[i][k], R[j][k])))), b.box)); const curves = bent.flatMap(([i, box]) => (apart(shifted(a.box, box), b.box) ? [] : follow(A, B, a, b, i))); if (!near.length && !curves.length) continue;
      const single = a.all.length + b.all.length === 2, key = single && alike(a, b, near.flatMap(([i, j]) => [R[i], minus(R[j], R[i]), [i, j, 0]]).concat(curves.flatMap(([p, w, t0, t1]) => [p, w, [t0 * 1e4, t1 * 1e4, 0]])), built.length > 1 || built[0] ? made.map(m => m[1]) : []); let r = key ? seen.get(key) : undefined; if (r === undefined) { r = test(a, b, near.map(([i, j]) => [[null, R[i]], minus(R[j], R[i]), s => { const w = minus(R[j], R[i]), l = w[0] ** 2 + w[1] ** 2 + w[2] ** 2, on = m => { const v = minus(R[m], R[i]); return (v[0] * w[0] + v[1] * w[1] + v[2] * w[2]) / l; }; let m = i; while (m + 1 < j && on(m + 1) < s) m++; const a = on(m), b = on(m + 1); return Tm[m] + (Tm[1] - Tm[0]) * (b > a ? max(0, min(1, (s - a) / (b - a))) : 1); }]).concat(curves.map(([p, w, t0, t1]) => [[null, p], w, s => t0 + (t1 - t0) * s])), made); if (key) seen.set(key, r); }
      if (r) note(a, b, r.at, r.deep, r.limit, r.from, r.p);  } }
  // the way of A seen from B within one step, cut into pieces that are straight. What stays away from the other solid is left out: [[from, shift, t0, t1]]
  function follow(A, B, a, b, i) {
    const out = [], see = t => { const p = pose(t), x = p.get(A)[1], y = p.get(B)[1]; return { t, x, y, r: minus(x, y) }; }, cut = (u, v, deep) => { const m = see(u.t + (v.t - u.t) * MID), q = see(u.t + (v.t - u.t) * 0.71); if (apart(shifted(a.box, room([u.x, v.x, m.x, q.x], [u.y, v.y, m.y, q.y])), b.box)) return;
      if (deep > 20 || max(aside(m.r, u.r, v.r), aside(q.r, u.r, v.r)) <= BENT) return void out.push([u.r, minus(v.r, u.r), u.t, v.t]); const h = see((u.t + v.t) / 2); cut(u, h, deep + 1); cut(h, v, deep + 1); };
    cut(see(Tm[i]), see(Tm[i + 1]), 0); return out;
  }
  // where something turns: small steps, each a short straight stretch
  function turning(A, B) {
    const P = Array.from({ length: J }, (_, i) => { const p = pose(i / STEPS); return seenFrom(p.get(A), p.get(B)); }), made = built.map(t => { const p = pose(t); return seenFrom(p.get(A), p.get(B)); });
    const mids = new Map(), between_ = i => { let m = mids.get(i); if (!m) { const p = pose((i + MID) / STEPS); mids.set(i, (m = seenFrom(p.get(A), p.get(B)))); } return m; };
    // only the stretches in which the boxes come near each other, the way between two steps added on every side, are looked at closely
    const round_ = (s, i) => { const m = between_(i), x = eight(s.box).map(q => go(P[i], q)), y = eight(s.box).map(q => go(P[i + 1], q)), z = eight(s.box).map(q => go(m, q)), far = max(...x.map((q, k) => hypot(...minus(q, z[k])) + hypot(...minus(z[k], y[k])))), b = boxOf([...x, ...y, ...z]); return [b.map((v, k) => (k < 3 ? v - far / 4 : v + far / 4)), far]; };
    // where neither turns against the other, and the middle lies on the line, the way is one straight stretch
    const straight = i => { const [R, d] = P[i], [S, f] = P[i + 1]; if (R.some((v, k) => abs(v - S[k]) > 1e-7)) return null; const [M, m] = between_(i), w = minus(f, d), l = w[0] ** 2 + w[1] ** 2 + w[2] ** 2, u = minus(m, d), s = l ? max(0, min(1, (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / l)) : 0; if (M.some((v, k) => abs(v - R[k]) > 1e-7) || hypot(u[0] - w[0] * s, u[1] - w[1] * s, u[2] - w[2] * s) > 0.05) return null; return [[P[i], w, s => (i + s) / STEPS]]; };
    const fine = new Map(), steps = i => { let l = fine.get(i) ?? straight(i); if (l) fine.set(i, l); if (!l) { let far = max(...A.L.map(s => round_(s, i)[1])), n = 1; while (far / n > FINE && n < 256) n *= 2; l = Array.from({ length: n + 1 }, (_, k) => { const t = (i + k / n) / STEPS, p = pose(t); return [seenFrom(p.get(A), p.get(B)), [0, 0, 0], () => t]; }); fine.set(i, l); } return l; };
    for (let i = 0; i + 1 < J; i++) { if (apart(round_(A.tree, i)[0], B.tree.box)) continue; for (const a of A.L) { const w = round_(a, i)[0]; ask(B.tree, w, b => { const key = a.k * all.length + b.k; (todo.get(key) ?? todo.set(key, [a, b, []]).get(key))[2].push(i); }); } }
    for (const [a, b, l] of todo.values()) { const r = test(a, b, l.flatMap(steps), made); if (r) note(a, b, r.at, r.deep, r.limit, r.from, r.p); } todo.clear();
  }
  // the ground is a piece too
  const G = look_.ground(); if (G !== null) for (const b of bodies) if (!b.turns) for (const s of b.L) { const y0 = s.box[1] - G; let low = 0, at = 0; for (let j = 0; j < J; j++) { const d = b.at(j)[1]; if (d < low) { low = d; at = j / STEPS; } if (j + 1 < J && b.mid(j)[1] < low) { low = b.mid(j)[1]; at = (j + MID) / STEPS; } } const deep = min(-low, -(y0 + low)); if (deep > limitOf(s, s)) note(s, { name: 'the ground' }, at, deep, LIMIT); }
  // what changes its shape has no wood that could be followed: here the overlap itself must not grow beyond that of the built state
  if (soft.length) { const N = 160, before = new Map(), last = new Map(), is = new Set(soft), run = (t, made) => { const f = look_.shape(t), here = [];
      for (const s of all) { let q = f(s.k); if (!q || hypot(q.e[0], q.e[1], q.e[2]) < 1e-9) continue; const was = last.get(s); if (was && own(was) === own(q) && was.e.every((v, i) => v === q.e[i])) q = was; else { const [x, y, z, X, Y, Z] = own(q).box, c = []; for (const a of [x, X]) for (const b of [y, Y]) for (const d of [z, Z]) c.push(placed(q, [a, b, d])); q.box = boxOf(c); q.of = s; last.set(s, q); } here.push(q); }
      const T_ = tree(here); for (const x of here) if (is.has(x.of)) ask(T_, x.box, y => { const a = x.of, s = y.of; if (s === a || (is.has(s) && s.k < a.k) || (a.piece !== undefined && a.piece === s.piece)) return; x.solid ??= laid(x); y.solid ??= laid(y); const limit = limitOf(x, y), key = a.k + '|' + s.k, was = before.get(key) ?? 0; let deep = 0;
        for (const ca of x.solid.cells) for (const cb of y.solid.cells) { if (apart(ca.box, cb.box)) continue; const r = meet(ca, cb, [0, 0, 0], [0, 0, 0]); if (!r || r[3] < max(limit / 2, deep, made ? 0 : was + limit)) continue; const w = ball(x.solid, y.solid, [], [], ca, cb, [null, [0, 0, 0]], [], Infinity); if (w && w[0] > deep) deep = w[0]; } if (made) before.set(key, max(was, deep)); else if (deep - was > limit) note(a, s, t, deep - was, limit); }); };
    for (const t of built) run(t, true); for (let i = 0; i <= N; i++) run(i / N, false); }
  return [...hits.values()].sort((a, b) => b.deep - a.deep);
}
const thin = s => (s.wide ??= min(...[0, 4, 8].map(i => hypot(s.e[i], s.e[i + 1], s.e[i + 2]))) * scale(s) * own(s).thin);
// two pairs of the same shapes that stand to each other and move past each other in the same way, however the whole is turned: one answer for both. Seen from the first solid
const alike = (a, b, ways, built) => { const e = a.e, k = [0, 4, 8].map(i => hypot(e[i], e[i + 1], e[i + 2])), to = (v, r) => [0, 4, 8].map((i, n) => round(((e[i] * v[0] + e[i + 1] * v[1] + e[i + 2] * v[2]) / k[n]) * r)).join(); return [(a.m.userData.shape ?? a.m.geometry).uuid, (b.m.userData.shape ?? b.m.geometry).uuid, k.map(v => round(v * 1e4)), to(b.e.slice(0, 3), 1e4), to(b.e.slice(4, 7), 1e4), to(b.e.slice(8, 11), 1e4), to([12, 13, 14].map(i => (b.e[i] - e[i]) * UNIT), 5), ...ways.concat(built).map(v => to(v, 5))].join('/'); };
const turned = (c, R) => { const f = p => go([R, [0, 0, 0]], p), P = c.P.map(f); return { P, N: c.N.map(n => [...f(n), 0]), E: c.E.map(f), box: boxOf(P) }; };
// how far a point lies beside the straight way from p to q. And: the room in which one that moves through X, seen from one that moves through Y, has to be, with some more where the own way of one of them bends
const aside = (m, p, q) => { const x = q[0] - p[0], y = q[1] - p[1], z = q[2] - p[2], a = m[0] - p[0], b = m[1] - p[1], c = m[2] - p[2], l = x * x + y * y + z * z, s = l ? max(0, min(1, (a * x + b * y + c * z) / l)) : 0; return hypot(a - x * s, b - y * s, c - z * s); };
const room = (X, Y) => { const more = BENT + 3 * max(...[X, Y].flatMap(l => l.slice(2).map(m => aside(m, l[0], l[1])))), e = (l, i, f) => f(...l.map(p => p[i])); return [0, 1, 2].map(i => e(X, i, min) - e(Y, i, max) - more).concat([0, 1, 2].map(i => e(X, i, max) - e(Y, i, min) + more)); };
// the way as straight stretches: [from, to] places in the list
function stretches(R) { const out = []; let i = 0; while (i < R.length - 1) { let j = i + 1; const fits = m => { const w = minus(R[m], R[i]), l = hypot(...w); let last = 0; for (let k = i + 1; k < m; k++) { const v = minus(R[k], R[i]), u = l > 1e-6 ? (v[0] * w[0] + v[1] * w[1] + v[2] * w[2]) / l : 0; if (hypot(v[0] - (l ? w[0] / l : 0) * u, v[1] - (l ? w[1] / l : 0) * u, v[2] - (l ? w[2] / l : 0) * u) > 0.1 || u < last - 0.05) return false; last = u; } return last <= l + 0.05; }; while (j + 1 < R.length && fits(j + 1)) j++; if (hypot(...minus(R[j], R[i])) > 0.05) out.push([i, j]); i = j; } return out; }
// how a solid has moved since the start, as [turn, shift]; and how one that has moved like a looks from one that has moved like b
function rel(e, f) { const k = [0, 4, 8].map(i => e[i] ** 2 + e[i + 1] ** 2 + e[i + 2] ** 2), R = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) R.push([0, 1, 2].reduce((s, i) => s + (f[4 * i + r] * e[4 * i + c]) / k[i], 0)); const o = [12, 13, 14].map(i => e[i] * UNIT), p = [12, 13, 14].map(i => f[i] * UNIT); return [R, [0, 1, 2].map(i => p[i] - R[3 * i] * o[0] - R[3 * i + 1] * o[1] - R[3 * i + 2] * o[2])]; }
function seenFrom([A, a], [B, b]) { const R = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) R.push(B[r] * A[c] + B[3 + r] * A[3 + c] + B[6 + r] * A[6 + c]); const d = minus(a, b); return [R, [0, 1, 2].map(r => B[r] * d[0] + B[3 + r] * d[1] + B[6 + r] * d[2])]; }

// ---- all drawings with a slider: [{ at: 'hang/locks/hook', view }]
export async function drawings(want = []) {
  const J = f => JSON.parse(readFileSync(root + f, 'utf8')), { pieceView } = await import('../draw/piece.js'), out = [], add = (at, v) => { if (v.slide && (!want.length || want.some(w => at === w || at.startsWith(w + '/')))) out.push({ at: `${at}`, view: v }); };
  for (const id of J('sets/order.json')) { for (const v of (await import(`../sets/${id}/draw.js`)).views) add(`${id}/${v.id}`, v); if (!/^locks: none/m.test(readFileSync(`${root}sets/${id}/set.md`, 'utf8'))) for (const v of (await import(`../sets/${id}/locks.js`)).views) add(`${id}/locks/${v.id}`, v); for (const p of id === 'hive' ? (await import('../sets/hive/pieces.js')).CARDS : J(`sets/${id}/pieces.json`)) if (p.draw && p.slide) { const v = pieceView(p); if (p.built) v.built = p.built; add(`${id}/pieces/${v.id}`, v); } }
  for (const v of (await import('../research/prior.js')).views) add('prior/' + v.id, v); return out;
}
export const told = (at, h) => `${at}: ${h.a} runs through ${h.b}, ${h.deep.toFixed(0)} mm deep at ${h.at.toFixed(2)} of the slider, from ${h.from.toFixed(2)}${h.n > 1 ? ` (${h.n} such pairs)` : ''}${h.where ? `, near ${h.where.join(' ')}` : ''}`;
// two workers take one drawing after the other. each(at, hits, seconds) is told as soon as one is done -> Map: at -> hits
export async function every(want = [], each = () => {}, { workers = 2, proof = false } = {}) {
  const all = (await drawings(want)).map(d => d.at), first = /^(mangrove\/seasons|necklace\/house|cuttlebone\/house)$/, heavy = /^(hive|coral|cuttlebone|sewn|mangrove|batwing|pinecone|fungus)/, rank = a => (first.test(a) ? 0 : heavy.test(a) ? 1 : 2), queue = [...(proof ? ['prove'] : []), ...[0, 1, 2].flatMap(n => all.filter(a => rank(a) === n))]; let proved = null; const out = new Map(), odd = new Set();
  await Promise.all(Array.from({ length: Math.min(workers, queue.length) }, () => new Promise((done, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: 'through' }), next = () => (queue.length ? w.postMessage(queue.shift()) : (w.terminate(), done())); w.on('error', no); w.on('message', m => { if (m.ready) return next(); if (m.proved) { proved = m.proved; return next(); } out.set(m.at, m.hits); if (m.odd) odd.add(m.at); each(m.at, m.hits, m.s); next(); }); })));
  return { hits: new Map(all.map(a => [a, out.get(a)])), odd, proved };
}
if (!isMainThread && workerData === 'through') { REACH.on = false; const all = new Map((await drawings()).map(d => [d.at, d.view])); parentPort.on('message', async at => { if (at === 'prove') return parentPort.postMessage({ proved: await (await import('./through-cases.mjs')).prove(through, turnAll) }); const t0 = Date.now(), was = COULD_NOT.size, hits = through(all.get(at)); parentPort.postMessage({ at, hits, s: (Date.now() - t0) / 1000, odd: COULD_NOT.size > was }); }); parentPort.postMessage({ ready: true }); }
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
  const want = process.argv.slice(2); if (want[0] === 'prove') { const { prove } = await import('./through-cases.mjs'), r = await prove(through, turnAll); console.log(r.wrong.length ? r.wrong.join('\n') : `all ${r.n} made-up cases are right, each in ${r.turns} positions`); process.exit(r.wrong.length ? 1 : 0); }
  let bad = 0; const t0 = Date.now(), { odd } = await every(want, (at, h, s) => { bad += h.length > 0; console.log(`${at}  ${h.length ? h.length + ' kinds of hits' : 'free'}  ${s.toFixed(1)} s`); for (const x of h.slice(0, 12)) console.log('   ' + told(at, x)); });
  console.log(`${bad ? bad + ' drawings are wrong' : 'all free'}, ${((Date.now() - t0) / 1000).toFixed(0)} s`); if (odd.size) console.log(`with shapes that were taken as if they had no hollows: ${[...odd].join(', ')}`); process.exitCode = bad ? 1 : 0;
}
