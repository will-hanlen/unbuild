// weave: whole planks of 2.8 m, their ends outside one stick, their middle inside the next. Plank 6 cm and stick 9 cm allow one curve only: inside radius (1.4^2 - .15^2) / (2 x .15) = 6.46 m
import { box, stick, people, sketch, WOOD, DARK, LOCK, STONE } from '../../draw/sketch.js';
const { sin, cos } = Math;
function weave(steps, rows, { lift = 0, tie = true } = {}) {
  const r0 = (1.4 ** 2 - 0.15 ** 2) / 0.3, st = Math.atan(1.4 / r0), A = (steps * st) / 2, len = rows * 0.4, Y = lift + 0.2 - (r0 + 0.105) * cos(A), on = (i, r, z) => { const t = -A + i * st; return [r * sin(t), r * cos(t) + Y, z]; }, out = i => { const t = -A + i * st; return [sin(t), cos(t), 0]; }, al = i => { const t = -A + i * st; return [cos(t), -sin(t), 0]; };
  for (let r = 0; r < rows; r++) for (const w of [0, 1]) for (let i = 1 - w; i <= steps; i += 2) { const z = 0.1 + r * 0.4 + w * 0.2, m = on(i, r0 + 0.03, z), u = al(i), P = k => m.map((v, q) => v + u[q] * k), lo = i ? -1.4 : 0, hi = i < steps ? 1.4 : 0; stick(hi - lo > 2 ? 'Plank' : 'Half plank', w ? DARK : WOOD, P(lo), P(hi), 0.14, 0.06); }
  for (let i = 0; i <= steps; i++) { for (let k = 0; k < rows / 5; k++) stick('Cross stick', LOCK, on(i, r0 + 0.105, k * 2), on(i, r0 + 0.105, k * 2 + 2), 0.09, 0.09, { up: out(i) }); if (i && i < steps) for (let r = 0; r < rows * 2; r++) box('Yoke', LOCK, on(i, r0 + 0.105, 0.2 + r * 0.2), [0.1, 0.27, 0.04], { rz: A - i * st }); }
  for (const s of [-1, 1]) { const [x, y] = on(s < 0 ? 0 : steps, r0 + 0.105, 0), c = cos(A), q = sin(A); for (let k = 0; k < rows / 5; k++) box('Foot block', STONE, [x + s * c * 0.17, y - q * 0.17, k * 2 + 1], [0.25, 0.68, 1.98], { rz: -s * A }); }
  if (tie) { const n = Math.floor((2 * (on(steps, r0, 0)[0] + 0.1)) / 2.44); for (let r = 0; r < rows; r++) for (let k = 0; k < n; k++) box('Tie board', DARK, [(k - (n - 1) / 2) * 2.44, 0.0225, 0.2 + r * 0.4], [2.44, 0.045, 0.19]); }
}
export const views = [
  sketch('hall', 'Hall, ten meters wide', 'Straight planks of 2.8 meters, over one stick and under the next, become a vault. Plank and stick as they are give one curve only, so this hall is low: a higher one needs thicker sticks.', () => { weave(8, 15, { lift: 0.292 }); people([0, 2.4], [1.4, 4.6], [-1.2, 7.4]); }, { kind: 'test', look: [26, 14] }),
  sketch('bridge', 'Bridge over a street', 'Five and a half meters from pieces one person carries. Woven arches were bridges first. It pushes outwards against both sides, and nobody has calculated what they must hold.', () => { weave(4, 5, { lift: 0.23, tie: false }); people([0, 1, 0.88], [3.6, 2.6]); }, { look: [20, 12], near: 1.02 }),
];
