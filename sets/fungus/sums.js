// Hand sums for this set: node sets/fungus/sums.js. The loads and limits were written down first (set.md), nothing here was tried on real wood.
// N and mm. SAFE: every load is multiplied by it. PIN: what an oak pin of 24 mm holds in one cut, a guess
const SAFE = 1.5, PIN = 3000, BEND = 14, E = 8500, out = [], say = (what, share, note = '') => out.push([what, Math.round(share * 100) + '%', note]);
// pins of one arm at an upright: load F at `out` mm from the middle of the group, one cut each
const group = (F, far, P) => { const c = [0, 1].map(k => P.reduce((s, p) => s + p[k], 0) / P.length), J = P.reduce((s, p) => s + (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2, 0), M = F * (far - c[0]); return Math.max(...P.map(p => Math.hypot((M * (p[1] - c[1])) / J, F / P.length + (M * (p[0] - c[0])) / J))) / PIN; };
const three = [[40, 40], [120, 40], [40, 120]], four = [...three, [120, 120]], W = (b, t) => (b * t * t) / 6, holes = 2 * (26 ** 3 / 12 + 26 * 40 ** 2) * 24, plank = ((24 * 160 ** 3) / 12 - holes) / 80; // a plank on edge with two holes in one line
// a board 30 mm thick, 728 between the arms, load over 300 mm in its middle
const board = (F, n) => (F * 728) / 4 - (F * 300) / 8, sag = (F, n) => (F * 728 ** 3) / (48 * E * ((n * 160 * 30 ** 3) / 12));
say('Shelf full of books, 40 kg a meter, pins', group(SAFE * 400 * 0.4, 160, three)); say('the same, board sags after years, limit 4 mm', ((5 * 0.4 * 728 ** 4) / (384 * E * ((2 * 160 * 30 ** 3) / 12))) * 3 / 4);
for (const [n, P] of [['three', three], ['four', four]]) { say(`Somebody steps on the front of a shelf, 100 kg, middle, ${n} pins`, group(SAFE * 500, 300, P)); say(`the same, at one end, ${n} pins`, group(SAFE * 1000, 300, P)); }
say('the same, bending of the one board under the foot', board(SAFE * 1000) / W(160, 30) / BEND);
say('Somebody sits on the front board only, 130 kg', board(SAFE * 1300) / W(160, 30) / BEND); say('the same, that board bends down, limit 5 mm', sag(1300, 1) / 5);
say('Desk 80 cm deep without legs, 100 kg leaning on its edge, at one end, four pins', group(SAFE * 1000, 780, four)); say('the same, in the middle of a bay', group(SAFE * 500, 780, four));
say('Desk with legs, the same load, bending of one arm', (SAFE * 1000 * 640) / 4 / plank / BEND); say('Bench for one, 130 kg at one end, two cuts of a leg', (SAFE * 1300) / 2 / PIN);
say('Upright, bent by a shelf that is stepped on', (SAFE * 1000 * 220) / plank / BEND); const books = 6 * 400 * 0.8; say('Head pin, bookcase of six full shelves and somebody on it, 1 kN in the ceiling', (SAFE * (books * 80 + 1000 * 220)) / 2300 / 1000);
// the same arm sawn from a plain board of spruce, 24 mm: does it split along the grain at the pins? EN 1995-1-1, 8.1.4, farthest pin 120 mm from the edge
const split = (14 * 24 * Math.sqrt(120 / (1 - 120 / 160)) * 0.9) / 1.3, column = F => (F * 220) / 80 + F / 2; say('An arm of plain spruce, stepped on in the middle of a bay: splitting', column(SAFE * 500) / split); say('the same, at one end', column(SAFE * 1000) / split); say('wood between its last hole and its end, needed: 4 times the pin, there: 40 mm', (4 * 24) / 40);
// the wall of the house itself: an arm on pins through both 4 mm sheets of a strip 8 cm deep
const press = 12, sheet = 24 * 4 * press; say('An arm pinned straight into a wall strip, 4 mm sheets, stepped on: press in the holes', (SAFE * 1000 * 300) / 76 / 2 / sheet); say('wood the holes take from a sheet 40 cm wide', (5 * 26) / 400);
const w = Math.max(...out.map(o => o[0].length)); console.log(out.map(([a, b]) => a.padEnd(w + 2) + b).join('\n'));
