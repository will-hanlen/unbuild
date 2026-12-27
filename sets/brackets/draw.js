// tree of brackets
import { box, stick, band, people, sketch, WOOD, DARK, LOCK, SKIN, STONE } from '../../draw/sketch.js';
const { abs } = Math;
// six layers from arms of 60, 120 and 180 cm: [along x, where they lie, half a row, one arm]. posts: how many stand on each other
const CROWN = [[1, [-0.6, 0.6], 0.9, 1.8], [0, [-0.82, 0, 0.82], 0.9, 1.8], [1, [-0.82, 0, 0.82], 1.2, 1.2], [0, [-1.12, 0, 1.12], 1.2, 1.2], [1, [-1.12, 0, 1.12], 1.8, 1.8], [0, [-1.72, -0.9, 0, 0.9, 1.72], 1.8, 1.8]];
function tree(x, z, { posts = 1, part = 0 } = {}) {
  const s = 0.6, foot = 0.12, top = foot + posts * 1.8, up = l => ({ go: [0, part * (l + 1) * 0.22, 0] }), C = [[-s, -s], [s, -s], [s, s], [-s, s]];
  for (const [a, b] of C) { box('Foot', STONE, [x + a, foot / 2, z + b], [0.24, foot, 0.24]); for (let k = 0; k < posts; k++) box('Post', WOOD, [x + a, foot + (k + 0.5) * 1.8, z + b], [0.09, 1.8, 0.09]); }
  // crossed sticks: one of each pair runs outside of the posts, one inside
  for (let k = 0; k < posts; k++) for (let i = 0; i < 4; i++) for (const e of [1, -1]) { const a = C[i], b = C[(i + 1) % 4], out = [0, 1].map(d => (a[d] === b[d] ? Math.sign(a[d]) * 0.07 * e : 0)), at = (q, y) => [x + q[0] + out[0], foot + k * 1.8 + y, z + q[1] + out[1]]; stick('Crossed stick', DARK, at(a, e < 0 ? 0.1 : 1.7), at(b, e < 0 ? 1.7 : 0.1), 0.05, 0.05); }
  CROWN.forEach(([along, rows, half, one], l) => {
    const y = top + 0.06 + l * 0.2, next = CROWN[l + 1];
    for (const o of rows) for (let m = -half + one / 2; m < half; m += one) box('Arm', WOOD, along ? [x + m, y, z + o] : [x + o, y, z + m], along ? [one, 0.12, 0.08] : [0.08, 0.12, one], up(l));
    if (next) for (const o of rows) for (const q of next[1]) if (abs(q) < half && abs(o) < next[2]) box('Block', LOCK, along ? [x + q, y + 0.1, z + o] : [x + o, y + 0.1, z + q], [0.16, 0.1, 0.16], up(l + 0.5));
  });
  for (const a of [-1.35, -0.45, 0.45, 1.35]) for (const b of [-1.35, -0.45, 0.45, 1.35]) box('Roof tray', SKIN, [x + a, top + 1.16, z + b], [0.898, 0.08, 0.898], up(6.5));
  for (const a of [-0.12, 0.12]) band('Strap', [[x + a, 0.1, z + 0.12], [x + a, top + 1.1, z + 0.12]], 0.018);
}
export const views = [
  sketch('one', 'One tree', 'Four posts, six layers of arms, sixteen trays. Every piece rests on the one below. Two straps hold it all down.', () => { tree(0, 0, { part: 1 }); people([1.5, 1.2]); }, { kind: 'test', slide: 'Lift the layers', look: [32, 6] }),
  sketch('market', 'Market under the trees', 'The crowns meet and make one roof. Some places stay open to the sky.', () => { for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) if ((i !== 2 || j !== 1) && (i || j !== 3)) tree(i * 3.62, j * 3.62); people([1.8, 1.8], [5.4, 9], [9, 5.4], [7.2, 3.6], [16.4, 9]); }, { look: [30, 20] }),
  sketch('galleries', 'Forest of three heights', 'The same tree on one, two or three posts, so that one roof reaches over the next.', () => { [[0, 0, 1], [3.62, 0, 2], [7.24, 0, 3], [0, 3.62, 1], [3.62, 3.62, 1], [7.24, 3.62, 2], [0, 7.24, 1], [7.24, 7.24, 1]].forEach(([x, z, posts]) => tree(x, z, { posts })); people([1.8, 1.8], [5.4, 7.4], [5.4, 1.7]); }, { look: [35, 14] }),
];
