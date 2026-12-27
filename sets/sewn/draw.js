// Sewn plates: triangles and squares with one length of edge, laced with crossed cord. They touch along the inner edge of their rims. The room is the one the engine judged (models/sewn/room.py); the others are ideas from the same pieces
import { plate, people, sketch, stick, WOOD, DARK, LOCK, WOOL, STONE } from '../../draw/sketch.js';
const { sin, cos, tan, PI, hypot, sqrt, abs } = Math, A = 1.14, BACK = 0.0042, THICK = 0.0522, SILL = 0.06, D = PI / 5, R = A / 2 / sin(PI / 10);
const HB = A * sqrt(1 - 1 / (4 * cos(PI / 20) ** 2)), HC = A * sqrt(1 - 1 / (4 * sin(PI / 5) ** 2)), RP = A / 2 / sin(PI / 5); // height of a band of triangles, of each step of the roof; ring in the roof
const sub = (a, b) => a.map((v, i) => v - b[i]), add = (a, b, t = 1) => a.map((v, i) => v + b[i] * t), len = v => hypot(...v), un = v => v.map(x => x / len(v)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mean = P => P.reduce((a, p) => add(a, p), [0, 0, 0]).map(v => v / P.length), key = p => p.map(v => Math.round(v * 200)).join();
// faces: { P: corners, name }. in_: a point inside. part: how far the plates are pulled apart. open: edges without cord (a door)
function laced(faces, in_, part = 0) {
  laced.last = faces;
  // all plates move away from the middle of the floor by the same share of their distance, so none gets in the way of another
  const edges = new Map(), out = [], far = (p, k) => [(p[0] - in_[0]) * k, p[1] * k, (p[2] - in_[2]) * k];
  for (const { P, name } of faces) {
    const c = mean(P); let n = un(cr(sub(P[1], P[0]), sub(P[2], P[0]))); if (dot(n, sub(c, in_)) < 0) n = n.map(v => -v);
    const go = part ? { go: far(c, part), when: [0.34, 1] } : {}, N = P.length, side = P.map((p, i) => { const u = un(sub(P[(i + 1) % N], p)), w = cr(n, u); return { p, u, w: dot(w, sub(c, p)) > 0 ? w : w.map(v => -v) }; });
    const inner = P.map((p, i) => { const a = side[(i + N - 1) % N], b = side[i], s = 1 + dot(a.w, b.w); return add(add(p, a.w, BACK / s), b.w, BACK / s); }); // each edge moved in by 4 mm: the bevel of 5.5 degrees, drawn straight
    plate(name, name === 'Square' ? WOOL : WOOD, inner.map(p => add(p, n, THICK / 2)), THICK, { ...go, out: n });
    P.forEach((p, i) => { const q = P[(i + 1) % N], k = [key(p), key(q)].sort().join('|'); (edges.get(k) ?? edges.set(k, { p, q, at: [] }).get(k)).at.push({ n, w: side[i].w }); });
  }
  for (const { p, q, at } of edges.values()) {
    if (at.length < 2) { out.push([p, q]); continue; }
    const u = un(sub(q, p)), L = len(sub(q, p)), N = Math.round((L / A) * 12);
    for (let k = 0; k < N; k++) { const m = add(p, u, 0.16 + ((L - 0.32) * (k + 0.5)) / N), on = (f, h) => add(add(m, f.w, 0.03), f.n, h), [a, b] = at; for (const [f, g, t] of [[a, b, 0], [b, a, 0.13]]) { const top = on(f, THICK + 0.004), low = on(g, -0.004); stick(null, LOCK, top, low, 0.008, 0.008, part ? { go: [[t, t + 0.14, un(sub(top, low)).map(v => v * 0.1)], [0.27, 1, far(add(p, u, L / 2), part * 1.3)]] } : {}); } } // a cord is drawn out along itself
  }
  return out; // edges with one plate only
}
const pt = (r, t, y) => [r * cos(t), y, -r * sin(t)];
// a ten-sided room: two bands of triangles, a roof of squares and triangles. doors: sides 0..9. turn, at: where it stands
function room(at = [0, 0], turn = 0, doors = [0], part = 0) {
  const V = (b, k) => pt(R, turn + (k + (b % 2) / 2) * D, SILL + b * HB), P = m => pt(RP, turn + (2 * m + 1.5) * D, SILL + 2 * HB + HC), T = pt(0, 0, SILL + 2 * HB + 2 * HC), F = [], put = (name, ...P) => F.push({ name, P });
  for (let k = 0; k < 10; k++) { const by = doors.some(d => k === d), beside = doors.some(d => k === (d + 9) % 10), after = doors.some(d => k === (d + 1) % 10);
    if (!by) put('Triangle', V(0, k), V(0, k + 1), V(1, k)); if (!by && !after) put('Triangle', V(1, k), V(1, k - 1), V(0, k));
    if (!by && !beside) put('Triangle', V(1, k), V(1, k + 1), V(2, k + 1)); if (!by) put('Triangle', V(2, k + 1), V(2, k), V(1, k)); }
  for (const d of doors) { put('Leaf beside the door', V(0, d), V(2, d), V(1, d - 1)); put('Leaf beside the door', V(0, d + 1), V(1, d + 1), V(2, d + 1)); }
  for (let m = 0; m < 5; m++) { put('Square', V(2, 2 * m), V(2, 2 * m + 1), P(m), P(m - 1)); put('Triangle', V(2, 2 * m + 1), V(2, 2 * m + 2), P(m)); put('Triangle', P(m - 1), P(m), T); }
  const to = p => [p[0] + at[0], p[1], p[2] + at[1]], rim = laced(F.map(f => ({ ...f, P: f.P.map(to) })), to([0, SILL + HB, 0]), part);
  for (const [p, q] of rim) if (p[1] < SILL + 0.01 && q[1] < SILL + 0.01) { const u = un(sub(q, p)); stick('Sill', STONE, add(add(p, u, 0.018), [0, -0.035, 0]), add(add(q, u, -0.018), [0, -0.035, 0]), 0.08, 0.05); }
  // two halves of a frame in each door
  for (const d of doors) { const a = to(V(0, d)), b = to(V(0, d + 1)), u = un(sub(b, a)), h = 2 * HB, o = un(sub(add(a, u, A / 2), [at[0], a[1], at[1]])).map(v => v * 0.0225), m = add(add(a, u, A / 2), o); for (const [r, s] of [[a, 1], [b, -1]]) { const q = add(r, o); const f = add(q, u, s * 0.0605); stick('Half door frame', LOCK, f, add(f, [0, h - 0.0005, 0]), 0.12, 0.045, { up: o }); stick(null, LOCK, add(add(q, u, s * 0.1205), [0, h - 0.0605, 0]), add(m, [0, h - 0.0605, 0]), 0.045, 0.12); } }
}
const REACH = R * cos(D / 2) + 0.0475; // from the middle of a room to the plane where two door frames meet
// a ring of ten rooms: each has a door to the next at 144 degrees, so the ring closes around a court almost 8 m wide
const RING = Array.from({ length: 10 }, (_, i) => { const a = i * D, r = REACH / sin(PI / 10); return { at: [r * cos(a), -r * sin(a)], turn: a + PI - 2.5 * D }; });
export const views = [
  sketch('room', 'One room, one door', 'Ten square meters from 51 plates and a door frame. Any plate can be unlaced and taken out by itself.', () => { room([0, 0], -PI / 2, [0], 0.4); people([0.2, 0.3], [0, 3.2]); }, { kind: 'test', slide: 'Pull the plates apart', look: [24, 16] }),
  sketch('court', 'Ten rooms around a court', 'The two doors of a ten-sided room stand at an angle of 144 degrees, so ten rooms close a ring. Five also open to the court.', () => { RING.forEach(({ at, turn }, i) => room(at, turn, i % 2 ? [0, 4] : [0, 2, 4])); people([0, 0], [0.9, 0.5], [-2, 1.4], [1.4, -2]); }, { look: [30, 38] }),
];
