// Buildings from the barnacle set, drawn from the same description that is tested (form.js)
import { box, people, sketch, stick } from '../../draw/sketch.js';
import { CELL } from '../coral/form.js';
import { DEEP, lid, STOREY, strips, WALL } from './form.js';
const m = v => v / 1000, C = m(CELL), LONG = ['Long box', 0x5b8fa8], SHORT = ['Short box', 0x86a88f], WALLS = ['Wall strip', 0xe0a04c];
// lift: how high the slider takes the lid, far: each storey, by: how far strips go outward. show: which strips
function put({ N = 11, storeys = 1, lift = 0, far = 0, by = 0, show = () => true } = {}) { const mid = N * C / 2;
  for (let s = 0; s < storeys; s++) { const y = s * m(STOREY), up = s * (far + lift);
    for (const { side, at: [a, b] } of strips(N)) { if (!show(side)) continue; const x = m(a[0] + b[0]) / 2, z = m(a[1] + b[1]) / 2, out = { s: [0, -1], n: [0, 1], w: [-1, 0], e: [1, 0] }[side]; stick(...WALLS, [x, y + 0.006, z], [x, y + m(WALL) - 0.006, z], m(DEEP), C - 0.012, { go: [out[0] * by, up, out[1] * by], up: [b[0] - a[0], 0, b[1] - a[1]] }); }
    for (const { at, size } of lid(N)) { const c = at.map((v, k) => (v + size[k] / 2) * C); box(...(Math.max(...size) > 1 ? LONG : SHORT), [c[0], c[1] + y + m(WALL), c[2]], size.map(v => v * C - 0.012), { go: [(c[0] - mid) * lift * 0.4, up + lift, (c[2] - mid) * lift * 0.4] }); } } }
export const views = [
  sketch('up', 'Two storeys', 'The lid of the lower room is the floor of the upper one. The stair and the hole for it are not drawn.', () => { put({ storeys: 2, far: 1.4 }); people([2.2, -1.4], [5.6, 1.6]); }, { slide: 'Lift the upper storey', look: [205, 20], kind: 'test' }),
  sketch('room', 'One room, pulled apart', 'Upright strips in a ring, and a lid of boxes. The room is 4.4 m wide and 2.4 m high.', () => { put({ lift: 1.1, by: 0.7 }); people([2.2, 2.2], [2.2, -1.8]); }, { slide: 'Pull the pieces apart', look: [215, 24], kind: 'test' }),
  sketch('inside', 'A look inside', 'The front is left out.', () => { put({ show: s => s !== 's' }); people([1.4, 2.6], [3, 1.8]); }, { look: [195, 10], kind: 'test' }),
];
