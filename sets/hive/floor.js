// The deep floor between two storeys of the hive: in every room a ring and spokes of twelve equal flat trusses, 2.4 m from corner to corner. Neighbors meet only at the points, where three posts go up through a star.
// Same as models/hive/layer.py of the old project. Sticks that bend, joints as springs with play. mm, kN, z up. Walls and storms are not in it
import { dot, sub, plus, mul, cross, len, unit, turned } from '../../engine/wood.js';
import { System } from '../../engine/rest.js';
const { PI, SQRT2, abs, cos, sin, sqrt, max, min } = Math, GRID = 2400, SEAM = 110, DEEP = 450, AX = GRID - SEAM * 2 / sqrt(3), LOW = 640, HEAD = 167, HAND = 360, STAR = -79, STAR2 = -529, POST = -570, CELL = 1.5 * sqrt(3) * 2.4 ** 2, z = [0, 0, 1];
export const LATCH = 3.4; // kN that the flat latch over a head holds
// wide, high, N/mm2: stiffness, pull, bending
export const WOODS = { chord: [60, 39, 13800, 23, 29], slope: [45, 39, 13800, 23, 29], hand: [54, 40, 8500, 26, 26], arm: [110, 64, 8500], star: [200, 70, 8500, 26, 26], neck: [120, 120, 13800, 23, 29] };
const BUCKLE = { top: 0.85, low: 0.42, slope: 0.85 }, way = (a, r = 1) => [r * cos(a * PI / 180), r * sin(a * PI / 180), 0], FLOWER = [[0, 0, 0], ...[0, 1, 2, 3, 4, 5].map(k => way(30 + 60 * k, GRID * sqrt(3)))]; // room 0 in the middle
function stick(p, q, kind) {
  const [b, h, E0] = WOODS[kind], E = E0, d = sub(q, p), L = len(d), x = mul(d, 1 / L), c = cross(z, x), y = len(c) < 1e-6 ? [0, 1, 0] : unit(c), R = [x, y, cross(x, y)], K = new Float64Array(144); let S = b * h, Iy = b * h ** 3 / 12, Iz = h * b ** 3 / 12; if (kind === 'neck') { S = 120 ** 2 - 70 ** 2; Iy = Iz = (120 ** 4 - 70 ** 4) / 12; } const J = min(Iy, Iz) * 2;
  for (const [i, k] of [[0, E * S / L], [3, E / 14 * J / L]]) { K[i * 13] += k; K[(i + 6) * 13] += k; K[i * 12 + i + 6] -= k; K[(i + 6) * 12 + i] -= k; }
  for (const [I, v, t, s] of [[Iz, 1, 5, 1], [Iy, 2, 4, -1]]) { const w = [v, t, v + 6, t + 6], M = [[12, 6 * L * s, -12, 6 * L * s], [6 * L * s, 4 * L * L, -6 * L * s, 2 * L * L], [-12, -6 * L * s, 12, -6 * L * s], [6 * L * s, 2 * L * L, -6 * L * s, 4 * L * L]]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[w[i] * 12 + w[j]] += E * I / L ** 3 * M[i][j]; }
  return { K, R, world: turned(K, 12, R) };
}
// rooms: which of the seven of FLOWER have a floor. nopost: 'room corner' without a post below, or a room number for all of its posts. above: rooms with a room on top, whose posts bring P kN each. turned: corners whose plates are turned over, because no post stands there.
// people, own: kN/m2. without: 'spoke 0 2' or 'edge 0 1', trusses left out. sectors: triangles of the floor that are there, for a balcony
export function floor({ rooms = [0], nopost = [], above = [], P = 14, people = 3, own = 1.08, play = 0.3, k = 20, without = [], turnedOver = [], sectors } = {}, wasm) {
  const X = [], f = new Map(), sticks = [], springs = [], V = new Map(), node = p => X.push(p) - 1, load = (i, v) => f.set(i, plus(f.get(i) ?? [0, 0, 0], v)), beam = (a, b, kind, what, where) => sticks.push({ a, b, kind, what, where }), O = [0, 0, 0];
  const spring = (a, b, way, up, down, what, where, ra = O, rb = O) => { const ends = []; for (const [i, s, r] of [[a, -1, ra], [b, 1, rb]]) if (i !== null) ends.push([i, [...mul(way, s), ...mul(cross(r, way), s)]]); springs.push({ ends, up, down, what, where }); }, twist = (a, b, way, k) => springs.push({ ends: [[a, [0, 0, 0, ...mul(way, -1)]], [b, [0, 0, 0, ...way]]], up: [0, k], down: [0, k] });
  const at = (p, h) => plus(p, z, h), both = (a, b, w, l, what, where, ra, rb) => spring(a, b, w, l, l, what, where, ra, rb);
  for (const c of rooms) {
    const C = FLOWER[c], w = (people + own) * CELL / 72, Ht = node(C), Hb = node(at(C, -DEEP)), knots = [{ p: C, t: Ht, b: Hb, hub: true }];
    for (let i = 0; i < 6; i++) {
      const u = way(60 * i), p = plus(C, u, AX), v = plus(C, u, GRID), T = node(p), B = node(at(p, -DEEP)), key = Math.round(v[0]) + ',' + Math.round(v[1]), over = turnedOver.includes(`${c} ${i}`), here = `room ${c}, corner ${i}`; knots.push({ p, t: T, b: B, hub: over, i }); if (!V.has(key)) V.set(key, [node(at(v, STAR)), node(at(v, STAR2))]);
      const [S0, W0] = V.get(key), L = node(at(p, STAR)), L2 = node(at(p, STAR2)); beam(S0, L, 'star', 'star', here); beam(W0, L2, 'star', 'star', here); const [Nt, Ns, Nb, Nr, Pt] = [0, STAR, -DEEP, STAR2, POST].map(h => node(at(p, h))); for (const [m, n] of [[Nt, Ns], [Ns, Nb], [Nb, Nr], [Nr, Pt]]) beam(m, n, 'neck', 'neck', here);
      if (over) for (let h = 0; h < 4; h++) { const r = way(60 * i + 45 + 90 * h, 67); spring(T, Nt, z, null, [0.3, 40, 18], 'foot on turned plate', here, r, r); }
      else { for (const a of [180, 90, -90]) { const r = way(60 * i + a, 75); spring(L, T, z, null, [0, 40, 14], 'plate on star', here, r, r); } for (const a of [120, 180, 240]) { const r = way(60 * i + a, 160); spring(L, T, z, null, [0, 40, 20], 'plate on star', here, r, r); } }
      for (let h = 0; h < 4; h++) { const r = way(60 * i + 45 + 90 * h, 67); spring(Ns, L, z, [1, 40, 18], [0, 40, 18], 'star on neck', here, r, r); both(Nr, L2, z, [1, 20, 10], 'lower star on neck', here, r, r); }
      for (const x of [way(60 * i), way(60 * i + 90)]) { both(T, Nt, x, [play, 20, 25], 'neck in plate', here); both(B, Nb, x, [play, 20, 25], 'neck in low plate', here); for (const [q, l, n] of [[Ns, L, 'neck in star'], [Nr, L2, 'neck in lower star']]) for (const e of [-35, 35]) both(l, q, x, [play, 30, 20], n, here, [0, 0, e], [0, 0, e]); }
      both(B, Nb, z, [2, 5, 3], 'neck in low plate', here); for (const [a, b] of [[T, L], [L, Ns], [B, Nb], [L2, Nr]]) twist(a, b, z, 2e4); load(T, [0, 0, -2 * w]); if (above.includes(c)) load(Nt, [0, 0, -P]);
      if (!nopost.includes(c) && !nopost.includes(`${c} ${i}`)) { const F = node(at(p, POST - 2400)); beam(Pt, F, 'neck', 'post', here); for (const x of [[1, 0, 0], [0, 1, 0], z]) both(null, F, x, [0, 200], x === z ? 'foot' : null, here); springs.push({ ends: [[F, [0, 0, 0, 0, 0, 1]]], up: [0, 1e4], down: [0, 1e4] }); }
    }
    load(Ht, [0, 0, -6 * w]); const ways = [...[0, 1, 2, 3, 4, 5].map(i => ['spoke', i, knots[0], knots[1 + i]]), ...[0, 1, 2, 3, 4, 5].map(i => ['edge', i, knots[1 + i], knots[1 + (i + 1) % 6]])];
    for (const [sort, i, A, B] of ways) {
      const has = g => sectors.includes(g), before = (i + 5) % 6; if (sectors && (sort === 'edge' ? !has(i) : !has(i) && !has(before))) continue; const share = !sectors ? (sort === 'spoke' ? 6 : 3) : 3 * sectors.filter(g => (sort === 'edge' ? g === i : g === i || g === before)).length, tag = `${sort} ${c} ${i}`;
      if (without.includes(tag)) { for (const t of [A.t, B.t]) load(t, [0, 0, -share * w / 2]); continue; } // its load goes to its two ends: floor pieces must bridge
      const u = unit(sub(B.p, A.p)), m = AX / 2, top = [HEAD, HAND, m, AX - HAND, AX - HEAD].map(s => node(plus(A.p, u, s))), low = [HEAD, HAND, LOW, AX - LOW, AX - HAND, AX - HEAD].map(s => node(at(plus(A.p, u, s), -DEEP))), row = (N, kinds, what) => kinds.forEach((x, h) => beam(N[h], N[h + 1], x, what, tag));
      row(top, ['hand', 'chord', 'chord', 'hand'], 'top'); row(low, ['hand', 'chord', 'chord', 'chord', 'hand'], 'low'); for (const [a, b] of [[top[0], low[2]], [low[2], top[2]], [top[2], low[3]], [low[3], top[4]]]) beam(a, b, 'slope', 'slope', tag); load(top[2], [0, 0, -share * w]); const y = cross(z, u);
      for (const [n, plate, out, hub] of [[top[0], A.t, u, A.hub], [top[4], B.t, mul(u, -1), B.hub], [low[0], A.b, u, A.hub], [low[5], B.b, mul(u, -1), B.hub]]) { const tip = node(X[n]), mid = plate === Ht || plate === Hb; beam(plate, tip, 'arm'); spring(tip, n, out, [play, k, mid ? 26 : 20], [play, k, 35], 'head', tag); both(tip, n, y, [0.5, 20, 10], 'head, sideways', tag); const rest = [0.1, 40, 20, 'head rests'], hold = [0.5, 5, LATCH, 'latch']; spring(tip, n, z, hub ? rest : hold, hub ? hold : rest, 'head', tag); twist(tip, n, u, 5e3); }
    }
  }
  for (const [i, v] of [...f]) load(i, [-v[2] / 200, 0, 0]); // everything leans 1 in 200
  const B = []; for (const { a, b } of sticks) B.push(a, b); for (const { ends } of springs) if (ends.length > 1) B.push(ends[0][0], ends[1][0]); const S = new System(X.length, B, wasm, X), ways6 = n => [0, 1, 2, 3, 4, 5].map(q => 6 * n + q);
  for (const s of sticks) { Object.assign(s, stick(X[s.a], X[s.b], s.kind)); S.add([...ways6(s.a), ...ways6(s.b)], s.world); } for (let c = 0; c < S.n; c++) S.K0[S.p[c]] += 1e-3;
  const m = springs.length, ptr = new Int32Array(m + 1); springs.forEach((s, r) => ptr[r + 1] = ptr[r] + 6 * s.ends.length); const idx = new Int32Array(ptr[m]), val = new Float64Array(ptr[m]), lim = new Float64Array(6 * m); springs.forEach((s, r) => { const one = l => (l ? [l[0], l[1] * 1e3, l[2] ?? 0] : [0, 0, 0]); lim.set([...one(s.up), ...one(s.down)], 6 * r); s.ends.forEach(([n, v], e) => v.forEach((x, q) => { idx[ptr[r] + 6 * e + q] = 6 * n + q; val[ptr[r] + 6 * e + q] = x; })); }); S.springs(ptr, idx, val, lim);
  const force = new Float64Array(S.n); for (const [i, v] of f) v.forEach((x, q) => force[6 * i + q] += x * 1e3); const { U, F, ok, steps, left } = S.rest(force, { tol: 0.1, most: 300 });
  const top = {}, put = (what, share, where) => { if (!(top[what]?.share >= share)) top[what] = { share, where }; };
  for (const { a, b, kind, what, where, K, R } of sticks) { const [w, h, , pull, bend] = WOODS[kind]; if (!pull) continue; const g = [...ways6(a), ...ways6(b)].map(q => U[q]), l = [0, 3, 6, 9].flatMap(o => R.map(r => dot(r, g.slice(o, o + 3)))), e = r => l.reduce((s, v, q) => s + K[r * 12 + q] * v, 0), N = e(6), My = max(abs(e(4)), abs(e(10))), Mz = max(abs(e(5)), abs(e(11))), [S, Wy, Wz] = kind !== 'neck' ? [w * h, w * h * h / 6, h * w * w / 6] : what === 'post' ? [9500, 254687, 254687] : [14400, 288000, 288000], c = N > 0 ? 1 : 1 / (BUCKLE[what] ?? 1); put(kind === 'chord' ? what : kind === 'hand' ? 'hand' : what, abs(N) * c / S / pull + (My / Wy + Mz / Wz) / bend, where); if (kind === 'slope') put('glue of a slope', abs(N) / 19e3, where); }
  let feet = 0; springs.forEach((s, r) => { if (s.what === 'foot') feet -= F[r] / 1e3; else if (s.what && F[r]) { const l = F[r] > 0 ? s.up : s.down; put(l[3] ?? s.what, abs(F[r]) / 1e3 / l[2], s.where); } });
  let sag = 0; for (let n = 0; n < X.length; n++) sag = max(sag, -U[6 * n + 2]); return { rest: ok, steps, left, share: max(...Object.values(top).map(t => t.share)), top, sag, feet, nodes: X.length };
}
// Three rooms made one, around a point where no post stands
const open3 = ['0 1', '1 3', '2 5'];
export const FLOORS = { one: {}, high: { rooms: [1, 2, 3, 4, 5, 6] }, below: { rooms: [0, 1, 2, 3, 4, 5, 6], nopost: [0], above: [0, 1, 2] }, room: { rooms: [0, 1, 2], nopost: open3, turnedOver: open3 } };
// strength with safety on the load, sag without
export function testFloor(o, wasm) { const a = floor(o, wasm), b = floor({ ...o, people: 2, own: 0.8, P: (o.P ?? 14) / 1.45 }, wasm); return { ...a, rest: a.rest && b.rest, moves: b.sag }; }
