// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('under', 'Over one stick, under the next', 'Over and under', 'A plank lies with both ends on the outer side of a stick, and with its middle on the inner side of the next. Weight presses it against all three. To open: take the middle stick off, then lift the plank.', () => [part('Plank', [box(-1400, 1400, 0, 60, -70, 70)], [[0.5, 1, [0, 260, 0]]]), ...[-1400, 1400].map(x => part('Cross stick', [box(x - 45, x + 45, -90, 0, -200, 200)], [], S)), part('Cross stick', [box(-45, 45, 60, 150, -200, 200)], [[0, 0.5, [0, 420, 0]]], S)], { look: [25, 16], own: 'The shallow seats in the sticks, at most 15 mm, are left out: how deep they are is not decided.' }),
]);
