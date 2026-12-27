// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, box, prism, part, bandLock, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('stand', 'Box, taper plate, box', 'Stand and press', 'The taper plate turns the arch by 6 degrees. Weight and the band press the boxes together.', () => {
    const a = (6 * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), y = x => 301 + (x + 200) * Math.tan(a), P = (u, v) => [-200 + u * c - v * s, 301 + u * s + v * c];
    return [part('Box', [box(-200, 200, 0, 300, -300, 300)]), part('Taper plate', [prism('z', -300, 300, [-200, 300], [200, 300], [200, y(200)], [-200, 301])], [[0.4, 1, [0, 90, 0]]], { mid: 1 }), part('Box', [prism('z', -300, 300, P(0, 0), P(400, 0), P(400, 300), P(0, 300))], [[0, 0.7, [0, 230, 0]]], { turned: 6 })]; }, { look: [20, 14], own: 'Not designed and not drawn: a knob and a hollow that stop a box from sliding sideways.' }),
  L('band', 'Band and wedge pair', 'Band', 'Wedges driven past each other draw the two loops of the band together.', () => bandLock('Band'), { guess: ['Band', 'Wedge pair'], look: [16, 14], own: 'Sizes of the wedges are a guess. By our calculation a pair takes up 2 to 4 cm, but the band stretches by 10 to 18. Wedges alone cannot pull it tight.' }),
]);
