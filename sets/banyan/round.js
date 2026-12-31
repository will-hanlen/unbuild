// The round hall of jumps/four, cut open: walls like the spokes of a wheel that reach further in with every step. The plates are those of the test, nothing else is drawn. Meters, y up
import { build } from '../../jumps/four/form.js'; import { HILL } from '../../jumps/four/hill.js'; import { box, people, plate } from '../../draw/sketch.js';
const WOOD = 0xb98549, T = 0.08, S = 0.56, { atan2, cos, hypot, PI, sin } = Math;
export function round() {
  const f = build(HILL), cut = (x, z) => z > 0.35, mid = P => [0, 1, 2].map(k => P.reduce((s, p) => s + p[k], 0) / P.length), len = (a, b) => hypot(...a.map((v, k) => v - b[k]));
  for (const p of Object.values(f.plates)) { const P = p.at.map(q => q.map(v => v / 1000)), c = mid(P); if (cut(c[0], c[2])) continue; const [a, b, d, e] = P, lies = Math.abs(a[1] - d[1]) < 0.01, u = b.map((v, k) => v - a[k]);
    const even = P.length === 4 && Math.abs(len(a, b) - len(d, e)) < 0.02 && Math.abs(len(b, d) - len(a, e)) < 0.02 && Math.abs(u[1]) < 0.01, t = T * (p.lay ?? 1) - 0.006, w = len(a, b) - 0.006, h = len(b, d) - 0.006;
    // two plates side by side are drawn as two. A length of its own makes it a ring plate
    const is = (v, x) => Math.abs(v + 0.006 - x) < 0.012, name = is(h, 0.56) && is(w, 1.12) || is(w, 0.56) && is(h, 1.12) ? 'Plate' : is(h, 0.56) && is(w, 0.56) ? 'Half plate' : 'Ring plate', l = hypot(u[0], u[2]), k = Math.round((t + 0.006) / T);
    if (even) for (let q = 0; q < k; q++) { const o = (q - (k - 1) / 2) * T; box(name, WOOD, lies ? c : [c[0] - u[2] / l * o, c[1], c[2] + u[0] / l * o], lies ? [w, T - 0.006, h] : [w, h, T - 0.006], { ry: -atan2(u[2], u[0]) }); } else plate(p.role === 'wedge' ? 'Wedge plate' : 'Ring plate', WOOD, P, T - 0.006); }
  people(...Array.from({ length: 9 }, (_, k) => { const a = PI + 0.2 + k * 0.34, r = k % 2 ? 2.4 : 4; return [r * cos(a), r * sin(a)]; }), [0.4, -0.6], [-0.5, -0.9]);
}
