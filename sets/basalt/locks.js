// How plates lock to a post. Millimeters, y up. Closed when the slider is at its start
// From above a post has twelve equal sides, so one faces every wall. Walls leave it at 0 and 60 degrees (the trunk) and at 150 and 270 (its bands)
import { L, S, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
import { twelve } from './house.js';
const POST = twelve([0, 0]), D = Math.PI / 180;
const turn = (a, [x, z], [cx, cz] = [0, 0]) => [cx + x * Math.cos(a * D) - z * Math.sin(a * D), cz + x * Math.sin(a * D) + z * Math.cos(a * D)];
// what of an outline lies on one side of a line: [x, z] * n >= d
const clip = (P, n, d) => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], a = p[0] * n[0] + p[1] * n[1] - d, b = q[0] * n[0] + q[1] * n[1] - d, cut = [p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]; return a >= 0 ? (b >= 0 ? [p] : [p, cut]) : b >= 0 ? [cut] : []; });
// each wall: its angle, and the side where its key goes in. Always outside of the trunk, and two at one height never into the same gap
const SIDE = { 0: -1, 60: 1, 150: -1, 270: -1 };
// a flat shape standing in a wall, 8 cm thick. a: the angle of the wall. c: the post it starts from
const flat = (a, P, c = [0, 0]) => ({ ...prism('z', -40, 40, ...P), turned: [a * D, ...c] });
// the bow tie: 100 high at both ends, 60 at its neck, which stands where plate and post meet
const key = (a, y, c, r = 0) => [flat(a + r, [[41, y - 50], [80, y - 30], [119, y - 50], [119, y + 50], [80, y + 30], [41, y + 50]], c)];
const notch = (x, way, ys) => ys.flatMap(y => [[x + way, y - 30], [x + way * 40, y - 50], [x + way * 40, y + 50], [x + way, y + 30]]);
// a plate along its wall, from x0 to x1. A list of heights for the keys at each end
const plate = (a, x0, x1, h, near, far = [], c, r = 0) => [flat(a + r, [[x1, 0], ...notch(x1 + 1, -1, far), [x1, h], [x0, h], ...notch(x0 - 1, 1, near).reverse(), [x0, 0]], c)];
// slots: { angle: heights }. Neighbors never share a height
const post = (h, slots, c, r = 0) => { const at = P => P.map(v => turn(r, v, c)), ys = [...new Set(Object.values(slots).flat())].sort((a, b) => a - b), cut = y => Object.keys(slots).filter(a => slots[a].includes(y));
  return [...[0, ...ys.map(y => y + 50)].map((y, i) => prism('y', y, ys[i] === undefined ? h : ys[i] - 50, ...at(POST))).filter(q => q.to > q.from), ...ys.flatMap(y => [prism('y', y - 50, y + 50, ...at(cut(y).reduce((P, a) => clip(P, turn(+a, [-1, 0]), -40), POST))), ...cut(y).flatMap(a => [-1, 1].map(s => flat(+a + r, [[40, y + 50 * s], [80, y + 50 * s], [80, y + 30 * s]], c)))])]; };
const go = (a, x, z) => { const [p, q] = turn(a, [x, z]); return [p, 0, q]; };
// heights as calculated in jumps/six/mixed.mjs: 14 cm between the two, and only one wall of these four needs the higher
const AT = { 0: 60, 150: 60, 60: 200, 270: 60 }, walls = Object.keys(AT).map(Number);
// a trunk: the same corner three times, each time turned by 120 degrees
const CORNER = [[0, [0, 0]], [120, [1280, 0]], [240, turn(60, [1280, 0])]], LOW = [70, 350], HIGH = [210, 490];
export const views = locks(pieces, [
  L('key', 'One key holds two edges', 'Bow tie', 'The red key is narrow in its middle and wide at both ends. Half of it sits in the plate, half in the post. So they cannot be pulled apart. To open it, push the key out sideways.', () => [
    part('Post', post(260, { 0: [130] }), [], S), part('Plate', plate(0, 81, 380, 260, [130]), [[0.6, 1, [170, 0, 0]]], S), part('Key', key(0, 130), [[0, 0.55, [0, 0, -260]]]),
  ], { look: [155, 16], own: 'Every edge in the building is held in this way. The real key gets a little thinner toward its far end. Driven in, it pulls both pieces together.' }),
  L('post', 'Four plates at one post', 'The same key four times', 'The post has twelve equal sides, so it looks the same from every wall. Each plate has its own key. Where two walls stand close together, their keys sit at different heights, so no two meet inside the post.', () => [
    part('Post', post(260, Object.fromEntries(walls.map(a => [a, [AT[a]]]))), [], S), ...walls.flatMap(a => [part('Plate', plate(a, 81, 340, 260, [AT[a]]), [[0.6, 1, go(a, 170, 0)]], S), part('Key', key(a, AT[a]), [[0, 0.55, go(a, 0, 230 * SIDE[a])]])]),
  ], { look: [155, 34], own: 'Two plates belong to a trunk, two to its bands.' }),
  L('trunk', 'Three posts and three plates make a ring', 'The same key twelve times', 'One of the two rings at the top of a trunk, where the plates lie. All keys go in from outside. Further down the plates stand upright.', () => [
    ...CORNER.map(([r, c]) => part('Post', post(560, { 0: LOW, 60: HIGH }, c, r))),
    ...CORNER.flatMap(([r, c]) => [part('Plate', plate(0, 81, 1199, 560, LOW, HIGH, c, r), [[0.6, 1, go(r, 0, -420)]]),
      ...LOW.map(y => part('Key', key(0, y, c, r), [[0, 0.55, go(r, 0, -260)]])), ...HIGH.map(y => part('Key', key(60, y, c, r), [[0, 0.55, go(r + 60, 0, 260)]]))]),
  ], { look: [155, 30], own: 'The slots for the bands are not drawn here.' }),
]);
