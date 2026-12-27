// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, box, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('weight', 'A box full of gravel', 'Weight', 'Two foot boards and two cross boards slot into each other, half and half. 54 bags of 10 kg go in. The weight is the lock. To open: bags out, lift the cross boards off.', () => [...[-450, 450].map(z => part('Foot board', [box(-600, 600, 0, 225, z - 15, z + 15), box(-600, -513, 225, 450, z - 15, z + 15), box(-487, 487, 225, 450, z - 15, z + 15), box(513, 600, 225, 450, z - 15, z + 15)])), ...[-500, 500].map(x => part('Cross board', [box(x - 12.5, x + 12.5, 225, 450, -500, 500), box(x - 12.5, x + 12.5, 0, 225, -500, -465.5), box(x - 12.5, x + 12.5, 0, 225, -434.5, 434.5), box(x - 12.5, x + 12.5, 0, 225, 465.5, 500)], [[0.65, 1, [0, 520, 0]]])),
    ...Array.from({ length: 54 }, (_, i) => { const x = ((i % 3) - 1) * 320, y = Math.floor(i / 9) * 75, z = ((Math.floor(i / 3) % 3) - 1) * 280; return part('Bag of gravel', [box(x - 159, x + 159, y, y + 75, z - 139, z + 139)], [[0, 0.3, [0, 600, 0]], [0.3, 0.6, [1300, 0, 0]]]); })], { guess: ['Bag of gravel'], look: [30, 32], own: 'The bags leave all together here, by hand they go one by one.' }),
]);
