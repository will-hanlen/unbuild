// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, box, many, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('seat', 'Arm, block, arm', 'Seat', 'A block sits in a notch of the lower arm. The next arm lies across it, in the seat of the block. Nothing is locked. Weight holds it. To open: lift.', () => {
    const y = 90, c = many([[-80, -40], [40, 80]], a => [[-80, -40], [40, 80]].map(b => box(...a, y + 60, y + 100, ...b)));
    return [part('Arm', [box(-300, 300, 0, 90, -40, 40), box(-300, -80, 90, 120, -40, 40), box(80, 300, 90, 120, -40, 40)]), part('Block', [box(-80, 80, y, y + 60, -80, 80), ...c], [[0.4, 1, [0, 150, 0]]]), part('Arm', [box(-40, 40, 150, 240, -300, 300), box(-40, 40, 240, 270, -300, -80), box(-40, 40, 240, 270, 80, 300)], [[0, 0.6, [0, 330, 0]]])]; }, { own: 'The seat of the block, 4 cm deep, is a guess. With it the layers are 15 cm apart. Our first sketches had 20.' }),
]);
