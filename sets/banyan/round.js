// The round hall of jumps/four, cut open: walls like the spokes of a wheel that reach further in with every step. The plates are those of the test, floors and gardens are drawn. Meters, y up
import { build } from '../../jumps/four/form.js'; import { HILL } from '../../jumps/four/hill.js'; import { box, people, plate, some } from '../../draw/sketch.js';
const WOOD = 0xb98549, FLOOR = 0xe9dfc8, EARTH = 0x8c6a4a, GREEN = [0x7d9b5a, 0x5f8a4c, 0x94ad5c, 0x4f7a50], T = 0.08, S = 0.56, { atan2, cos, hypot, PI, sin } = Math;
export function round() {
  const f = build(HILL), cut = (x, z) => z > 0.35, mid = P => [0, 1, 2].map(k => P.reduce((s, p) => s + p[k], 0) / P.length), len = (a, b) => hypot(...a.map((v, k) => v - b[k])), n = f.fins, turn = 2 * PI / n;
  for (const p of Object.values(f.plates)) { const P = p.at.map(q => q.map(v => v / 1000)), c = mid(P); if (cut(c[0], c[2])) continue; const [a, b, d, e] = P, lies = Math.abs(a[1] - d[1]) < 0.01, u = b.map((v, k) => v - a[k]);
    const even = P.length === 4 && Math.abs(len(a, b) - len(d, e)) < 0.02 && Math.abs(len(b, d) - len(a, e)) < 0.02 && Math.abs(u[1]) < 0.01, t = T * (p.lay ?? 1) - 0.006, w = len(a, b) - 0.006, h = len(b, d) - 0.006;
    // two plates side by side are drawn as two. A length of its own makes it a ring plate
    const is = (v, x) => Math.abs(v + 0.006 - x) < 0.012, name = is(h, 0.56) && is(w, 1.12) || is(w, 0.56) && is(h, 1.12) ? 'Plate' : is(h, 0.56) && is(w, 0.56) ? 'Half plate' : 'Ring plate', l = hypot(u[0], u[2]), k = Math.round((t + 0.006) / T);
    if (even) for (let q = 0; q < k; q++) { const o = (q - (k - 1) / 2) * T; box(name, WOOD, lies ? c : [c[0] - u[2] / l * o, c[1], c[2] + u[0] / l * o], lies ? [w, T - 0.006, h] : [w, h, T - 0.006], { ry: -atan2(u[2], u[0]) }); } else plate(p.role === 'wedge' ? 'Wedge plate' : 'Ring plate', WOOD, P, T - 0.006); }
  // floors between the walls, a garden wherever nothing stands on the floor above
  const at = (i, r, y) => { const a = turn * i; return [r * cos(a), y, r * sin(a)]; }, x0 = Math.hypot(f.plates['f0.a.0.' + HILL.inn[0]].at[0][0], 0) / 1000 - HILL.inn[0] * S, R = k => x0 + k * S;
  for (let i = 0; i < n; i++) { const g = turn * (i + 0.5); if (cut(R(12) * cos(g), R(12) * sin(g) - 1.2)) continue; for (let s = 1; s <= 3; s++) { const y = 6 * s * S, from = HILL.inn[6 * s - 1], to = HILL.out[6 * s - 1], next = s < 3 ? HILL.out[6 * s] : 0, edge = (r, d) => { const q = (0.36 + d) / r; return [turn * i + q, turn * (i + 1) - q]; }, strip = (name, c, r0, r1, yy, th, d = 0) => { const [a, b] = edge(r0, d), [e, h] = edge(r1, d); if (b - a < 0.02) return; plate(name, c, [[r0 * cos(a), yy, r0 * sin(a)], [r0 * cos(b), yy, r0 * sin(b)], [r1 * cos(h), yy, r1 * sin(h)], [r1 * cos(e), yy, r1 * sin(e)]], th); };
      strip('Floor', FLOOR, R(Math.max(from, s === 3 ? 3 : 0)), R(to), y + 0.05, 0.05); const r0 = R(s === 3 ? 3 : next) + 0.3, r1 = R(to) - 0.35; strip('Garden', EARTH, r0, r1, y + 0.25, 0.3, 0.12);
      for (let k = 0; k < 14; k++) { const r = r0 + 0.25 + (r1 - r0 - 0.5) * some(k, i, s), w = (turn / 2 - 0.8 / r) * (2 * some(i, k, s + 7) - 1); if (turn / 2 < 0.8 / r) continue; const q = 0.25 + 0.45 * some(s, i, k); box('Plants', GREEN[k % 4], [r * cos(g + w), y + 0.4 + q / 2, r * sin(g + w)], [0.4, q, 0.4], { ry: k }); } } }
  plate('Skylight', 0x9cc4cf, Array.from({ length: 16 }, (_, k) => [1.35 * cos(k * PI / 8), 18 * S + 0.16, 1.35 * sin(k * PI / 8)]), 0.04);
  plate('Floor', FLOOR, Array.from({ length: 25 }, (_, k) => [6.9 * cos(PI + k * PI / 24), 0.03, 6.9 * sin(PI + k * PI / 24)]), 0.03);
  for (const r of [3.2]) for (let k = 0; k < 7; k++) { const a = PI + 0.35 + k * 0.41; box('Table', WOOD, [r * cos(a), 0.72, r * sin(a)], [1.15, 0.07, 0.8], { ry: -a + PI / 2 }); }
  const on = (i, k, s) => { const g = turn * (i + 0.5); return [R(k) * cos(g), R(k) * sin(g), 6 * s * S + 0.05]; }; // in the middle between two walls, on the floor of a storey
  people(...Array.from({ length: 9 }, (_, k) => { const a = PI + 0.2 + k * 0.34, r = k % 2 ? 2.4 : 4; return [r * cos(a), r * sin(a)]; }), [0.4, -0.6], [-0.5, -0.9], on(8, 12.2, 1), on(15, 12.2, 1), on(9, 11.5, 2), on(11, 3.6, 3));
}
