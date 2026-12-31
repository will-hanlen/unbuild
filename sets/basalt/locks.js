// How a plate locks to a post. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
const POST = [[80, -40], [80, 40], [74.6, 49.3], [5.4, 89.3], [-49.3, 74.6], [-89.3, 5.4], [-40, -80], [40, -80]], CUT = [[40, -80], [40, 69.3], [5.4, 89.3], [-49.3, 74.6], [-89.3, 5.4], [-40, -80]]; // from above: whole, and where a slot is
const turn = (a, x, z) => [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)], end = a => prism('y', 0, 260, turn(a, 81, -40), turn(a, 320, -40), turn(a, 320, 40), turn(a, 81, 40)), D = Math.PI / 180;
export const views = locks(pieces, [
  L('post', 'Four plates at a post', 'Bow tie and wedge', 'The key of Banyan. Half of it sits in the plate, half in the post. Neighbors have their slots at different heights, so no two keys meet inside.', () => [
    part('Post', [prism('y', 0, 80, ...POST), prism('y', 180, 260, ...POST), prism('y', 80, 180, ...CUT), prism('z', -40, 40, [40, 180], [80, 180], [80, 160]), prism('z', -40, 40, [40, 80], [80, 100], [80, 80])], [], S),
    part('Plate', [box(81, 320, 0, 80, -40, 40), box(81, 320, 180, 260, -40, 40), box(120, 320, 80, 180, -40, 40), prism('z', -40, 40, [81, 160], [120, 180], [81, 180]), prism('z', -40, 40, [81, 80], [120, 80], [81, 100])], [[0.6, 1, [150, 0, 0]]], S),
    part('Key', [prism('z', -40, 40, [41, 81], [80, 101], [80, 159], [41, 179]), prism('z', -40, 40, [80, 101], [119, 81], [119, 179], [80, 159])], [[0, 0.55, [0, 0, -260]]]),
    part('Plate', [end(60 * D)], [], S), part('Plate', [end(150 * D)], [], S), part('Plate', [end(270 * D)], [], S)], { look: [-30, 38], own: 'The keys of the other three plates sit at other heights and are not drawn. Two plates belong to a trunk, two to its bands.' }),
]);
