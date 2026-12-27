// Large hives, cell by cell. Every cell is the drawn cell: six walls of 2.4 m, its own frame, and the deep layer on top. From far away the puzzle edges are left out, so thousands of pieces stay light; the counts are the real pieces
import { T } from '../../draw/base.js';
import d from './rooms.json' with { type: 'json' };
import { KIND } from './rooms.js';
import { KIND as DEEP } from './layer.js';
import { join, lift, slab, view } from '../../draw/cut.js';
import { assemble, man, side as part } from '../../draw/assembly.js';
const { PI, cos, sin, sqrt, abs, max, min, hypot, atan2, round } = Math;
export const GLASS = ['Glass strip', 0x8fd0e6], RAIL = ['Railing', 0x8c5a3c];
const t = d.thick, STEP = 2 * hypot(d.faces[0][2][0], d.faces[0][2][2]) + t, WALL = 2400, DEEPNESS = 590, UP = WALL + DEEPNESS, RISE = 1700; // a storey is 2.99 m from floor to floor
// ---- shapes without teeth
const box = (w, h, dz, x = 0, y = 0, z = 0) => new T.BoxGeometry(w, h, dz).translate(x, y, z).toNonIndexed(), hull = P => { const S = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = L => { const o = []; for (const p of L) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (p[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (p[0] - o.at(-2)[0]) <= 1) o.pop(); o.push(p); } o.pop(); return o; }; return [...half(S), ...half(S.reverse())]; };
let geo;
const shapes = () => { if (geo) return geo; geo = {};
  for (const m of ['3', '4']) for (const [n, [k, o]] of Object.entries(d.layout[m])) if (k === 'bar') geo[m + n] = slab([hull(o)], -t / 2, t / 2);
  const r = 1400 / sqrt(3), far = Object.values(d.layout['3']).filter(([k]) => k === 'bar').flatMap(([, o]) => o).filter(p => hypot(...p) > 1300), dirs = []; for (const p of far) { const a = atan2(p[1], p[0]); if (!dirs.some(b => cos(a - b) > 0.9)) dirs.push(a); }
  geo.tri = slab([hull(dirs.map(a => [r * cos(a), r * sin(a)]))], -t / 2 + 4, t / 2 - 4); geo.strip = box(396, 1996, t - 8); geo.rail = join([box(2000, 70, 60, 0, 1000), box(2000, 60, 40, 0, 120), ...[-960, -640, -320, 0, 320, 640, 960].map(x => box(50, 900, 40, x, 550))]);
  // the layer: a beam as two chords and slopes, the floor as triangles
  const A = 2273, beam = [box(A - 180, 60, 60, 0, 520 - 30), box(A - 180, 60, 60, 0, 70)]; for (const s of [-1, 1]) for (const k of [0, 1]) { const g = new T.BoxGeometry(560, 45, 45).rotateZ((s * (k ? 1 : -1) * 50 * PI) / 180).translate(s * (k ? 280 : 700), 280, 0).toNonIndexed(); beam.push(g); }
  geo.beam = join(beam); const e = A / 2 - 8, h = (e * sqrt(3)) / 2; geo.tile = slab([[[-e / 2, -h / 3], [e / 2, -h / 3], [0, (2 * h) / 3]]], 0, 50).rotateX(-PI / 2).translate(0, DEEPNESS - 50, 0); geo.under = geo.tile.clone().translate(0, 60 - DEEPNESS, 0); geo.neck = box(150, DEEPNESS - 20, 150, 0, DEEPNESS / 2, 0); geo.hub = new T.CylinderGeometry(260, 260, 40, 12).translate(0, 500, 0);
  geo.man = join([new T.CapsuleGeometry(170, 1000, 2, 8).translate(0, 700, 0).toNonIndexed(), new T.SphereGeometry(120, 8, 6).translate(0, 1600, 0).toNonIndexed()]); return geo; };
// ---- the grid: q, r on hexagons; side s of a cell looks at its neighbor NEAR[s]
const side = f => round(atan2(f[2][2], f[2][0]) / (PI / 3) - 0.5), at = (q, r) => [STEP * (q * cos(PI / 6)), STEP * (r + q / 2)], WALLS = d.faces.map((f, i) => [f, i]).filter(([f]) => f[1] === 'wall'), ROOF = d.faces.map((f, i) => [f, i]).filter(([f]) => f[1] === 'roof');
const NEAR = Object.fromEntries(WALLS.map(([f]) => { const [x, , z] = f[2], l = hypot(x, z), best = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]].sort((a, b) => { const g = ([q, r]) => { const [u, v] = at(q, r); return -(u * x + v * z) / l; }; return g(a) - g(b); })[0]; return [side(f), best]; }));
export const ring = (q, r) => (abs(q) + abs(r) + abs(q + r)) / 2;
const luck = (...a) => { let h = 2166136261; for (const v of a) { h ^= v + 1000; h = Math.imul(h, 16777619); h ^= h >>> 13; } return ((h >>> 0) % 997) / 997; };
// cells: { q, r, k: storey, hall: no floor above it }. cap(c): a roof on a free top, or else a terrace
export function building({ cells, cap = () => false, cut = () => false, people = [] }) {
  const key = (q, r, k) => `${q},${r},${k}`, has = new Map(cells.map(c => [key(c.q, c.r, c.k), c])), get = (q, r, k) => has.get(key(q, r, k)), list = [], real = {}, add = (n, m) => (real[n] = (real[n] ?? 0) + m), top = c => !get(c.q, c.r, c.k + 1), terrace = c => c && top(c) && !cap(c) && !c.hall;
  const put = (shape, [name, color], c, m, y = 0) => { const [x, z] = at(c.q, c.r), b = m.clone(); b.premultiply(new T.Matrix4().makeTranslation(x, c.k * UP + y, z)); const up = c.k * RISE; list.push({ shape, name, color, base: b, move: e => lift(0, up * e, 0) }); };
  const face = f => { const [, , c, n] = f; return new T.Matrix4().set(n[0], n[1], n[2], c[0], n[3], n[4], n[5], c[1], n[6], n[7], n[8], c[2], 0, 0, 0, 1); }, off = (m, x, y = 0) => m.clone().multiply(new T.Matrix4().makeTranslation(x, y, 0));
  const plates = (c, f, how) => { const m = face(f); if (how === 'open') return; if (how === 'rail') { put('rail', RAIL, c, off(m, 0, -1100)); add(RAIL[0], 1); return; } [-800, -400, 0, 400, 800].forEach((x, i) => { if (how === 'door' && (i === 2 || i === 3)) return; const what = how === 'glass' || how === 'door' ? GLASS : i % 2 ? KIND.frame : KIND.lid; put('strip', what, c, off(m, x)); add(what[0], 1); }); };
  for (const c of cells) {
    if (cut(c)) continue;
    for (const [f] of WALLS) {
      const [dq, dr] = NEAR[side(f)], n = get(c.q + dq, c.r + dr, c.k), below = get(c.q + dq, c.r + dr, c.k - 1), l = luck(c.q, c.r, c.k, side(f)), first = dq > 0 || (!dq && dr > 0), both = n && luck(min(c.q, n.q), min(c.r, n.r), c.k, abs(dq) + 2 * abs(dr));
      for (const b of ['bar 0', 'bar 1', 'bar 2', 'bar 3']) put('4' + b, KIND.bar, c, face(f));
      const how = n && cut(n) ? 'open' : n ? (n.hall && c.hall ? 'open' : n.hall ? (c.k ? (l < 0.6 ? 'rail' : 'glass') : 'open') : c.hall ? 'open' : first && both > 0.55 ? (both > 0.85 ? 'glass' : 'wall') : 'open') : terrace(below) ? (l < 0.5 ? 'door' : 'glass') : !c.k && l < 0.2 ? 'door' : l < 0.55 ? 'glass' : 'wall';
      plates(c, f, how);
    }
    add(KIND.bar[0], 18); add(KIND.key[0], 24);
    if (top(c) && !terrace(c)) { for (const [f] of ROOF) { const m = f[0]; for (const b of Object.keys(d.layout[m])) if (b.startsWith('bar')) put(m + b, KIND.bar, c, face(f)); if (m === 3 || m === '3') { put('tri', KIND.triangle, c, face(f)); add(KIND.triangle[0], 1); } else plates(c, f, c.hall || luck(c.q, c.r, f[2][0]) < 0.25 ? 'glass' : 'wall'); } add(KIND.bar[0], 9); add(KIND.key[0], 24); continue; }
    const turn = (a, r) => new T.Matrix4().makeRotationY(-a).setPosition(r * cos(a), 0, r * sin(a));
    for (let i = 0; i < 6; i++) { const a = (i * PI) / 3; put('neck', DEEP.neck, c, turn(a, 2230), WALL); }
    add(DEEP.neck[0], 6); if (c.hall) continue;                    // a hall has no floor above it: one sees up through the storeys
    put('hub', DEEP.hub, c, new T.Matrix4(), WALL);
    for (let i = 0; i < 6; i++) { const a = (i * PI) / 3, m = a + PI / 6; put('beam', DEEP.beam, c, turn(a, 1136), WALL); put('beam', DEEP.beam, c, new T.Matrix4().makeRotationY(-m - PI / 2).setPosition(1968 * cos(m), 0, 1968 * sin(m)), WALL);
      const A = [2273 * cos(a), 2273 * sin(a)], B = [2273 * cos(a + PI / 3), 2273 * sin(a + PI / 3)], M = [(A[0] + B[0]) / 3, (A[1] + B[1]) / 3], tri = (p, s) => { const u = [p[0] - M[0], p[1] - M[1]], w = s ? [M[0] + u[0] / 2, M[1] + u[1] / 2] : M, g = s ? atan2(u[1], u[0]) : atan2(-M[1], -M[0]) + PI, o = new T.Matrix4().makeRotationY(-g - PI / 2).setPosition(w[0], 0, w[1]); return o; };
      [[[0, 0], 1], [A, 1], [B, 1], [[0, 0], 0]].forEach(([p, s], j) => { put('tile', j === 1 || j === 2 ? DEEP.tilecut : DEEP.tile, c, tri(p, s), WALL); put('under', DEEP.ceiling, c, tri(p, s), WALL); }); }
    for (const [n, k] of [[DEEP.beam, 12], [DEEP.hub, 2], [DEEP.corner, 12], [DEEP.star, 4], [DEEP.tile, 12], [DEEP.tilecut, 12], [DEEP.ceiling, 24], [DEEP.wedge, 48], [DEEP.latch, 48]]) add(n[0], k);
    if (terrace(c)) for (const [f] of WALLS) { const [dq, dr] = NEAR[side(f)], n = get(c.q + dq, c.r + dr, c.k + 1), b = get(c.q + dq, c.r + dr, c.k); if (n || (terrace(b) && !cut(b))) continue; put('rail', RAIL, c, off(face(f), 0, -1200), UP); add(RAIL[0], 1); }
  }
  for (const [x, z, k = 0] of people) list.push({ shape: 'man', color: 0xf2d9c0, base: new T.Matrix4().makeTranslation(x, k * UP, z), move: e => lift(0, max(0, k - 1) * RISE * e, 0) });
  const color = Object.fromEntries([...Object.values(KIND), ...Object.values(DEEP), GLASS, RAIL]);
  return { list, counts: Object.fromEntries(Object.entries(real).sort((a, b) => b[1] - a[1]).map(([n, k]) => [n, { n: k, color: color[n] }])) };
}
// ---- how they are put together: storey by storey. All that stands on one floor comes at once, with its roofs, because walls, railings and roofs reach into each other. A floor comes in six parts
const MIDS = []; for (let q = -9; q <= 9; q++) for (let r = -9; r <= 9; r++) MIDS.push(at(q, r)); const near = p => MIDS.reduce((a, b) => (hypot(b[0] - p.x, b[1] - p.z) < hypot(a[0] - p.x, a[1] - p.z) ? b : a));
const storey = ({ name, low, mid }) => {
  if (man(name) && low < 200) return null; const k = Math.floor(low / UP), r = low - k * UP;
  if (name === 'Neck of a post') return k * 100 + 10; if (/^(Hub|Beam|Floor|Ceiling)/.test(name)) return k * 100 + 20 + part(...near(mid), 6); return (r > 1000 && r < 2100 ? k - 1 : k) * 100;
};
// ---- the buildings
const disk = (R, f = () => true) => { const l = []; for (let q = -R; q <= R; q++) for (let r = -R; r <= R; r++) if (ring(q, r) <= R && f(q, r)) l.push([q, r]); return l; }, stack = (R, high, hall = () => false) => disk(R).flatMap(([q, r]) => Array.from({ length: high(q, r) }, (_, k) => ({ q, r, k, hall: hall(q, r, k) })));
const hill = () => stack(4, (q, r) => max(1, 5 - max(1, ring(q, r))), (q, r) => ring(q, r) < 2), front = c => { return at(c.q, c.r)[1] > 1000; };
const GATE = (q, r) => (q === 0 && r > 0) || (r === 0 && q < 0), court = () => stack(5, (q, r) => (ring(q, r) < 3 || GATE(q, r) ? 0 : max(1, round(2.2 + 1.3 * cos(atan2(at(q, r)[1], at(q, r)[0]) + 1.9)) - (ring(q, r) === 5 ? 1 : 0))));
const mountain = () => { const peaks = [[0, -1, 6.4, 1.05], [-5, 3, 4.6, 1.1], [5, -4, 4.4, 1], [4, 3, 3.4, 1]], courts = [[-2, 3], [3, -1], [-3, -1]]; return stack(8, (q, r) => (courts.some(([a, b]) => ring(q - a, r - b) < 1.5) ? 0 : max(0, round(max(...peaks.map(([a, b, h, s]) => h - s * ring(q - a, r - b))) + 0.6 * luck(q, r))))); };
const AREA = 14.96, say = f => { const l = f(), m = l.filter(c => !c.hall || !c.k).length; return `${l.length} rooms on up to ${max(...l.map(c => c.k)) + 1} storeys, ${(round((m * AREA) / 10) * 10).toLocaleString('en-US')} m² of floor.`; };
const show = (id, name, text, f, more, o) => { let made; const get = () => (made ??= building({ cells: f(), ...more })), v = view(id, name, text, () => ({ geo: shapes(), list: get().list }), { slide: 'Lift the storeys apart', kind: 'flex', near: 0.68, ...o }), build = v.build; v.build = () => { const s = build(); v.counts = get().counts; return s; }; return assemble(v, storey); };
const roofs = p => c => luck(c.q, c.r, 77) < p, NOTE = 'Not drawn: stairs, drainage, insulation.';
export const mega = [
  show('hill', 'A hive to live in', `${say(hill)} ${NOTE}`, hill, { cap: c => ring(c.q, c.r) < 2 || roofs(0.2)(c), people: [[2000, 21500], [-4200, 22500], [3200, 23500], [0, 15900, 1], [8600, 7600, 2]] }, { look: [28, 30] }),
  show('cut', 'The same hive, cut open', 'A hall rises through all storeys. Not calculated: whether posts this tall can stand free.', hill, { cap: c => ring(c.q, c.r) < 2 || roofs(0.2)(c), cut: front, people: [[600, 900], [1500, 300], [-2900, -900], [-7300, -900, 1], [7000, -700, 1], [-6800, -900, 2]] }, { look: [4, 14], near: 0.84 }),
  show('court', 'A ring around a court', `${say(court)} ${NOTE}`, court, { cap: roofs(0.35), people: [[0, 0], [2500, 1800], [-3000, 2500], [1500, 27500]] }, { look: [20, 38] }),
  show('mountain', 'A mountain with three courts', `${say(mountain)} Not calculated at this height. ${NOTE}`, mountain, { cap: roofs(0.3), people: [[0, 38000], [3000, 39000]] }, { look: [30, 34] }),
];
