// How a box lies on a wall strip, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, locks, many, part, prism } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
const round = r => Array.from({ length: 16 }, (_, i) => [r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8)]), AT = [-110, 110], H = 16;
// a board between y0 and y1 with a hole for each pin. z: from, to; the pins stand at c
const holed = (y0, y1, z0, z1, c) => [box(-200, 200, y0, y1, z0, c - H), box(-200, 200, y0, y1, c + H, z1), box(-200, -110 - H, y0, y1, c - H, c + H), box(-110 + H, 110 - H, y0, y1, c - H, c + H), box(110 + H, 200, y0, y1, c - H, c + H)];
export const views = locks(pieces, [
  L('pin', 'A box on a wall strip', ['Long box', 'Wall strip', 'Pin'], 'The box lies on the strip. Two pins go down through its bottom into the top of the strip. You push them in through the hole for the hand. To open: pull both pins up into the box. Then the strip slides out, and the box stays.', () => [
    part('Wall strip', [...holed(-70, 0, -40, 40, 20), box(-200, 200, -420, -70, -40, -36), box(-200, 200, -420, -70, 36, 40), ...many([-190, -70, 70, 190], x => [box(x - 6, x + 6, -420, -70, -36, 36)])], [[0.55, 1, [0, 0, -300]]], S),
    part('Long box', [...holed(0, 8, 0, 330, 20), ...holed(8, 30, 8, 56, 20), box(-200, 200, 8, 200, 0, 8)], [], S), ...AT.map((x, i) => part('Pin', [prism('y', -50, 30, ...round(15).map(([a, b]) => [a + x, b + 20]))], [[i * 0.12, 0.38 + i * 0.12, [0, 95, 0]]]))], { look: [28, 24], own: 'Only the edge of the box is drawn. A pin holds sideways. It does not hold the box down in a storm: the weight of the lid has to do that, or the pins between the boxes.' }),
]);
