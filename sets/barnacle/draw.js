// Buildings from the barnacle set, drawn from the same description that is tested (form.js)
import { T } from '../../draw/base.js';
import { join, view } from '../../draw/cut.js';
import { box, people, sketch, stick } from '../../draw/sketch.js';
import { CELL } from '../coral/form.js';
import { box as solid, coneRing, conePin, PLACES, slimKey, UP, wholeBlock } from './joint.js';
import { DEEP, lid, STOREY, strips, WALL } from './form.js';
const m = v => v / 1000, C = m(CELL), LONG = ['Long box', 0x5b8fa8], SHORT = ['Short box', 0x86a88f], WALLS = ['Wall strip', 0xe0a04c];
// lift: how high the slider takes the lid, far: each storey, by: how far strips go outward. show: which strips
function put({ N = 11, storeys = 1, lift = 0, far = 0, by = 0, show = () => true } = {}) { const mid = N * C / 2;
  for (let s = 0; s < storeys; s++) { const y = s * m(STOREY), up = s * (far + lift);
    for (const { side, at: [a, b] } of strips(N)) { if (!show(side)) continue; const x = m(a[0] + b[0]) / 2, z = m(a[1] + b[1]) / 2, out = { s: [0, -1], n: [0, 1], w: [-1, 0], e: [1, 0] }[side]; stick(...WALLS, [x, y + 0.006, z], [x, y + m(WALL) - 0.006, z], m(DEEP), C - 0.012, { go: [out[0] * by, up, out[1] * by], up: [b[0] - a[0], 0, b[1] - a[1]] }); }
    for (const { at, size } of lid(N)) { const c = at.map((v, k) => (v + size[k] / 2) * C); box(...(Math.max(...size) > 1 ? LONG : SHORT), [c[0], c[1] + y + m(WALL), c[2]], size.map(v => v * C - 0.012), { go: [(c[0] - mid) * lift * 0.4, up + lift, (c[2] - mid) * lift * 0.4] }); } } }
// a part of the lid seen from above, without the top sheets. One long box leaves on its own. t: how far the slider is
const ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); };
function lidPart() {
  const list = [], shapes = { long: () => shell(800), short: () => shell(400), block: () => wholeBlock(-1), pin: conePin, ring: coneRing, key: slimKey }, geo = {}, V = (x, y, z) => new T.Vector3(x, y, z);
  const shell = L => join([solid(1, L - 1, 0, 8, 1, 399), solid(1, 9, 8, 392, 1, 399), solid(L - 9, L - 1, 8, 392, 1, 399), solid(9, L - 9, 8, 392, 1, 9), solid(9, L - 9, 8, 392, 391, 399)]);
  const boxes = [[0, 0, 2], [2, 0, 2], [0, 1, 1], [1, 1, 2], [3, 1, 1], [0, 2, 2], [2, 2, 2]], out = 3, of = (x, z) => boxes.findIndex(([a, b, l]) => b === z && x >= a && x < a + l), rise = e => 620 * ease(e, 0.52, 1);
  const put = (shape, name, color, base, move) => list.push({ shape, name, color, base: new T.Matrix4().makeTranslation(0, 20, 0).multiply(base), move });
  boxes.forEach(([x, z, l], i) => put(l > 1 ? 'long' : 'short', l > 1 ? 'Long box' : 'Short box', l > 1 ? 0x5b8fa8 : 0x86a88f, new T.Matrix4().makeTranslation(x * 400, 0, z * 400), i === out ? e => V(0, rise(e), 0) : undefined));
  // a joint between box i and box j, at p on the seam. turn: 0 the seam runs along z, 90 along x
  const joint = (i, j, p0, turn, back, far) => { // back: the key is driven the other way, always from the middle of the box toward its corner
    const at = new T.Matrix4().makeTranslation(...p0).multiply(new T.Matrix4().makeRotationY(turn)), dir = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), turn), along = V(0, 0, back ? -1 : 1).applyAxisAngle(V(0, 1, 0), turn), flip = back ? at.clone().multiply(new T.Matrix4().makeTranslation(0, 2 * UP, 0)).multiply(new T.Matrix4().makeRotationX(Math.PI)) : at, up = [i, j].map(k => (k === out ? rise : () => 0)), open = i === out || j === out, turned = at.clone().multiply(new T.Matrix4().makeRotationY(Math.PI));
    put('block', 'Block', 0xe3c48a, at, e => V(0, up[0](e), 0)); put('block', 'Block', 0xe3c48a, turned, e => V(0, up[1](e), 0));
// one joint after the other, for there is little room in the corner of a box: key out and up, the pin back a little, ring off and up, pin back and up
    const p = (turn ? 2 : 0) + (far ? 1 : 0), t = p * 0.1, high = 290 - 60 * p, go = (v, d, a, b, c) => e => v.clone().multiplyScalar(open ? d * ease(e, a, b) : 0).setY(open ? high * ease(e, b, c) : 0);
    const add = (f, u, more) => e => { const v = f(e); v.y += u(e); return more ? v.add(more(e)) : v; };
    put('pin', 'Cone pin', 0xc94f32, at, add(add(go(dir, -116, t + 0.1, t + 0.14, t + 0.19), up[0]), () => 0, e => dir.clone().multiplyScalar(open ? -40 * ease(e, t + 0.03, t + 0.07) : 0)));
    put('ring', 'Cone ring', 0xdfae5b, at, add(go(dir, 60, t + 0.06, t + 0.1, t + 0.15), up[1])); put('key', 'Key', 0x2a9d8f, flip, add(go(along, 62, t, t + 0.04, t + 0.09), up[1])); };
  for (let z = 0; z < 3; z++) for (let x = 0; x < 4; x++) for (const h of PLACES) { const i = of(x, z); if (x < 3 && of(x + 1, z) !== i) joint(i, of(x + 1, z), [(x + 1) * 400, 0, z * 400 + h], 0, h > 200, h > 200); if (z < 2) joint(i, of(x, z + 1), [x * 400 + h, 0, (z + 1) * 400], -Math.PI / 2, h < 200, h > 200); }
  for (const q of list) geo[q.shape] ??= shapes[q.shape](); return { geo, list };
}
export const views = [
  sketch('up', 'Two storeys', 'The lid of the lower room is the floor of the upper one. The stair and the hole for it are not drawn.', () => { put({ storeys: 2, far: 1.4 }); people([2.2, -1.4], [5.6, 1.6]); }, { slide: 'Lift the upper storey', look: [205, 20], kind: 'test' }),
  sketch('room', 'One room, pulled apart', 'Upright strips in a ring, and a lid of boxes. The room is 4.4 m wide and 2.4 m high.', () => { put({ lift: 1.1, by: 0.7 }); people([2.2, 2.2], [2.2, -1.8]); }, { slide: 'Pull the pieces apart', look: [215, 24], kind: 'test' }),
  sketch('inside', 'A look inside', 'The front is left out.', () => { put({ show: s => s !== 's' }); people([1.4, 2.6], [3, 1.8]); }, { look: [195, 10], kind: 'test' }),
  view('alone', 'One box leaves the lid', 'A part of the lid, with the top sheets left out. The holes in the sides are not drawn. Two joints with cones hold each 40 cm of seam. The slider opens the joints around one box: keys out, rings off, pins back, one after the other. Nothing sticks through a seam any more, and the box lifts out between its neighbors.', () => lidPart(), { slide: 'Take out one box', look: [28, 58], near: 0.8 }),
];
