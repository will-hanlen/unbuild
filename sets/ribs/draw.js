// close ribs: whole planks of 244 and 122, 19 wide, in two layers with plates between them. leg and roof (its inner line) count planks of 122, so a rib comes in few sizes only
import { box, stick, plate, people, sketch, WOOD, DARK, LOCK, WOOL, STONE, some } from '../../draw/sketch.js';
const { sin, cos, sqrt } = Math;
const LAYERS = { 1: [[1], [1]], 2: [[2], [1, 1]], 3: [[2, 1], [1, 2]], 4: [[2, 2], [1, 2, 1]] }, RUNGS = { leg: { 1: [0.4], 2: [0.2, 0.7, 1.22, 1.75], 3: [0.2, 0.7, 1.22, 1.83, 2.44, 2.95] }, roof: { 1: [0.85], 2: [0.85, 1.53, 2.2], 3: [0.85, 1.53, 2.2, 2.75, 3.4] } };
function rib(leg, roof, { at = [0, 0], turn = 0, go } = {}) {
  const U = 1.22, D = 0.35, X = roof * U * 0.8 + D + 0.057, top = 0.12 + leg * U, K = top + 0.365, end = (X - 0.057) / 0.8, p = (x, y, z = 0) => [at[0] + x * cos(turn) + z * sin(turn), y, at[1] - x * sin(turn) + z * cos(turn)], up = [sin(turn), 0, cos(turn)], n = up, o = { go };
  const pair = (x, y, a) => box('Wedge pair', LOCK, p(x, y), [0.04, 0.04, 0.14], { ry: turn, rz: a, go });
  for (const s of [-1, 1]) {
    const P = (l, d) => [s * (X - l * 0.8 - d * 0.6), K + l * 0.6 - d * 0.8], a = -s * Math.atan2(0.6, 0.8), line = (n0, from, to, count) => LAYERS[count].forEach((list, k) => { let l = 0; for (const c of list) { stick('Plank', WOOD, p(...n0(from + l * U), (k ? 1 : -1) * 0.024), p(...n0(from + (l + c) * U), (k ? 1 : -1) * 0.024), 0.19, 0.024, { ...o, up }); l += c; } });
    for (const d of [0, D]) line(y => [s * (X - d), y], 0.12, top, leg);
    line(l => P(l, 0), end - (roof + 1) * U, end, roof + 1); line(l => P(l + 0.175, D), 0, 0, roof);
    for (const y of RUNGS.leg[leg]) { box('Rung plate', DARK, p(s * (X - D / 2), 0.12 + y), [0.54, 0.28, 0.024], { ry: turn, go }); for (const d of [0, D]) for (const e of [-0.1, 0.1]) pair(s * (X - d), 0.12 + y + e, 0); }
    for (const l of RUNGS.roof[roof]) { box('Rung plate', DARK, p(...P(l, D / 2)), [0.28, 0.54, 0.024], { ry: turn, rz: a, go }); for (const d of [0, D]) for (const e of [-0.1, 0.1]) pair(...P(l + e, d), a); }
    plate('Knee plate', LOCK, [[s * (X + 0.095), top - 0.45], [s * (X - D - 0.095), top - 0.45], P(0.65, D + 0.095), P(0.65, -0.095), P(0, -0.095)].map(q => p(...q)), 0.024, { go, out: n });
    for (const d of [0, D]) for (const c of [-0.04, 0.04]) { for (const e of [0.05, 0.4]) pair(s * (X - d + c), top - e, 0); for (const e of [0.225, 0.575]) pair(...P(e, d + c), a); }
    for (const d of [0, D]) for (const e of [0.1, 0.3]) pair(...P(end - (d ? D * 0.75 - 0.175 + 0.0875 : 0) - e, d), a);
    box('Foot block', STONE, p(s * (X - D / 2), 0.06), [0.54, 0.12, 0.2], { ry: turn, go });
  }
  const R = l => (s, d) => [s * (X - l * 0.8 - d * 0.6), K + l * 0.6 - d * 0.8], q = R(end - 0.45); plate('Ridge plate', LOCK, [q(-1, -0.095), [0, K + end * 0.6 + 0.076], q(1, -0.095), q(1, D + 0.095), q(-1, D + 0.095)].map(v => p(...v)), 0.024, { go, out: n });
  return { p, X, top };
}
export const views = [
  sketch('house', 'A long house', 'A light frame every ninety centimeters, from whole planks and plates. Shelves, wool, doors and windows fit between them, nothing is cut.', () => {
    let X; const g = i => [0, 0, (i - 4.5) * 0.28]; for (let i = 0; i < 10; i++) X = rib(2, 2, { at: [0, i * 0.9], go: g(i) }).X;
    for (let i = 0; i < 9; i++) { for (let q = 0; q < 26; q++) box('Board', WOOL, [-1.84 + q * 0.147, 0.132, i * 0.9 + 0.45], [0.14, 0.024, 0.876], { go: g(i + 0.5) }); for (const s of [-1, 1]) if (some(i, s) > 0.4) for (const y of [0.32, 0.82, 1.34]) box('Board', WOOL, [s * (X - 0.175), y, i * 0.9 + 0.45], [0.14, 0.024, 0.876], { go: g(i + 0.5) }); }
    // four slanted planks in each long wall: from the foot of one rib to the head of the fourth, joined on a rib
    for (const s of [-1, 1]) for (const [a, b, l] of [[0, 3, 0], [9, 6, 0], [3, 0, 1], [6, 9, 1]]) { const A = [a * 0.9, 0.14], u = [Math.sign(b - a) * 2.7 / 3.66, sqrt(1 - (2.7 / 3.66) ** 2)], q = t => [s * (X + 0.107 + l * 0.024), A[1] + u[1] * t, A[0] + u[0] * t]; stick('Plank', WOOD, q(0), q(2.44), 0.19, 0.024, { up: [1, 0, 0] }); stick('Plank', WOOD, q(2.44), q(3.66), 0.19, 0.024, { up: [1, 0, 0] }); }
    people([0.4, 5.9, 0.18], [1.2, 9.8]);
  }, { kind: 'test', slide: 'Pull the ribs apart', look: [30, 16] }),
  sketch('whale', 'The whale', 'The ribs grow and shrink along a bend. Planks are never cut, so they grow in steps, not little by little.', () => { let x = 0, z = 0, t = -0.55; const N = 26, S = [[1, 1], [1, 1], [1, 1], [1, 2], [1, 2], [1, 2], [2, 2], [2, 2], [2, 2], [2, 3], [2, 3], [2, 3], [3, 3], [3, 3], [3, 3], [3, 3], [2, 3], [2, 3], [2, 3], [2, 2], [2, 2], [2, 2], [1, 2], [1, 2], [1, 1], [1, 1]]; for (let i = 0; i < N; i++) { rib(...S[i], { at: [x, z], turn: t }); x += 0.9 * sin(t); z += 0.9 * cos(t); t += 0.045; } people([x - 0.4, z + 0.8], [-6, 9]); }, { look: [58, 20] }),
];
