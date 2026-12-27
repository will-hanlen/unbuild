// How a box lies on a wall strip, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, locks, many, part, prism } from '../../draw/lock.js';
import { T } from '../../draw/base.js';
import { join, view } from '../../draw/cut.js';
import { box as block, coneRing, conePin, DEEP, FLOOR, halfBlock, loft, REST, slimKey, standing, UP, upright } from './joint.js';
import pieces from './pieces.json' with { type: 'json' };
const round = r => Array.from({ length: 16 }, (_, i) => [r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8)]), AT = [-110, 110], H = 16;
// a board between y0 and y1 with a hole for each pin. z: from, to; the pins stand at c
const holed = (y0, y1, z0, z1, c) => [box(-200, 200, y0, y1, z0, c - H), box(-200, 200, y0, y1, c + H, z1), box(-200, -110 - H, y0, y1, c - H, c + H), box(-110 + H, 110 - H, y0, y1, c - H, c + H), box(110 + H, 200, y0, y1, c - H, c + H)];
const plain = locks(pieces, [
  L('pin', 'A box on a wall strip', ['Long box', 'Wall strip', 'Pin'], 'Two pins go down through the bottom of the box into the top of the strip.', () => [
    part('Wall strip', [...holed(-70, 0, -40, 40, 20), box(-200, 200, -420, -70, -40, -36), box(-200, 200, -420, -70, 36, 40), ...many([-190, -70, 70, 190], x => [box(x - 6, x + 6, -420, -70, -36, 36)])], [[0.55, 1, [0, 0, -300]]], S),
    part('Long box', [...holed(0, 8, 0, 330, 20), ...holed(8, 30, 8, 56, 20), box(-200, 200, 8, 200, 0, 8)], [], S), ...AT.map((x, i) => part('Pin', [prism('y', -50, 30, ...round(15).map(([a, b]) => [a + x, b + 20]))], [[i * 0.12, 0.38 + i * 0.12, [0, 95, 0]]]))], { look: [28, 24], own: 'Only the edge of the box is drawn. A pin holds sideways, not up: in a storm the weight of the lid has to hold the box down, or the pins between the boxes.' }),
]);
// Three ways to pull two boxes together. Each is cut through the middle of one joint. steps: [from, to, [x, y, z], degrees around the pin]
const ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); }, LEFT = 0x5b8fa8, RIGHT = 0x7fb0c4, BLOCK = 0xe3c48a, RED = 0xc94f32, KEY = 0x2a9d8f, RING = 0xdfae5b;
const pull = (id, name, text, list, o) => { const geo = {}; return Object.assign(view(id, name, text, e => { for (const [k, , , g] of list) geo[k] ??= g(); return { geo, list: list.map(([shape, name, color, , steps = [], at = [0, UP, 0]]) => { const base = new T.Matrix4().makeTranslation(0, o.lift ?? 20, 0), d = [0, 0, 0]; let turn = 0; for (const [a, b, v, r = 0] of steps) { const k = ease(e, a, b); v.forEach((w, i) => (d[i] += w * k)); turn += r * k; }
  base.multiply(new T.Matrix4().makeTranslation(...d)); if (turn) base.multiply(new T.Matrix4().makeTranslation(...at)).multiply(new T.Matrix4()[o.axis === 'z' ? 'makeRotationZ' : 'makeRotationX'](turn * Math.PI / 180)).multiply(new T.Matrix4().makeTranslation(...at.map(v => -v))); return { shape, name, color, base }; }) }; }, { slide: 'Open it', fresh: true, ...o }), { labels: true, own: o.own }); };
const sheets = (s, open) => join([block(...(s < 0 ? [-190, 0] : [0, 190]), 0, FLOOR, 0, 90), ...open.map(([y0, y1, z0, z1]) => block(...(s < 0 ? [-8, 0] : [0, 8]), y0, y1, z0, z1))]), AWAY = [90, 150, 0], hole = [[60, 150, 0, 30], [FLOOR, 150, 30, 90]];
// the bow tie: its sloping sides come nearer to the seam toward the bottom, so it pulls when it is driven up
const tie = d => [[-38, -34], [-22 + d, -34], [-7 + d, -15], [7 - d, -15], [22 - d, -34], [38, -34], [38, 34], [22 - d, 34], [7 - d, 15], [-7 + d, 15], [-22 + d, 34], [-38, 34]];
const pocket = (s, y0, y1, w, far) => loft('y', [[y0, 0], [y1, 1]].map(([y, k]) => { const d = 2 * (1 - (y - 0) / 24); return [y, [[0, -w], [s * far, -w], [s * far, w], [0, w], [0, 15.5], [s * (7 - d), 15.5], [s * (22 - d), 34.5], [s * 38.5, 34.5], [s * 38.5, -34.5], [s * (22 - d), -34.5], [s * (7 - d), -15.5], [0, -15.5]]]; }));
// the cam: a square pin with two arms, and a disc whose hole is not in its middle
const M = 50, cam = () => { const n = 28, o = Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n; return [-70 + 5 + 21 * Math.cos(a), M + 21 * Math.sin(a)]; }); return join([loft('z', [[-10, o], [10, o]]), block(-74, -66, M, M + 95, -8, 8)]); };
export const views = [...plain,
  pull('cones', 'Pulled tight with two cones', 'The key pushes the loose ring in, and both cones slide to the middle of their holes. To open: key out, ring off, pin back into its own box.', [
    ['a', 'Long box', LEFT, () => sheets(-1, hole)], ['b', 'Long box', RIGHT, () => sheets(1, hole), [[0.7, 1, AWAY]]], ['p', 'Block', BLOCK, () => halfBlock(-1)], ['q', 'Block', BLOCK, () => halfBlock(1), [[0.7, 1, AWAY]]],
    ['pin', 'Cone pin', RED, conePin, [[0.42, 0.7, [-118, 0, 0]]]], ['ring', 'Cone ring', RING, coneRing, [[0.22, 0.42, [75, 0, 0]], [0.7, 1, AWAY]]], ['key', 'Key', KEY, slimKey, [[0, 0.25, [0, 0, 105]], [0.25, 0.42, [70, 0, 0]], [0.7, 1, AWAY]]],
  ], { look: [150, 24], own: 'Our choice of three. Cut through the middle of one joint. The blocks are glued into the corner, go through the sides and touch each other. Strength and stiffness worked out by hand.' }),
  pull('top', 'The same joint on a wall strip', 'Ring and key sit in a small window in the strip, so a missing one is seen at once. To open: key out into the room, ring off, pin up into the box.', [
    ['box', 'Long box', LEFT, () => join([block(-150, 0, 0, 8, 72, 240), block(-150, -30, 0, 8, 0, 72), block(-150, 0, 8, 150, 0, 8), block(-30, 0, 0, 8, 0, 8)])], ['p', 'Block', BLOCK, () => standing(true)],
    ['strip', 'Wall strip', 0xe0a04c, () => join([block(-150, 0, -300, 0, 0, 4), block(-150, -50, -300, 0, 76, 80), block(-50, 0, -REST, 0, 76, 80), block(-50, 0, -300, -112, 76, 80), block(-150, -138, -300, 0, 4, 76)]), [[0.7, 1, [0, 0, -190]]]], ['q', 'Block', BLOCK, () => standing(false), [[0.7, 1, [0, 0, -190]]]],
    ['pin', 'Cone pin', RED, () => upright(conePin()), [[0.27, 0.4, [0, 40, 0]], [0.54, 0.7, [0, 72, 0]]]], ['ring', 'Cone ring', RING, () => upright(coneRing()).translate(0, -1.4, 0), [[0.27, 0.4, [0, -30, 0]], [0.4, 0.56, [0, 0, 90]]]], ['key', 'Key', KEY, () => upright(slimKey()).translate(0, -1.4, 15), [[0, 0.35, [0, 0, 260]]]],
  ], { look: [62, 14], lift: 320, own: 'Cut through the middle of one joint. Each strip has two. It has to stand 4 cm further in than we calculated. Strength worked out by hand.' }),
  pull('tie', 'A bow tie from below', 'Sloping sides pull the boxes together. The strongest of the three, but only friction keeps it in, and it cannot reach the upper edge.', [
    ['a', 'Long box', LEFT, () => join([pocket(-1, 0, 8, 90, 190), block(-8, 0, 32, 150, -90, 90), ...[-1, 1].map(s => block(-8, 0, 8, 32, ...(s < 0 ? [-90, -45] : [45, 90])))])], ['b', 'Long box', RIGHT, () => join([pocket(1, 0, 8, 90, 190), block(0, 8, 32, 150, -90, 90), ...[-1, 1].map(s => block(0, 8, 8, 32, ...(s < 0 ? [-90, -45] : [45, 90])))]), [[0.6, 1, [110, 0, 0]]]],
    ['p', 'Block', BLOCK, () => pocket(-1, 8, 24, 45, 60)], ['q', 'Block', BLOCK, () => pocket(1, 8, 24, 45, 60), [[0.6, 1, [110, 0, 0]]]], ['tie', 'Bow tie', RED, () => loft('y', [[-3, tie(2)], [23, tie(0)]]), [[0, 0.55, [0, -110, 0]]]],
  ], { look: [28, 42], floor: false, own: 'Tried and not chosen. Seen from inside the boxes. Strength worked out by hand.' }),
  pull('cam', 'A turning cam', 'A square pin turns until its arms grip the other box. A quarter turn of the round cam pulls it tight, but presses on oak where it is soft. Holds the least.', [
    ['a', 'Long box', LEFT, () => sheets(-1, [[FLOOR, M - 13, 0, 34], [M + 13, 150, 0, 34], [FLOOR, 150, 34, 90]])], ['b', 'Long box', RIGHT, () => sheets(1, [[FLOOR, M - 13, 0, 34], [M + 13, 150, 0, 34], [FLOOR, 150, 34, 90]]), [[0.75, 1, AWAY]]],
    ...[-1, 1].map(s => [s < 0 ? 'p' : 'q', 'Block', BLOCK, () => join([[FLOOR, M - 13, 0, 34], [M + 13, 92, 0, 34], [FLOOR, 92, 34, 46]].map(([y0, y1, z0, z1]) => block(...(s < 0 ? [-DEEP, -8] : [8, DEEP]), y0, y1, z0, z1))), s < 0 ? [] : [[0.75, 1, AWAY]]]),
    ['pin', 'Pin with arms', RED, () => join([block(-90, 50, M - 12, M + 12, -12, -10.5), block(-90, 50, M - 12, M + 12, 10.5, 12), block(-48, 50, M - 12, M + 12, -10.5, 10.5), block(-90, -86, M - 12, M + 12, -10.5, 10.5), block(50, 72, M - 32, M + 32, -12, 12)]), [[0.18, 0.4, [10, 0, 0], 90], [0.4, 0.72, [-135, 0, 0]]], [0, M, 0]],
    ['cam', 'Cam', KEY, cam, [[0.18, 0.4, [10, 0, 0], 90], [0.4, 0.72, [-135, 0, 0]]], [0, M, 0]],
  ], { look: [212, 24], own: 'Tried and not chosen. Cut through the middle of one joint. Not drawn: the quarter turn of the handle that loosens the cam. Strength worked out by hand.' }),
];
