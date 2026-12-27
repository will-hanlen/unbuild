// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, box, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('key', 'Key and wedge', 'Key and wedge', 'The floor of the upper box and the top of the lower one, each with its glued corner block, cut out around one key. The head of the key sits below, the wedge goes through its tail above and pulls both together. To open: one blow on the thin side.', () => {
    const slot = (y0, y1) => [box(-130, -20.5, y0, y1, -130, 130), box(20.5, 130, y0, y1, -130, 130), box(-20.5, 20.5, y0, y1, -130, -15.5), box(-20.5, 20.5, y0, y1, 15.5, 130)], block = (y0, y1) => [box(-70, -20.5, y0, y1, -60, 60), box(20.5, 70, y0, y1, -60, 60), box(-20.5, 20.5, y0, y1, -60, -15.5), box(-20.5, 20.5, y0, y1, 15.5, 60)];
    const h = x => 36 + 24 + x * 0.1; // the wedge: 30 high at its thick end, 18 at the thin one
    return [part('Box', [...slot(-12, 0), ...block(-36, -12)], [], { piece: true }), part('Box', [...slot(0, 12), ...block(12, 36)], [[0.5, 0.8, [0, 130, 0]]], { piece: true }),
      part('Key', [box(-30, 30, -58, -36, -15, 15), box(-20, 20, -36, 35, -15, 15), box(-20, -10.5, 35, 66, -15, 15), box(10.5, 20, 35, 66, -15, 15), box(-20, 20, 66, 102, -15, 15), prism('x', -10.5, 10.5, [-15, h(-15)], [15, h(15)], [15, 66], [-15, 66])], [[0.8, 1, [0, -110, 0]]]),
      part('Wedge', [prism('x', -10, 10, [-60, 36], [60, 36], [60, h(60)], [-60, h(-60)])], [[0, 0.45, [0, 0, 210]]])]; }, { look: [40, 24], own: 'Where the slot in the key sits is a guess. With both corner blocks between head and wedge only 36 mm of the key stay behind the wedge. Our calculation assumed 60.' }),
]);
