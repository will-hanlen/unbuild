// brick that settles: 61 x 46 x 15, columns of 61. open(i, r): 1 a window, 2 nothing. first: which of the two bricks begins
import { box, people, sketch, WOOD, DARK, LOCK, WOOL, some } from '../../draw/sketch.js';
const { sin, cos, hypot, floor } = Math;
function bricks(a, b, rows, open = () => false, { go = () => undefined, first = 0 } = {}) {
  const L = hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.61), u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], ry = Math.atan2(-u[1], u[0]), at = (i, h, o = 0) => [a[0] + u[0] * i + sin(ry) * o, h, a[1] + u[1] * i + cos(ry) * o];
  const inward = d => [sin(ry) * d, 0, cos(ry) * d]; // into the room
  for (let i = 0; i < n; i++) {
    let full = 0;
    for (let r = 0; r < rows; r++) {
      const w = open(i, r), odd = (i + r + first) % 2; if (w === 2) continue; full++;
      if (w === 1) [[0, 0.02, 0.608, 0.04], [0, 0.438, 0.608, 0.04], [-0.284, 0.229, 0.04, 0.378], [0.284, 0.229, 0.04, 0.378]].forEach(([p, q, e, f], k) => box(k ? null : 'Window brick', DARK, at(i + 0.5 + p / 0.61, 0.071 + r * 0.46 + q), [e, f, 0.15], { ry, whole: { at: at(i + 0.5, 0.3 + r * 0.46), size: [0.608, 0.458, 0.15] } }));
      else box(odd ? 'Brick from outside' : 'Brick from inside', odd ? DARK : WOOD, at(i + 0.5, 0.3 + r * 0.46), [0.608, 0.458, 0.15], { ry, go: go(i, r, n) && !odd && r ? inward(0.5) : undefined, when: [0.35, 1] });
    }
    // laths are 2.70 m long, whatever the wall
    if (full) for (const s of [-1, 1]) for (let k = 0; k < Math.max(1, Math.round((rows * 0.46) / 2.7)); k++) if (k || open(i, 0) !== 2) box('Wall lath', LOCK, at(i + 0.5, 1.35 + k * 2.7, s * 0.085), [0.1, 2.7, 0.02], { ry, go: s > 0 && go(i, 1, n) ? inward(0.9) : undefined, when: [0, 0.4] });
    if (i % 3 === 0) { box('Sill', WOOL, at(i + 1.5, 0.035), [1.83, 0.07, 0.15], { ry }); box('Top beam', WOOL, at(i + 1.5, 0.105 + rows * 0.46), [1.83, 0.07, 0.15], { ry }); }
  }
}
// four walls, each running into the side of the next: n and m columns
const court = (n, m, rows, open, go) => { const L = n * 0.61, S = m * 0.61, t = 0.075; bricks([0, -t], [L, -t], rows, open(0), { go }); bricks([L + t, -2 * t], [L + t, S - 2 * t], rows, open(1), { first: n % 2 }); bricks([L + 2 * t, S - t], [2 * t, S - t], rows, open(2), { first: (n + m) % 2 }); bricks([t, S], [t, 0], rows, open(3), { first: m % 2 }); };
export const views = [
  sketch('room', 'A room of bricks', 'No posts. Every second brick is turned around, so each holds its neighbors. Red laths should keep them in and the roof down, but they are too short for this wall. Roof and floor are not solved.', () => { const w = (i, r) => (r > 1 && r < 4 && i % 3 === 1 ? 1 : 0); court(9, 6, 6, k => (k === 2 ? i => (i === 4 || i === 5 ? 2 : 0) : w), (i, r, n) => i > 0 && i < n - 1); people([2.4, 4.6], [3.6, 2]); }, { kind: 'test', slide: 'Take the laths off, pull bricks into the room', look: [24, 32] }),
  sketch('tower', 'Tower of openings', 'Eight meters high. The openings change with the season.', () => { court(6, 6, 17, s => (i, r) => (s === 2 && (i === 2 || i === 3) && r < 5 ? 2 : r > 1 && some(i, r, s) > 0.55 ? 1 : 0)); people([1.8, 5.2], [4.6, 4.4]); }, { look: [32, 10] }),
  sketch('maze', 'Maze of small gardens', 'Walls full of windows, each looking into the next court. All walls have the same height, because the laths come in one length.', () => { const s = 3.66, d = 3.81; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const o = (q, r) => (r > 0 && some(q + i * 5, r, j) > 0.62 ? 1 : 0); if (some(i, j, 2) > 0.22) bricks([i * s, j * d], [(i + 1) * s, j * d], 5, o); if (some(j, i, 4) > 0.3) bricks([i * s, j * d + 0.075], [i * s, (j + 1) * d - 0.075], 5, o); if (some(i, j, 11) > 0.45) { box(null, 0x7a5638, [(i + 0.5) * s, 0.8, (j + 0.5) * d], [0.1, 1.6, 0.1]); for (let q = 0; q < 5; q++) box(null, 0x6f8f4a, [(i + 0.5) * s + some(q, i) * 0.8 - 0.4, 1.7 + some(q, j) * 0.7, (j + 0.5) * d + some(i, q) * 0.8 - 0.4], [0.7, 0.55, 0.7], { ry: q }); } } people([5.4, 2.1], [9, 9.4]); }, { look: [28, 38] }),
];
