// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, box, prism, part, bandLock, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('stand', 'Box, taper plate, box', 'Stand and press', 'Boxes only stand on each other. The taper plate between them turns the arch by 6 degrees. Weight and the band press them together. To open: lift.', () => {
    const a = (6 * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), y = x => 301 + (x + 200) * Math.tan(a), P = (u, v) => [-200 + u * c - v * s, 301 + u * s + v * c];
    return [part('Box', [box(-200, 200, 0, 300, -300, 300)]), part('Taper plate', [prism('z', -300, 300, [-200, 300], [200, 300], [200, y(200)], [-200, 301])], [[0.4, 1, [0, 90, 0]]], { mid: 1 }), part('Box', [prism('z', -300, 300, P(0, 0), P(400, 0), P(400, 300), P(0, 300))], [[0, 0.7, [0, 230, 0]]], { turned: 6 })]; }, { look: [20, 14], own: 'What stops a box from sliding sideways, a knob and a hollow, is not designed and not drawn yet.' }),
  L('band', 'Band and wedge pair', 'Band', 'Both ends of the band have a loop, and the wedge pair goes through both. Driven past each other the wedges get thicker and draw the ends together. To open: put the arch on skids under the ring first, then use the mallet from the other end.', () => bandLock('Band'), { guess: ['Band', 'Wedge pair'], look: [16, 14], own: 'Sizes of the wedges are a guess. By our calculation such a pair takes up 2 to 4 cm, but the band stretches by 10 to 18 cm. Wedges alone cannot pull it tight.' }),
]);
