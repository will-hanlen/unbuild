// filled feet: a box of two foot boards and two cross boards, slotted into each other, 54 bags of 10 kg in it
import { box, stick, people, sketch, WOOD, DARK, LOCK, WOOL, STONE } from '../../draw/sketch.js';
const { sin, cos, PI, floor, sqrt } = Math;
function foot(at, y, ry, { bags = 54, lids = [-0.3, 0.3], left = true } = {}) {
  const c = cos(ry), s = sin(ry), p = (a, h, b) => [at[0] + a * c + b * s, y + h, at[1] - a * s + b * c], o = { ry };
  for (const b of [-0.45, 0.45]) box('Foot board', DARK, p(0, 0.225, b), [1.2, 0.45, 0.03], o); for (const a of [-0.5, 0.5]) box('Cross board', DARK, p(a, 0.225, 0), [0.025, 0.45, 1], o);
  for (let i = 0; i < bags; i++) box('Bag of gravel', STONE, p(-0.32 + (i % 3) * 0.32, 0.0375 + floor(i / 9) * 0.075, -0.28 + (floor(i / 3) % 3) * 0.28), [0.32, 0.075, 0.28], o);
  for (const a of lids) for (const b of [-0.25, 0.25]) box('Lid', WOOL, p(a, 0.465, b), [0.6, 0.03, 0.5], o);
}
// a rib between two boxes: a pair of legs, in their middle layer a prop and a rafter. p: outwards, up, along the wall
function leaning(p, u, rafter, wedges) {
  for (const b of [-0.045, 0.045]) stick('Leg plank', WOOD, p(0, 0, b), p(0, 3.1, b), 0.14, 0.045, { up: u }); stick('Prop', LOCK, p(-0.8, 0.09, 0), p(0, 0.09 + sqrt(2.2 ** 2 - 0.64), 0), 0.14, 0.045, { up: u }); stick('Rafter plank', WOOD, p(...rafter[0], 0), p(...rafter[1], 0), 0.14, 0.045, { up: u });
}
export const views = [
  sketch('house', 'House on weight', 'Boxes full of gravel hold a light frame down. No screws in the ground. The lids are benches. Every rib stands between two boxes.', () => { const a = 0.48, X = 2.6, end = X - 0.035; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const p = (x, y, z) => [s * (X + x), y, i * 1.2 + z]; leaning(p, [0, 0, 1], [[(3.1 * cos(a) - end), 3 - (3.1 * cos(a) - end) * Math.tan(a)], [-end, 3 + end * Math.tan(a)]]); for (const e of [-1, 1]) if (!(s > 0 && i + (e > 0 ? 1 : 0) === 4)) box('Wedge', LOCK, p(0, 0.25, e * 0.10125), [0.06, 0.3, 0.0675]); } for (let i = 0; i < 8; i++) for (const s of [-1, 1]) if (s < 0 || i !== 4) foot([s * (X - 0.35), (i - 0.5) * 1.2], 0, 0, { lids: [-s * 0.3] }); people([0.3, 4], [0, 9]); }, { kind: 'test', look: [32, 16] }),
  sketch('theater', 'Round theater', 'The seats are boxes, and the last row is full of gravel. Its weight holds a ring of legs with a small roof. A roof over the whole circle would need longer pieces than this set has.', () => { for (let r = 0; r < 3; r++) { const R = 3.6 + r * 1.05, d = 2 * Math.atan(0.64 / (R - 0.5)), n = floor((PI * 1.44) / d); for (let i = 0; i < n; i++) { const t = -PI * 0.22 + (PI * 1.44 - n * d) / 2 + (i + 0.5) * d, at = q => [q * cos(t), -q * sin(t)]; for (let l = 0; l <= r; l++) foot(at(R), l * 0.45, t + PI / 2, { bags: r === 2 && l === 0 ? 54 : 0, lids: l === r ? [-0.3, 0.3] : [] }); if (r === 2 && i) { const e = t - d / 2, p = (x, y, z) => [(6.13 + x) * cos(e) - z * sin(e), y, -(6.13 + x) * sin(e) - z * cos(e)]; leaning(p, [-sin(e), 0, -cos(e)], [[1.45, 2.47], [-1.45, 3.566]]); for (const q of [-1, 1]) box('Wedge', LOCK, p(0, 0.25, q * 0.1065), [0.06, 0.3, 0.078], { ry: e }); } } } people([0, 0.6], [0.8, -3.7, 0.5], [-3.6, -1.7, 0.5], [4.6, -0.6, 0.95]); }, { look: [12, 28] }),
];
