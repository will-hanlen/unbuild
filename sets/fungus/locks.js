// How the pieces lock, with the way they come apart: the same joints as in the big drawings
import { T } from '../../draw/base.js';
import { Kit, view } from './kit.js';
const V = (x, y, z) => new T.Vector3(x, y, z), ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); };
// steps for each kind: [from, to, way]. s: -1 for what lies left of the middle, 1 for what lies right of it
const apart = (k, mid, steps) => { k.close(); for (const q of k.list) { const s = Math.sign(V(0, 0, 0).setFromMatrixPosition(q.base).x - mid + (/^Board|rm$/.test(q.shape) ? 1 : 0)), l = steps(q, s) ?? []; q.move = e => l.reduce((v, [a, b, d]) => v.addScaledVector(V(...d), ease(e, a, b)), V(0, 0, 0)); } return k; };
const locks = [
  view('pin', 'Two shelves on one upright', 'Both boards have feet with holes. A pin goes through foot, arm, upright, arm and foot, and a key through its end pulls all five together. To open: push the keys out, pull the pins, take the boards away. The upright stays where it is.', () => {
    const k = new Kit().leg(1, 0, 720); k.arm(1, -1, 560, 320).arm(1, 1, 560, 320); for (const b of [0, 1]) k.board(b, 560, 0).board(b, 560, 160); k.pin(1, 520, 120).pin(1, 440, 40);
    for (const i of [0, 2]) for (const z of [40, 200]) k.pins.delete([i, 520, z].join()); // the far ends are not shown closed
    return apart(k, 800, (q, s) => ({ Key: [[0, 0.2, [0, 0, 0]], [0, 0.25, [0, -110, 0]], [0.25, 0.6, [420, 0, 0]]], Pin: [[0.2, 0.55, [-500, 0, 0]]], 'Long pin': [[0.2, 0.55, [-500, 0, 0]]], Ring: [[0.3, 0.6, [0, -90, 160]]], Board: [[0.5, 1, [s * 330, 150, 0]]], 'Short arm': [[0.55, 1, [s * 150, 0, 0]]] }[q.shape]));
  }, { slide: 'Open it', look: [28, 20] }),
  view('bench', 'A bench, piece by piece', 'Six short planks, three boards, pins and keys. The board on edge keeps the legs from folding sideways.', () => apart(new Kit().table(1, 320, 320, 320), 400, q => {
    // the lower pins first: they are in the way of the keys above them. Then the boards on top go up, the one on edge comes out to the front, then the rings are free, then the planks go to the sides
    const at = V(0, 0, 0).setFromMatrixPosition(q.base), left = at.x < 300 ? -1 : 1, up = Math.abs(q.base.elements[1]) > 0.5, row = Math.floor(at.y / 80), t = 0.09 * row;
    if (q.shape === 'Key') return [[t, t + 0.06, [0, row ? -75 : -62, 0]], [t + 0.05, t + 0.14, [q.away * (row > 2 ? 120 : 200), 0, 0]], ...(row === 2 ? [[t + 0.14, t + 0.2, [0, 75, 0]]] : [])]; if (/in$/.test(q.shape)) return [[t + 0.06, t + 0.14, [q.away * 420, 0, 0]]]; if (q.shape === 'Ring') return [[0.62, 0.74, [q.away * 160, 0, 0]]];
    return q.shape === 'Board' ? (Math.abs(q.base.elements[5]) > 0.5 ? [[0.42, 0.62, [0, 460, 0]]] : [[0.5, 0.74, [0, 0, 420]]]) : up ? [[0.72, 1, [left * 230, 0, 0]]] : [[0.72, 1, [left * 100, 110, 0]]];
  }), { slide: 'Take it apart', look: [30, 24] }),
];
export const views = locks.map(v => Object.assign(v, { labels: v.id === 'pin', own: 'The pieces are drawn at their real size. The slot in the pin is not drawn, and a table leg stands in for the tall upright. Their strength is worked out by hand.' }));
