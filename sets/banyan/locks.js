// How two plates of this set lock, in a wall and around a corner. Millimeters, y up. Closed when the slider is at its start. The key gets thinner toward its far end, drawn in four steps
import { L, S, box, prism, part, locks, many } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
const LAYERS = [0, 1, 2, 3].map(k => ({ a: 40 - 20 * (k + 1), b: 40 - 20 * k, less: 0.4 + 0.85 * k })); // from the thick end down
// one half of the key, or the wood around it: s = -1 to the left, 1 to the right
const half = (s, { a, b, less }) => prism('z', a, b, [0, less - 30], [s * 40, less - 50], [s * 40, 50 - less], [0, 30 - less]);
const around = (s, { a, b, less }) => [1, -1].map(u => prism('z', a, b, [0, u * (30 - less)], [s * 40, u * (50 - less)], [s * 40, u * 130], [0, u * 130]));
const key = steps => part('Key', many(LAYERS, l => [half(-1, l), half(1, l)]), steps), flat = s => [box(...(s < 0 ? [-260, -40] : [40, 260]), -130, 130, -40, 40), ...many(LAYERS, l => around(s, l))];
export const views = locks(pieces, [
  L('key', 'The key', 'Bow tie and wedge', 'It gets thinner toward its far end. Driven in, it draws the two plates together.', () => [part('Plate', flat(-1), [], S), part('Plate', flat(1), [[0.6, 1, [170, 0, 0]]], S), key([[0, 0.55, [0, 0, 230]]])], { times: 6, look: [24, 24], own: 'One every 16 cm. Birch plywood, because solid oak would shrink and come loose. The taper is 1 mm on every 12 mm.' }),
  L('corner', 'Around a corner', 'The same key', 'One plate ends at the flat side of the other. The key goes in from outside.', () => [part('Plate', flat(-1), [[0.6, 1, [-170, 0, 0]]], S), part('Plate', [box(0, 80, -130, 130, -260, -40), box(40, 80, -130, 130, -40, 40), ...many(LAYERS, l => around(1, l))], [], S), key([[0, 0.55, [0, 0, 230]]])], { times: 6, look: [-28, 24], own: 'No post is needed. Where a band also ends at this corner, its keys must sit between these.' }),
]);
