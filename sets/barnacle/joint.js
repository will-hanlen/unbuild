// Shapes for the joint between two boxes of the lid. Millimeters. x goes across the seam, which lies at x = 0, y is up, z runs along the seam
import { T } from '../../draw/base.js';
import { join } from '../../draw/cut.js';
// a solid through outlines with equally many corners. l: [[where along the axis, outline], ...]. axis x: outline (z, y), axis y: (x, z), axis z: (x, y)
export function loft(axis, l) {
  const at = (t, [a, b]) => (axis === 'x' ? [t, b, a] : axis === 'y' ? [a, t, b] : [a, b, t]), R = l.map(([t, o]) => o.map(p => at(t, p))), n = R[0].length, P = [], cells = T.ShapeUtils.triangulateShape(l[0][1].map(p => new T.Vector2(...p)), []), tri = (...q) => q.forEach(p => P.push(...p));
  for (let k = 0; k + 1 < R.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(R[k][i], R[k][j], R[k + 1][j]); tri(R[k][i], R[k + 1][j], R[k + 1][i]); }
  for (const [k, flip] of [[0, 1], [R.length - 1, 0]]) { const o = l[k][1].map(p => new T.Vector2(...p)), up = T.ShapeUtils.area(o) > 0; for (const f of T.ShapeUtils.triangulateShape(o, [])) { const [a, b, c] = f.map(i => R[k][i]); (flip !== up ? tri(a, b, c) : tri(a, c, b)); } }
  let v = 0; for (let i = 0; i < P.length; i += 9) { const [a, b, c, d, e, f, g, h, m] = P.slice(i, i + 9); v += a * (e * m - f * h) - b * (d * m - f * g) + c * (d * h - e * g); } if (v < 0) for (let i = 0; i < P.length; i += 9) for (let k = 0; k < 3; k++) [P[i + 3 + k], P[i + 6 + k]] = [P[i + 6 + k], P[i + 3 + k]];
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.computeVertexNormals();
  // which corners lie over which, for tools/through.mjs. The last corner of every second triangle lies above the first
  const hi = v < 0 ? 4 : 5; g.userData.cells = R.slice(1).map((_, k) => ({ from: 0, count: P.length / 3, lo: cells.map(f => f.map(i => 6 * (k * n + i))), hi: cells.map(f => f.map(i => 6 * (k * n + i) + hi)) })); return g;
}
export const box = (x0, x1, y0, y1, z0, z1) => new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).toNonIndexed();
const N = 24, arc = (r, y, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [r * Math.cos(t), y + r * Math.sin(t)]; }), circle = (r, y) => arc(r, y, 0, 2 * Math.PI, N).slice(0, N);
export const UP = 34, FLOOR = 8, DEEP = 48, HIGH = 60, HALF = 30; // the middle of the pin above the bottom of the box; bottom sheet; sheet and block together; top of the block; half its width
// a block with half a hole, so that the pin can be seen. s: -1 left of the seam, 1 right. The hole is a cone where the block ends
export const halfBlock = s => { const o = r => [[0, FLOOR], [HALF, FLOOR], [HALF, HIGH], [0, HIGH], ...arc(r, UP, Math.PI / 2, -Math.PI / 2, 12)]; return loft('x', [[0, o(13.5)], [s * 30, o(13.5)], [s * DEEP, o(22.5)]]); };
export const wholeBlock = s => { const h = r => k => (k ? [[-HALF, FLOOR], [0, FLOOR], ...arc(r, UP, -Math.PI / 2, -1.5 * Math.PI, 12), [0, HIGH], [-HALF, HIGH]] : [[HALF, FLOOR], [HALF, HIGH], [0, HIGH], ...arc(r, UP, Math.PI / 2, -Math.PI / 2, 12), [0, FLOOR]]); return join([0, 1].map(k => loft('x', [[s * 8, h(13.5)(k)], [s * 30, h(13.5)(k)], [s * DEEP, h(22.5)(k)]]))); };
// the pin: a cone for a head, a round shank, a slot from side to side, and a tail
const cap = (r, s) => { const a = Math.asin(5 / r); return arc(r, UP, s > 0 ? a : Math.PI + a, s > 0 ? Math.PI - a : 2 * Math.PI - a, 14); };
export const conePin = () => join([loft('x', [[-54, circle(22, UP)], [-48, circle(22, UP)], [-30, circle(13, UP)], [46, circle(13, UP)]]), ...[1, -1].map(s => loft('x', [[46, cap(13, s)], [74, cap(13, s)]])), loft('x', [[74, circle(13, UP)], [98, circle(13, UP)], [104, circle(10, UP)]])]);
export const coneRing = () => { const o = (r, k) => { const [a, b] = k ? [-Math.PI / 2, Math.PI / 2] : [Math.PI / 2, 1.5 * Math.PI]; return [...arc(r, UP, a, b, 12), ...arc(13.4, UP, b, a, 12)]; }; return join([0, 1].map(k => loft('x', [[31, o(13.9, k)], [48, o(22, k)], [51, o(22, k)]]))); };
// the same joint standing up, between a box and the top of a wall strip: the head is in the box, ring and key are in the strip. x runs along the strip, the seam lies at y = 0, the outside of the wall at z = 0 and the room beyond z = 80
export const MID = 40, REST = 49.5; // the pin stands in the middle of the strip; how deep its block is there: the key goes in 15 mm less far, so it is thinner where the pin is
export const upright = g => g.translate(0, -UP, 0).rotateZ(-Math.PI / 2).translate(0, 0, MID);
// half a block with half a hole, cut through the pin. up: true in the box, false in the strip
export const standing = up => { const [z0, z1] = up ? [8, 72] : [4, 76], o = r => [[0, z0], [-HALF, z0], [-HALF, z1], [0, z1], ...arc(r, 0, Math.PI / 2, 1.5 * Math.PI, 12).map(([x, z]) => [x, z + MID])]; return loft('y', up ? [[0, o(13.5)], [30, o(13.5)], [48, o(22.5)]] : [[0, o(13.5)], [18 - REST, o(13.5)], [-REST, o(22.5)]]); };
// how far from the corner of a box a joint sits: nearer, and the keys of two seams that meet would touch
export const PLACES = [123, 277];
export const slimKey = () => { const o = w => [[51, UP - 4.8], [51 + w, UP - 4.8], [51 + w, UP + 4.8], [51, UP + 4.8]]; return loft('z', [[-45, o(17.5)], [45, o(26)]]); };
