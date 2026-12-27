// Hand sums for this set: node sets/mangrove/sums.js. Loads and limits were written down before the first sum, nothing was tried on real wood.
// Loads: people on the balcony 4 kN/m² (the European rule for balconies asks 2.5 to 4), one person 1 kN on one board, snow 1.2 kN/m² on the glass, wet soil 14 kg per m² and cm (F16), a storm of 0.7 kN/m².
// Limits: strength under 100% with every load times 1.5; a deck board bends 5 mm at most; the house carries no weight, it only keeps the frame from tipping
// Wood: plain sawn larch, C24, wet outdoors: 24 N/mm² x 0.7 / 1.3. N and mm
const SAFE = 1.5, BEND = 24 * 0.7 / 1.3, PRESS = 21 * 0.7 / 1.3, SIDE = 2.5 * 0.7 / 1.3 * 1.5, E = 11000, out = [], say = (what, share) => out.push([what, Math.round(share * 100) + '%']);
const BAY = 800, SPAN = 1280, crowd = 0.004, soil = 14 * 24 * 9.81 / 1e6; // N/mm²; a trough holds 24 cm of earth
const holes = 2 * (26 ** 3 / 12 + 26 * 40 ** 2) * 24, plank = (24 * 160 ** 3 / 12 - holes) / 80, trough = soil * 712 * 272 + 90; // N, with its wood
export const TROUGH = trough / 9.81;
const board = F => (F * 728 / 4 - F * 300 / 8) / (160 * 30 * 30 / 6);
say('One person on one deck board, bending', board(SAFE * 1000) / BEND); say('the same board bends down, limit 5 mm', 1000 * 728 ** 3 / (48 * E * 160 * 30 ** 3 / 12) / 5);
// the rule for railings in homes is a push of 0.5 kN on each meter, for crowds 1 kN
const push = (w, L, h, b) => SAFE * w * L * L / 8 / (b * h * h / 6) / BEND;
say('People lean on the railing at the front, crowd', push(1, 728, 30, 160)); say('People lean on the railing at the ends, home', push(0.5, SPAN, 24, 160)); say('the same, crowd', push(1, SPAN, 24, 160));
// each arm carries half a bay
const q = crowd * BAY / 2; say('Balcony full of people, bending of an arm', SAFE * q * SPAN ** 2 / 8 / plank / BEND);
const front = q * 1600 / 2 + trough / 2; say('The arm lies on the end of a plank, wood pressed across the grain', SAFE * front / (24 * 160) / SIDE);
say('A trough of wet soil in front of the rail, its arm held only by three pins', (() => { const F = SAFE * trough / 2, M = F * (1680 - 1347), J = [[-26.7, -26.7], [53.3, -26.7], [-26.7, 53.3]].reduce((s, [a, b]) => s + a * a + b * b, 0); return (M * 60 / J + F / 3) / 3000; })());
// a post: three planks of 24 mm. Weak way: along the wall, free between the deck and the ground. Three loose planks, and three that act as one half as well as if glued
const post = 2 * front + 2 * (0.0012 * BAY / 2 * 1600 / 2) + 400, bent = (I, L) => { const A = 3 * 24 * 160, l = L / Math.sqrt(I / A) / Math.PI * Math.sqrt(21 / 7400), k = 0.5 * (1 + 0.2 * (l - 0.3) + l * l); return SAFE * post / A / (PRESS / (k + Math.sqrt(k * k - l * l))); };
const loose = 3 * 160 * 24 ** 3 / 12, one = 160 * 72 ** 3 / 12;
say('A front post, its three planks not helping each other', bent(loose, 2560)); say('the same, pinned together, half as stiff as one piece', bent(one / 2, 2560));
// plain wood splits along the grain where a pin pushes across it. The European rule, and half of it near an end. up: how far from the hole to the edge the pin pushes toward
const split = (F, up) => (SAFE * F) / (14 * 24 * Math.sqrt(up / (1 - up / 160)) * 0.7 / 1.3 / 2);
say('Splitting: the inner end of an arm that carries a trough', split(trough / 2 * 240 / 120, 120));
say('Splitting: snow on the glass roof, one end of its arm', split(0.0012 * BAY / 2 * 1600 / 2 + 60, 120)); say('Splitting: a storm lifts the same arm', split(0.0007 * 1.2 * BAY / 2 * 1600 / 2, 40));
// a storm under the glass roof, against nine tenths of what one bay weighs: two posts, arms, roof, deck, railing, trough
const lift = 0.0007 * 1.2 * BAY * 1600 * SAFE, own = 32.5 + 35.9 + 4 * 3.4 + 2 * 9.2 + 10 * 2.4 + 5 * 2.4 + 2 * 1.7 + 8.9, dry = 0.6 * soil * 712 * 272 / 9.81;
say('A storm lifts the glass roof, troughs empty', lift / (0.9 * 9.81 * own)); say('the same, with dry earth in the troughs', lift / (0.9 * 9.81 * (own + dry)));
say('A storm on a glass front 2.4 m high, one tie to the house, if it may take 1.5 kN', SAFE * 0.7 * 0.8 * 2.4 * 1e3 / 2 / 1500);
const w = Math.max(...out.map(o => o[0].length)); console.log(out.map(([a, b]) => a.padEnd(w + 2) + b).join('\n')); console.log(`A trough full of wet soil weighs ${TROUGH.toFixed(0)} kg. A front post carries ${(post / 9.81).toFixed(0)} kg. One bay weighs ${own.toFixed(0)} kg, without earth.`);
