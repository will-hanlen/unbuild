// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('plate', 'Plate wedged in its cell', 'Wedged plate', 'A plate stands between two posts and two lying sticks. A wedge pair beside it presses it against the other post, so the cell cannot lean. To open: drive the wedges back, one up, one down.', () => {
    const z = [-5, 35], y = [145, 345], post = x => part('Post', [box(x, x + 60, 30, 470, 0, 60), ...[-30, 470].map(y => box(x, x + 60, y, y + 60, 30, 60))], [], S), wedge = (d, ...p) => part('Wedge pair', [prism('z', ...z, ...p)], [[0, 0.25, [0, d, 0]], [0.25, 0.5, [0, 0, 150]]], { n: 0.5 });
    return [post(0), post(500), ...[0, 500].map(y => part('Lying stick', [box(-100, 660, y - 30, y + 30, -30, 30)], [], S)), part('Plate', [box(60, 490, 30, 460, 5, 25)], [[0.5, 1, [0, 0, 230]]]), wedge(-100, [490, y[0]], [497.5, y[0]], [492.5, y[1]], [490, y[1]]), wedge(100, [497.5, y[0]], [500, y[0]], [500, y[1]], [492.5, y[1]])]; }, { guess: ['Wedge pair'], look: [25, 14], own: 'The size of the wedges, 1 cm for both together, is a guess. The posts have only half their thickness where they pass a stick; their real necks are not decided. The cell is 440 high, the plate 430.' }),
]);
