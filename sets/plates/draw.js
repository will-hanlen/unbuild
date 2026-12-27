// shell of plates: a ball of radius R from flat plates, each touching the ball in its middle, three at every corner. parts: into how many each edge of the twenty triangles is divided
import { stick, plate, people, sketch, WOOD, DARK, LOCK } from '../../draw/sketch.js';
const { cos, PI, hypot, abs, sqrt, round } = Math;
function ball(R, parts) {
  const f = (1 + 5 ** 0.5) / 2, V = [], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], un = v => { const l = hypot(...v); return v.map(x => x / l); };
  for (const a of [1, -1]) for (const b of [f, -f]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
  // one corner straight up
  const up = un(V[1]), ax = un(cr(up, [0, 1, 0])), cs = up[1], sn = sqrt(1 - cs * cs), rot = v => { const k = cr(ax, v), d = dot(ax, v); return v.map((x, i) => x * cs + k[i] * sn + ax[i] * d * (1 - cs)); }, P = new Map(), key = v => v.map(x => Math.round(x * 1e4) + 0).join(), add = v => { const u = un(v), k = key(u); if (!P.has(k)) P.set(k, { n: u, T: [] }); return P.get(k); }, W = V.map(rot);
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if ([[i, j], [j, k], [i, k]].every(([p, q]) => abs(hypot(...V[p].map((x, e) => x - V[q][e])) - 2) < 1e-6)) { const at = (a, b) => add(W[i].map((x, e) => (x * (parts - a - b) + W[j][e] * a + W[k][e] * b) / parts)); for (let a = 0; a < parts; a++) for (let b = 0; a + b < parts; b++) for (const t of [[at(a, b), at(a + 1, b), at(a, b + 1)], ...(a + b < parts - 1 ? [[at(a + 1, b), at(a + 1, b + 1), at(a, b + 1)]] : [])]) { const [n, m, o] = t.map(p => p.n), d = dot(n, cr(m, o)), x = [cr(m, o), cr(o, n), cr(n, m)], c = [0, 1, 2].map(e => (R * (x[0][e] + x[1][e] + x[2][e])) / d); t.forEach(p => p.T.push(c)); } }
  return [...P.values()].map(({ n, T }) => { const e = un(cr(n, abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), g = cr(n, e); return { n, P: T.sort((p, q) => Math.atan2(dot(p, g), dot(p, e)) - Math.atan2(dot(q, g), dot(q, e))) }; });
}
const BALL = ball(2.4, 4), same2 = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6;
// half a ball of 2.4 m, four kinds of plate, the heaviest 9.6 kg. door: leaves out plates by the direction they look
function dome(x, z, door = () => false, part = 0) {
  const on = BALL.filter(q => q.n[1] > -0.02 && !door(q.n)), y = -Math.min(...on.flatMap(q => q.P.map(p => p[1]))) + 0.09, at = p => [p[0] + x, p[1] + y, p[2] + z], go = n => (part ? { go: n.map(v => v * part) } : {}), seen = [];
  for (const { n, P } of on) { plate(P.length === 5 ? 'Plate with five sides' : 'Plate with six sides', WOOD, P.map(at), 0.1, { ...go(n), out: n });
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], o = seen.find(e => (same2(e.p, q) && same2(e.q, p)) || (same2(e.p, p) && same2(e.q, q))); if (!o) { seen.push({ p, q, n }); return; } const m = p.map((v, k) => (v + q[k]) / 2), l = hypot(...p.map((v, k) => q[k] - v)), u = p.map((v, k) => (q[k] - v) / l), a = n.map((v, k) => v + o.n[k]), h = hypot(...a), out = a.map(v => v / h), to = [u[1] * out[2] - u[2] * out[1], u[2] * out[0] - u[0] * out[2], u[0] * out[1] - u[1] * out[0]], e = (d, r, w) => at(m.map((v, k) => v + u[k] * d + out[k] * r + to[k] * w)), t = Math.min(0.4, l - 0.04) / 2;
      stick('Tongue', DARK, e(-t, 0, 0), e(t, 0, 0), 0.06, 0.012, { ...go(n), up: out }); stick('Hook plate', LOCK, e(0, -0.03, -0.08), e(0, -0.03, 0.08), 0.012, 0.05, { ...go(n), up: out }); }); }
}
const doorway = (...to) => n => n[1] < 0.55 && to.some(t => cos(Math.atan2(n[2], n[0]) - t) > 0.88);
export const views = [
  sketch('room', 'One round room', 'Four kinds of plate, half a square meter each, three at every corner. That alone makes it stiff. 4.7 meters wide inside.', () => { dome(0, 0, doorway(PI / 2), 0.8); people([0.2, 0.6], [0, 3.6]); }, { kind: 'test', slide: 'Pull the plates apart', look: [18, 18] }),
  sketch('caves', 'Chain of caves', 'Rooms side by side, all of one size, because another size needs other plates. No post, no beam. The piece that joins two doors is still missing.', () => { const D = 5.15, C = [[0, 0], [D, 0], [1.5 * D, D * sqrt(0.75)], [2.5 * D, D * sqrt(0.75)]], way = (a, b) => Math.atan2(C[b][1] - C[a][1], C[b][0] - C[a][0]); C.forEach(([x, z], i) => dome(x, z, doorway(...(i ? [way(i, i - 1)] : [PI / 2]), ...(i < 3 ? [way(i, i + 1)] : [])))); people([-0.4, 3.4], [5.4, 0.3], [9.5, 0.6]); }, { look: [24, 26] }),
];
