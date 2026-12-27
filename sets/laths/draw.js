// bent laths: a rib is flat, an arc of 4 m radius, the tightest a lath of 8 mm bears. Two chords of two laths, joints staggered. halves: its length in half laths of 183 cm
import { box, bent, people, sketch, WOOD, DARK, LOCK, STONE, range, mix } from '../../draw/sketch.js';
const { sin, cos, abs } = Math;
const CHORD = { 2: [[2], [1, 1]], 3: [[2, 1], [1, 2]], 4: [[2, 2], [1, 2, 1]], 5: [[2, 2, 1], [1, 2, 2]], 6: [[2, 2, 2], [1, 2, 2, 1]] };
function bow(halves, z, turn, lift = 0) {
  const L = halves * 1.83, R = 4, A = L / 2 / R, y0 = 0.1 - R * cos(A), c = cos(turn), s = sin(turn), P = (t, r, w = 0) => [r * sin(t) * c + w * s, y0 + r * cos(t), z - r * sin(t) * s + w * c];
  for (const r of [0, 0.084]) CHORD[halves].forEach((list, k) => { const q = R + 0.004 + r + k * 0.008 + lift; let l = -L / 2; for (const h of list) { const e = l + h * 1.83, n = h * 5; bent(h === 2 ? 'Lath' : 'Half lath', WOOD, range(n + 1, i => P(mix(l, e, i / n) / q, q)), 0.06, 0.008); l = e; } });
  // blocks every 46 cm, moved aside where another rib crosses
  const n = halves * 4; for (let i = 0; i < n; i++) { let t = (-L / 2 + ((i + 0.5) * L) / n) / R; const g = 0.3 / Math.tan(abs(turn)) / cos(turn), u = R * sin(t), m = (Math.round(u / g - 0.5) + 0.5) * g, near = u - m; if (abs(near) < 0.21 && abs(m) < R) t = Math.asin(Math.min(1, Math.max(-1, (m + (near < 0 ? -0.21 : 0.21)) / R))); const o = { ry: turn, rz: -t }; box('Block', LOCK, P(t, R + 0.05 + lift), [0.1, 0.12, 0.06], o); box('Wedge', DARK, P(t, R + 0.05 + lift), [0.13, 0.012, 0.03], o); }
  for (const e of [-1, 1]) box('Foot shoe', STONE, P(e * (A - 0.006), R + 0.05 + lift), [0.27, 0.2, 0.12], { ry: turn, rz: -e * A });
}
// ribs that cross: one family turned to the left, one to the right and a lath's thickness further out
// turned so far that all feet stand 30 cm apart
const skew = halves => { const w = 4 * sin((halves * 0.915) / 4); return Math.asin((0.3 * Math.round(w)) / w); };
const crossed = (halves, z, n, first = 0) => { for (let i = 0; i < n; i++) for (const s of [1, -1]) bow(halves, z + (first + i) * 0.6 + (s < 0 ? 0.3 : 0), s * skew(halves), s < 0 ? 0.0165 : 0); };
export const views = [
  sketch('canopy', 'Garden canopy', 'Ribs of thin laths with blocks between them, bent on the ground and set up. A lath 8 mm thick cannot bend into a tighter curve than 4 m, so this canopy is seven meters wide.', () => { crossed(5, 0, 10); people([0.3, 2.4], [-0.6, 7.6]); }, { kind: 'test', look: [38, 16] }),
  sketch('walk', 'Garden walk', 'A frame for beans, a low tunnel, then a vault over three meters high. All from the same lath with the same curve: the longer the rib, the higher the vault.', () => { let z = 0; for (const h of [2, 3, 4, 5, 6, 6, 5, 4]) { crossed(h, z, 3); z += 2.4; } people([0, 11.2], [1.2, 13.8], [-0.8, 9.6], [0.6, 22]); }, { look: [62, 16] }),
];
