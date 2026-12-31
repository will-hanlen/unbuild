// How two pieces of this set lock, piece by piece. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, prism, part, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('wind', 'Winder and pin', 'Wind and pin', 'A lever turns the round bar and the straps wind up on it. A pin through its end leans on the cheek and keeps it from turning back.', () => [
    part('Cheek', [box(-9, 9, 0, 160, -70, 70), box(-9, 9, 220, 280, -70, 70), box(-9, 9, 160, 220, -70, -31), box(-9, 9, 160, 220, 31, 70)]), part('Cheek', [box(181, 199, 0, 160, -70, 70), box(181, 199, 220, 280, -70, 70), box(181, 199, 160, 220, -70, -31), box(181, 199, 160, 220, 31, 70)]),
    part('Winder', [box(-45, 203, 162, 218, -28, 28), box(235, 245, 162, 218, -28, 28), box(203, 235, 162, 218, -28, -16), box(203, 235, 162, 218, 16, 28)], [[0.35, 1, [-300, 0, 0]]]), part('Peg', [box(204, 234, 130, 250, -15, 15)], [[0, 0.35, [0, 190, 0]]])], { own: 'Drawn without the straps. The bar is round, here it has corners.' }),
  L('press', 'Strut and corner', 'Press', 'The strut only presses into its corner. It comes out when the straps are loose.', () => { const u = [0.64, 0.768], at = (t, s) => [u[0] * t + u[1] * s, u[1] * t - u[0] * s]; return [
    part('Foot', [box(-200, 420, -100, 0, -150, 150)], [], S), part('Post board', [box(-60, -20, 0, 620, -60, 60)], [], S), part('Post board', [box(-20, 20, 0, 620, -60, 60)], [], S), part('Post board', [box(20, 60, 0, 620, -60, 60)], [], S),
    part('Low corner', [prism('z', -40, 40, [61, 0], [at(250, 60)[0], 0], at(250, 60), at(250, -60), [61, at(250, -60)[1]])]), part('Strut', [prism('z', 0, 40, at(251, 60), at(700, 60), at(700, -60), at(251, -60))], [[0, 1, [0, 0, 320]]], S)]; }),
]);
