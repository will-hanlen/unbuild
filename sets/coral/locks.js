// How two boxes lock, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, locks, many, part, prism } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
const round = r => Array.from({ length: 16 }, (_, i) => [r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8)]), AT = [-130, 130], H = 16, T = 8, PAD = 18;
// the side of a box that touches the next one, with a thicker pad around each pin. s: which way the box lies
const side = s => { const x = (a, b) => (s > 0 ? [a, b] : [-b, -a]); return [box(...x(0, T), -200, 200, -200, -130 - H), box(...x(0, T), -200, 200, -130 + H, 130 - H), box(...x(0, T), -200, 200, 130 + H, 200), ...many(AT, z => [box(...x(0, T), -200, -H, z - H, z + H), box(...x(0, T), H, 200, z - H, z + H), box(...x(T, T + PAD), -50, -H, z - 50, z + 50), box(...x(T, T + PAD), H, 50, z - 50, z + 50), box(...x(T, T + PAD), -H, H, z - 50, z - H), box(...x(T, T + PAD), -H, H, z + H, z + 50)]), box(...x(T, 260), -200, -200 + T, -200, 200), box(...x(T, 260), -200 + T, 200, 200 - T, 200)]; };
export const views = locks(pieces, [
  L('pin', 'Two boxes side by side', ['Long box', 'Pin'], 'Two pins go through both sides, one near the front and one near the back. You push them in through the hole for the hand. To open: pull both pins back into the box, then slide the box out.', () => [
    part('Long box', side(1), [[0.55, 1, [0, 0, -480]]], S), part('Long box', side(-1), [], S), ...AT.map((z, i) => part('Pin', [prism('x', -26, 54, ...round(15).map(([a, b]) => [a + z, b]))], [[i * 0.12, 0.38 + i * 0.12, [70, 0, 0]], [0.55, 1, [0, 0, -480]]]))], { look: [150, 30], own: 'The top and the front of both boxes are left out. The pads and the pointed pin are a first proposal. Their strength is worked out by hand.' }),
]);
