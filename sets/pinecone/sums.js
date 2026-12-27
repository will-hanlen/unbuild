// Hand sums for the skin: node sets/pinecone/sums.js. Limits were written down first:
// rain: wind can push water up an overlap as high as its pressure can hold, so every overlap must rise higher than that; no hole in the way of a drop
// storm: 0.7 kN/m², sucks with up to 1.1 times that at the edges of a wall and 1.8 on a roof edge, times 1.5; strength under 100%. A piece under 10 kg. The whole roof cover weighs no more than the 35 kg/m² that our rooms were calculated with
// N, mm
const Q = 0.0007, SAFE = 1.5, WALL = 1.1, ROOF = 1.8, G = 9.81, BEND = 24 * 0.9 / 1.3, LARCH = 590, OAK_CUT = 3000; // plain sawn larch in a storm; one cut of an oak pin, a guess
export const SCALE = { wide: 792, high: 720, step: 480, thick: 22.5 }, SLOPE = Math.atan(5 / 12); // three layers of split boards of 7.5 mm, as the rule for wooden shingles asks; roof: 5 up on 12 along
const lap = SCALE.high - SCALE.step, tilt = Math.atan(26 / SCALE.step), out = [], say = (what, share) => out.push([what, Math.round(share * 100) + '%']);
const head = Q * 1e6 / G; // mm of water that the storm can hold up, if it presses fully on the overlap
say(`Wall: the storm pushes water up ${head.toFixed(0)} mm, the overlap rises ${lap}`, head / lap);
for (const [name, a] of [['5 on 12, chosen', SLOPE], ['4 on 12', Math.atan(4 / 12)], ['3 on 12', Math.atan(3 / 12)]]) { const up = lap * Math.sin(a - tilt); say(`Roof ${name}: the overlap rises ${up.toFixed(0)} mm`, head / up); }
// what a piece weighs
const boards = SCALE.wide * SCALE.high * SCALE.thick * LARCH / 1e9, hooks = 4 * 24 * 105 * 68 * LARCH / 1e9 + 2 * 668 * 40 * 18 * LARCH / 1e9; export const KG = boards + hooks;
const field = SCALE.wide * SCALE.step / 1e6 * 1.01, rib = 288 * 16 * 2.4 * 0.95 * LARCH / 1e6, lath = 136 * 7.4 * 2 * LARCH / 1e6;
// a scale in the storm. Three layers of boards span between two battens; four hooks hang on pins
const pull = k => SAFE * Q * k * SCALE.wide * SCALE.step, net = k => pull(k) - 0.9 * KG * G * (k === ROOF ? Math.cos(SLOPE) : 0);
say('Storm sucks on a scale at the roof edge: one of four hooks, its finger sheared off', net(ROOF) / 4 / (24 * 39 * 2 * 0.9 / 1.3 / 1.5)); say('The same, the pin bends between rib and hook', net(ROOF) / 4 * 38 / (Math.PI * 24 ** 3 / 32) / (30 * 0.9 / 1.3));
say('The same, the scale bends along its boards, held 28 cm above its lower edge', SAFE * Q * ROOF * 280 ** 2 / 2 / (7.5 * 7.5 / 6 * 3) / BEND);
// a rib on the wall from the foot to the rafter, and as a rafter between posts 1 m apart
const W = (24 * 160 ** 3 / 12 - 2 * (24 * 26 ** 3 / 12 + 24 * 26 * 40 ** 2)) / 80, line = SAFE * Q * WALL * 800; say('A rib of the wall, 2.8 m between foot and rafter', line * 2800 ** 2 / 8 / W / BEND); const sag = 5 * line / SAFE * 2800 ** 4 / (384 * 11000 * W * 80);
say('A rafter under snow, posts 1 m apart', SAFE * (0.0012 + 0.00035) * 800 * 1000 ** 2 / 8 / W / (24 * 0.8 / 1.3));
// the roof wants to leave: what one post holds down
const skin = KG / field + (rib + 2 * lath + 1.5) / (0.8 * 2.88), lift = SAFE * Q * 1.1 * 1e6 - 0.9 * skin * G * Math.cos(SLOPE); say('Storm lifts the whole roof: one post on the lid, held by one cone pin of 2.9 kN', lift * 0.8 * 1.1 / 2900);
say('Foot of a rib, pushed out by the same storm, for one pin', line * 2800 / 2 / OAK_CUT);
const fat = 2 * 0.09 * 45; say(`Roof: skin ${skin.toFixed(0)} kg/m² and fat ${fat.toFixed(0)}, against the 35 we counted`, (skin + fat) / 35);
// rain that gets into a joint between two scales runs down the grooves of the lath
const rain = 0.05 / 1e3 * 8 * 2.9 / 2; // liters a second: a cloudburst of 0.05 mm a second on a strip 8 cm wide, 2.9 m long, half of it going in
if (process.argv[1]?.endsWith('sums.js')) { const w = Math.max(...out.map(o => o[0].length)); console.log(out.map(([a, b]) => a.padEnd(w + 2) + b).join('\n')); console.log(`A scale weighs ${KG.toFixed(1)} kg, a rib ${rib.toFixed(1)}, a lath ${lath.toFixed(1)}. A rib of the wall bends ${sag.toFixed(0)} mm. Heat through wall and 18 cm of fat: ${(1 / (0.3 + 0.18 / 0.04)).toFixed(2)} W/m²K, without the wood in between`); }
