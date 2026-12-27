// How two pieces of this set lock, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, locks, many, part, prism } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
const AT = [-195, -65, 65, 195], round = r => Array.from({ length: 16 }, (_, i) => [r * Math.cos(i * Math.PI / 8), r * Math.sin(i * Math.PI / 8)]);
const tongue = (c, y1) => [box(c - 45, c + 45, 0, 24, -15, 15), box(c - 45, c - 15, 24, 42, -15, 15), box(c + 15, c + 45, 24, 42, -15, 15), box(c - 45, c + 45, 42, y1, -15, 15)];
// one side of a tile. s: 1 lies behind the seam, -1 in front of it. mine: the two fields where it has fingers
const tile = (s, mine) => { const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]); return [box(-260, 260, 0, 60, ...z(-300, -118)), ...many(AT, c => (mine.includes(c) ? [box(c - 64, c + 64, 0, 24, ...z(-118, -16)), box(c - 64, c + 64, 0, 24, ...z(16, 50)), box(c - 64, c - 46, 0, 24, -16, 16), box(c + 46, c + 64, 0, 24, -16, 16)] : [box(c - 64, c + 64, 0, 60, ...z(-118, -52))]))]; };
const key = (c, s, a, b) => part('Key', [box(c - 15, c + 15, 24, 42, ...(s > 0 ? [-45, 48] : [-48, 45]))], [[a, a + 0.15, [0, 0, -66 * s]], [a + 0.15, b, [0, 260, 0]]]);
export const views = locks(pieces, [
  L('key', 'Two tiles on a short strip', ['Tile', 'Short strip', 'Key'], 'Four oak tongues stand up from the strip, through slots in the fingers of both tiles. A flat key through each tongue holds the tile down. To open one side: pull its two keys back and lift the tile.', () => {
    const [a, b, c, d] = AT; return [part('Short strip', [box(-275, 275, -260, -1, -25, 25), ...many(AT, x => tongue(x, 62))], [], S), part('Tile', tile(1, [a, c]), [[0.55, 1, [0, 230, -60]]], S), part('Tile', tile(-1, [b, d]), [], S), key(a, 1, 0, 0.5), key(c, 1, 0.05, 0.55), key(b, -1, 2, 3), key(d, -1, 2, 3)]; }, { look: [28, 34], own: 'Nothing takes up the play sideways yet. The strength of the lock is worked out by hand.' }),
  L('peg', 'A wall strip on the floor', ['Wall strip', 'Short strip, long tongues on one side', 'Peg'], 'Long tongues reach up through the floor. The wall strip is pushed over them from inside the room, and a peg goes through its back and each tongue. To open: pull the four pegs, then pull the strip into the room.', () => {
    const back = many(AT, c => [box(c - 65, c - 13, 0, 102, -25, -15), box(c + 13, c + 65, 0, 102, -25, -15), box(c - 13, c + 13, 0, 43, -25, -15), box(c - 13, c + 13, 69, 102, -25, -15)]), ribs = [[-275, -243], [-147, -113], [-17, 17], [113, 147], [243, 275]].map(([p, q]) => box(p, q, 0, 102, -15, 25));
    const tongues = many(AT, c => [box(c - 45, c - 13, 0, 98, -14, 14), box(c + 13, c + 45, 0, 98, -14, 14), box(c - 13, c + 13, 0, 43, -14, 14), box(c - 13, c + 13, 69, 98, -14, 14)]);
    return [part('Tile', [box(-300, 300, -60, -1, -240, 240)], [], S), part('Short strip, long tongues on one side', tongues, [], S), part('Wall strip', [box(-275, 275, 102, 420, -25, 25), ...back, ...ribs], [[0.5, 1, [0, 0, -330]]], S),
      ...AT.map((c, i) => part('Peg', [prism('z', -48, 14, ...round(12).map(([x, y]) => [x + c, y + 56]))], [[i * 0.08, 0.2 + i * 0.08, [0, 0, -110]], [0.5, 1, [0, 0, -330]]]))]; }, { look: [208, 26], own: 'The sides of wall strips are joined by ears on a pin. That corner has not been drawn exactly.' }),
]);
