// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, many, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('pull', 'Laths, bars and wedges', 'Pull', 'Eight laths come up through the crown. Two bars go through four laths each, and a wedge in every slot pulls its lath.', () => {
    const o = [], X = [-125, -45, 45, 125], cuts = [-265, ...X.flatMap(x => [x - 13, x + 13]), 265], top = 336;
    for (const z of [-235, -175, 175, 235]) o.push(part('Core stick', [box(-265, 265, 0, 100, z - 30, z + 30), ...[-1, 1].map(s => box(...(s < 0 ? [-585, -265] : [265, 585]), 0, 110, z - 30, z + 30)), box(-145, 145, 100, 110, z - 30, z + 30), ...[-1, 1].map(s => box(...(s < 0 ? [-585, -271] : [271, 585]), -10, 0, z - 30, z + 30))]));
    for (const x of [-235, -175, 175, 235]) o.push(part('Core stick', [box(x - 30, x + 30, 100, 200, -265, 265), box(x - 30, x + 30, 90, 100, -145, 145), ...[-1, 1].map(s => box(x - 30, x + 30, 90, 210, ...(s < 0 ? [-585, -265] : [265, 585]))), ...[-1, 1].map(s => box(x - 30, x + 30, 200, 210, ...(s < 0 ? [-265, -141] : [141, 265])))]));
    o.push(part('Pad', [box(-265, 265, 200, 236, -49, 49), ...many([0, 1, 2, 3, 4], i => [box(cuts[2 * i], cuts[2 * i + 1], 200, 236, 49, 140), box(cuts[2 * i], cuts[2 * i + 1], 200, 236, -140, -49)])], [[0.75, 1, [0, 330, 0]]]));
    for (const z of [-95, 95]) { o.push(part('Bar', [box(-145, 145, 236, top, z - 20, z + 20)], [[0.4, 0.72, [z < 0 ? -420 : 420, 0, 0]]]));
      for (const x of X) { const s = Math.sign(x), h = u => top + 30 + (s * u * 3) / 12.5; // the thick end looks outwards
        o.push(part('Lath', [box(x - 12.5, x + 12.5, -250, 235, z - 45, z + 45), box(x - 12.5, x + 12.5, 235, 372, z - 45, z - 20.5), box(x - 12.5, x + 12.5, 235, 372, z + 20.5, z + 45), box(x - 12.5, x + 12.5, 372, 436, z - 45, z + 45), prism('z', z - 20.5, z + 20.5, [x - 12.5, h(-12.5)], [x + 12.5, h(12.5)], [x + 12.5, 372], [x - 12.5, 372])], [], S));
        o.push(part('Wedge', [prism('z', z - 19, z + 19, [x - 25, top], [x + 25, top], [x + 25, h(25)], [x - 25, h(-25)])], [[0, 0.18, [s * 40, 0, 0]], [0.18, 0.36, [0, 270, 0]]])); } }
    return o; }, { times: 8, guess: ['Wedge'], look: [35, 32], own: 'The wedges are a guess, 5 × 4 × 3 cm. Only 55 mm between two laths: no room to swing a mallet at the inner ones. The key at the foot is not designed.' }),
  L('crossing', 'Sticks in their notches', ['Core crossing', 'Crossing on the core', 'Crossing'], 'Each notch is 1 cm deep. Weight holds the sticks together.', () => [0, 1, 2, 3].map(k => {
    const n = k < 2 ? 'Core stick' : 'Stick', y = k * 100, a = k % 2 ? (x0, x1, y0, y1) => box(-30, 30, y0, y1, x0, x1) : (x0, x1, y0, y1) => box(x0, x1, y0, y1, -30, 30);
    return part(n, [a(-300, 300, y, y + 100), ...[[-300, -30], [30, 300]].flatMap(([p, q]) => [a(p, q, y - 10, y), a(p, q, y + 100, y + 110)])], k ? [[(3 - k) * 0.25, (3 - k) * 0.25 + 0.4, [0, k * 130, 0]]] : [], S); })),
  L('edge', 'A peg at the edge', 'Edge crossing', 'Where wind can lift the sticks apart, an oak peg goes down through both.', () => {
    const hole = (y0, y1, along) => [[-300, -10.5], [10.5, 300]].map(([p, q]) => (along ? box(p, q, y0, y1, -30, 30) : box(-30, 30, y0, y1, p, q))).concat([[-30, -10.5], [10.5, 30]].map(([p, q]) => (along ? box(-10.5, 10.5, y0, y1, p, q) : box(p, q, y0, y1, -10.5, 10.5))));
    const side = (y0, y1, along) => [[-300, -30], [30, 300]].map(([p, q]) => (along ? box(p, q, y0, y1, -30, 30) : box(-30, 30, y0, y1, p, q)));
    return [part('Stick', [...hole(0, 100, true), ...side(100, 110, true), ...hole(-10, 0, true)], [], S), part('Stick', [...hole(100, 200, false), ...side(90, 100, false), ...hole(200, 210, false)], [[0.55, 1, [0, 190, 0]]], S),
      part('Peg', [prism('y', -10, 210, ...Array.from({ length: 8 }, (_, i) => [10.4 * Math.cos(((i + 0.5) * Math.PI) / 4), 10.4 * Math.sin(((i + 0.5) * Math.PI) / 4)]))], [[0, 0.5, [0, 480, 0]]])]; }, { guess: ['Peg'], own: 'The peg is 2 cm thick in the model. Its length, 22 cm, is a guess.' }),
  L('stack', 'Drum on drum', 'Stack', 'The laths in the middle press the drums together.', () => [0, 1].map(i => part('Drum', [box(-240, 240, i * 300, i * 300 + 300, -240, -210), box(-240, 240, i * 300, i * 300 + 300, 210, 240), box(-240, -210, i * 300, i * 300 + 300, -210, 210), box(210, 240, i * 300, i * 300 + 300, -210, 210)], i ? [[0, 1, [0, 260, 0]]] : [])), { look: [30, 30] }),
]);
