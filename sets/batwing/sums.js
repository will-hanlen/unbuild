// Hand sums for the cloth skin: node sets/batwing/sums.js. Limits were written down first:
// rain: every lap rises higher than the storm can hold water up, as for the pine cone; no hole in the cloth where water runs
// storm: the pressures of the pine cone, 0.7 kN/m², sucks 1.1 times that on a wall and 1.8 at a roof edge, times 1.5. Strength under 100%. The cloth bulges less than the air gap behind it, so it does not beat on the wool
// cloth: at most 1.4 times the outside it covers, at most four shapes of sheet. A piece under 10 kg. No puddle, also under snow
// N, mm
import { BAY, HOLD, LAP, LONG as SHEET, STEP, STOREY, STRIP, WIDE } from './shape.js';
const Q = 0.0007, SAFE = 1.5, WALL = 1.1, ROOF = 1.8, SNOW = 0.0012, G = 9.81, BEND = 24 * 0.9 / 1.3, LONG = 24 * 0.8 / 1.3, LARCH = 590, OAK_CUT = 3000, SLOPE = Math.atan(5 / 12);
const span = BAY - 2 * HOLD, GAP = 120; // the cloth between two ribs; the air between cloth and wool
const out = [], say = (what, share) => out.push([what, Math.round(share * 100) + '%']), head = Q * 1e6 / G;
say(`Rain between two sheets side by side: the storm holds water up ${head.toFixed(0)} mm, the lap over the rib rises ${LAP.rib}`, head / LAP.rib);
say('Rain at the lap of two storeys, 160 mm', head / (SHEET - STOREY)); say(`Rain at the corner of the house, the lap rises ${LAP.corner} mm`, head / LAP.corner);
const ridge = (STRIP / 2 - 172) * Math.sin(SLOPE); say(`Rain at the ridge: the strip lies ${ridge.toFixed(0)} mm higher than the end of the sheet`, head / ridge); say('Rain at the eave: over a rib the roof cloth hangs 132 mm over the wall cloth, between ribs 246', head / 132); say('Rain where one roof sheet lies on the next, 240 mm on the slant', head / (240 * Math.sin(SLOPE)));
// a cloth between two ribs, pressed or sucked: its pull for each mm, and how far it bulges. EA: its stiffness, N a mm. first: the pull it was stretched with
export function cloth(w, L, EA, first = 0) { let a = 0, b = 1e3; for (let i = 0; i < 99; i++) { const T = (a + b) / 2; if (first + EA * 8 / 3 * (w * L / 8 / T) ** 2 > T) a = T; else b = T; } return { pull: a, bulge: w * L * L / 8 / a }; }
const PVC = { EA: 500, strong: 60 }, PE = { EA: 400, strong: 46 }, COTTON = { EA: 150, strong: 26 }, FIRST = 0.6, YEARS = 7; // EA: guesses. strong: N a mm, from data sheets, see set.md. YEARS: for years of load, sun and seams the strength is divided by 4 to 7, we take 7
const wall = cloth(Q * WALL, span, PVC.EA, FIRST), roof = cloth(Q * ROOF, span, PVC.EA, FIRST);
for (const [n, c] of Object.entries({ 'PVC on polyester': PVC, 'woven polyethylene': PE, 'heavy cotton': COTTON })) { const t = cloth(Q * ROOF, span, c.EA, FIRST); say(`Storm at the roof edge, ${n}: pull ${t.pull.toFixed(1)} kN on each meter, bulge ${t.bulge.toFixed(0)} mm`, t.pull / (c.strong / YEARS)); }
for (const [n, c] of [['PVC', PVC], ['cotton', COTTON]]) say(`Storm presses on a wall, ${n}: bulge ${cloth(Q, span, c.EA, FIRST).bulge.toFixed(0)} mm inward, before it touches the wool at ${GAP}`, cloth(Q, span, c.EA, FIRST).bulge / GAP);
say('The same, PVC gone slack by one part in a hundred', (() => { let s = 1; for (let i = 0; i < 200; i++) { const T = Math.max(0.01, PVC.EA * (8 / 3 * (s / span) ** 2 - 0.01)); s += (Q * span * span / 8 / T - s) * 0.05; s = Math.min(400, Math.max(1, s)); } return s / GAP; })());
// one loop, every 40 cm, goes through the rib and is held by a wedge on the other side
const loop = t => SAFE * t.pull * STEP; say(`One loop at the roof edge, ${(loop(roof) / 1000).toFixed(1)} kN (wall ${(loop(wall) / 1000).toFixed(1)}), against a sewn strap of 16 kN with a third left`, loop(roof) / (16000 / 3));
say('Its wedge, oak, 20 mm at the thin end, bends over the hole', loop(roof) * 26 / 8 * 2 / (40 * 20 ** 2 / 6) / (30 * 0.9 / 1.3)); say('It presses on the side of the rib', loop(roof) / (40 * 100) / (2.5 * 0.9 / 1.3)); // counted on 5 cm of wood on both sides of the hole
export const PULL = { wall: loop(wall), roof: loop(roof), first: FIRST * STEP };
// a rib is two planks that stand 8 cm apart in depth. They are counted side by side, not as one
const W = (24 * 160 ** 3 / 12 - 2 * (24 * 26 ** 3 / 12 + 24 * 26 * 40 ** 2)) / 80, line = SAFE * Q * WALL * BAY;
say('Storm on a rib of the wall, 2.8 m between foot and lid, two planks', line * 2800 ** 2 / 8 / (2 * W) / BEND); say('With two storeys, where only one plank goes through', Math.max(9 / 128, 0.0555) * line * 2800 ** 2 / W / BEND);
say('Foot of that rib, pushed out, for one pin', line * 1400 / OAK_CUT); say('Top of that rib, one pin in the tie', line * 1400 / OAK_CUT);
say('Snow on a rafter, posts 1 m apart', SAFE * (SNOW + 0.0001) * BAY * 1000 ** 2 / 8 / (2 * W) / LONG); const snow = cloth(SNOW, span, PVC.EA, FIRST); say('Snow on the cloth', snow.pull / (PVC.strong / YEARS));
// at a corner no neighbor pulls back. The rib leans on the spreaders, 80 cm apart on the wall and 64 on the roof
const flat = 2 * (160 - 2 * 26) * 24 ** 2 / 6 / 0.8; const side = (t, a) => SAFE * t.pull * a * a / 10 / flat / BEND;
say('Rib at the corner of the house, bent sideways between two spreaders', side(wall, 800)); say('Rib at the end of the roof, the same', side(roof, 640));
const E05 = 7400, squeeze = (t, a) => { const i = 30 / Math.sqrt(12), l = 1552 / i / Math.PI * Math.sqrt(21 / E05), k = 0.5 * (1 + 0.2 * (l - 0.3) + l * l); return SAFE * t.pull * a / (160 * 30) / (21 * 0.9 / 1.3 / (k + Math.sqrt(k * k - l * l))); };
say('A spreader at the wall, squeezed', squeeze(wall, 800)); say('A spreader at the end of the roof, squeezed', squeeze(roof, 640));
// flaps and their ties: a stick of ash, 30 x 30, in the hem, tied at two places 1.55 m apart
const flap = SAFE * Q * ROOF * 130; say('Stick in the hem of a flap', flap * 1550 ** 2 / 8 / (30 ** 3 / 6) / (30 * 0.9 / 1.3)); say('One tie of a flap, a toggle that carries 1.3 kN', flap * SHEET / 2 / 1300);
// the roof wants to leave
const kg = { cloth: 0.65, sheet: WIDE * SHEET / 1e6 * 0.65 + 0.7 + 1.9, rib: 288 * 16 * 2.4 * 0.95 * LARCH / 1e6, spreader: 1.548 * 0.16 * 0.03 * LARCH + 0.3 }; const light = kg.cloth * 1.25 + (2 * kg.rib + 5 * kg.spreader) / (1.6 * 2.88) + 2, lift = SAFE * Q * 1.1 * 1e6 - 0.9 * light * G * Math.cos(SLOPE);
say('Storm lifts the whole roof: one post on the lid, held by one cone pin of 2.9 kN', lift * 1.6 * 0.96 / 2900); const fat = 2 * 0.09 * 45; say(`Roof: skin ${light.toFixed(0)} kg/m² and wool ${fat.toFixed(0)}, against the 35 we counted`, (light + fat) / 35);
// cloth and outside, m². The outside is a smooth wrap at the line where the cloth is held; ribs are not counted as outside
const S = WIDE * SHEET / 1e6, H = S / 2, T = STRIP * SHEET / 1e6; export const GABLE = 5.2 * (0.373 + (1.456 - 0.373) / 2), RIDGE = 2992 / 1000; // the gable cloth, and the way from the eave to the ridge
const around = 4 * 4.8 + 4 * 0.407, cover = (n, s) => { const c = n.s * S + (n.h ?? 0) * H + n.t * T + (n.g ?? 0) * GABLE; say(`Cloth for ${s.what}: ${c.toFixed(0)} m² on ${s.out.toFixed(0)} m² outside, limit 1.4`, c / s.out / 1.4); return c / s.out; };
const top = 2 * 5.4 * (RIDGE + 0.09) + 2 * (GABLE - 5.2 * 0.26);
export const RATIO = [
  cover({ s: 12 + 6, t: 4 + 4 + 3, g: 2 }, { what: 'one room', out: around * 2.96 + top }),
  cover({ s: 24 + 6, t: 8 + 4 + 3, g: 2 }, { what: 'two storeys', out: around * 5.76 + top }),
  cover({ s: 24 + 6, h: 12, t: 12 + 4 + 3, g: 2 }, { what: 'two storeys of the cuttlebone, 40 cm higher each', out: around * 6.56 + top }),
  // low room left, its roof one slope up to the wall of the high one. Sheets: low walls 3 + 6, its two side walls under the roof 2 x (half, sheet, sheet), roof 6; high room: front and back 12, right 6, left above the low roof 3 halves, roof 6
  cover({ s: 9 + 4 + 6 + 18 + 6, h: 2 + 3, t: 2 + 4 + 2 + 4 + 4 + 3, g: 2 }, { what: 'a low and a high room side by side', out: (4.8 + 2 * 4.8 + 0.8) * 2.96 + 2 * 5.2 * 2.08 / 2 + 5.4 * 5.54 + (2 * 4.8 + 0.8) * 5.76 + 4.8 * 5.76 + 0.8 * 2.8 + 4.8 * 0.7 + top }),
];
if (process.argv[1]?.endsWith('sums.js')) { const w = Math.max(...out.map(o => o[0].length)); console.log(out.map(([a, b]) => a.padEnd(w + 2) + b).join('\n')); const air = 1.2, m = kg.cloth + 0.6 * air * span / 1000, flutter = f => Math.sqrt(Math.PI * f * 1000 / (air * span / 1000));
  console.log(`A sheet is ${WIDE} x ${SHEET} mm, ${S.toFixed(1)} m², and weighs ${kg.sheet.toFixed(1)} kg in PVC with its stick and loops. A spreader ${kg.spreader.toFixed(1)} kg.`);
  console.log(`Pull while there is no wind: ${FIRST} kN on each meter, ${(FIRST * STEP / 1000 * 1000).toFixed(0)} N a loop. It hums at about ${(Math.sqrt(FIRST * 1000 / m) / 2 / (span / 1000)).toFixed(0)} beats a second. A rough rule lets it flap from ${flutter(FIRST).toFixed(0)} m/s, and from ${flutter(0.1).toFixed(0)} when it has gone slack. The storm here is ${Math.sqrt(2 * Q * 1e6 / 1.25).toFixed(0)} m/s.`);
  console.log(`Wedges: 24 mm of pull at each side. The cloth can grow ${(48 / span * 100).toFixed(1)}% before they are at their end.`);
  const vapor = 680 * 2e-10 / 0.8 * 86400 * 1000, room = 0.1 * GAP / 1000 * 86400 * 1; console.log(`Water vapor through a wall in winter: about ${vapor.toFixed(0)} g a day on each m². Slow air in the gap, 10 cm a second, can carry off ${room.toFixed(0)} g a day on each meter of wall, for ${(3 * vapor).toFixed(0)} that come.`);
  console.log(`The storm lifts one room with ${(SAFE * Q * 1.1 * 5.4 * 5.9 * 1000).toFixed(0)} kN. Skin and wool of the roof weigh ${((light + fat) * 5.4 * 6 * G / 1000).toFixed(0)} kN, those of the pine cone about ${(35 * 5.4 * 6 * G / 1000).toFixed(0)}.`); }
