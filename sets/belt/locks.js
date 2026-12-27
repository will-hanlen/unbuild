// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, bandLock, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('belt', 'Belt and wedge pair', 'Belt', 'One of two belts. Wedges driven past each other draw its loops together. To open: a prop under the crown, then the mallet from the other end.', () => bandLock('Belt'), { times: 0.5, guess: ['Belt', 'Wedge pair'], look: [16, 14], own: 'Sizes of the wedges are a guess.' }),
  L('sit', 'Pole on the top plate', 'Sit', 'The pole pushes outward, and the belts take that. Only the rope over the roof stops it from lifting.', () => {
    const k = Math.tan(Math.PI / 6), f = x => (x + 30) * k, up = 90 / Math.cos(Math.PI / 6);
    return [part('Sill, top plate', [box(-80, 80, -80, 0, -250, -20.5), box(-80, 80, -80, 0, 20.5, 250), prism('z', -20.5, 20.5, [-80, -80], [80, -80], [80, 0], [-30, 0], [-80, f(-80)])], [], S), part('Pole', [prism('z', -20, 20, [-300, f(-300)], [400, f(400)], [400, f(400) + up], [-300, f(-300) + up])], [[0, 1, [0, 190, 0]]], { short: true, turned: 30 })]; }, { look: [25, 12], own: 'The notch, 5 cm wide, is a guess. The plate is drawn straight.' }),
]);
