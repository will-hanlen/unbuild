// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, bandLock, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('belt', 'Belt and wedge pair', 'Belt', 'One of two belts around the top plate. Both ends have a loop, and the wedge pair goes through both. Driven past each other the wedges get thicker and draw the ends together. To open: put a prop under the crown first, then use the mallet from the other end.', () => bandLock('Belt'), { times: 0.5, guess: ['Belt', 'Wedge pair'], look: [16, 14], own: 'Sizes of the wedges are a guess.' }),
  L('sit', 'Pole on the top plate', 'Sit', 'The pole lies in a slanted notch in the outer edge of the plate. It pushes outwards, and the belts around the plate take that. Nothing stops it from lifting but the rope over the roof. To open: lift.', () => {
    const k = Math.tan(Math.PI / 6), f = x => (x + 30) * k, up = 90 / Math.cos(Math.PI / 6);
    return [part('Sill, top plate', [box(-80, 80, -80, 0, -250, -20.5), box(-80, 80, -80, 0, 20.5, 250), prism('z', -20.5, 20.5, [-80, -80], [80, -80], [80, 0], [-30, 0], [-80, f(-80)])], [], S), part('Pole', [prism('z', -20, 20, [-300, f(-300)], [400, f(400)], [400, f(400) + up], [-300, f(-300) + up])], [[0, 1, [0, 190, 0]]], { short: true, turned: 30 })]; }, { look: [25, 12], own: 'The notch, 5 cm wide, is a guess, because its size is not decided. The plate is drawn straight.' }),
]);
