// Hand sums for the key that joins two plates of this set: node sets/banyan/sums.js. Written down before the first result, nothing was tried on real wood
// A key is shaped like a bow tie. It drops into both plates from the side and fills their whole depth of 80 mm. It presses on the skins (birch plywood, 6.5 mm each side) and on a spruce rail glued along the edge between them
const SAFE = 1.5, K = 0.7 / 1.3, SKIN = 9, KG = [680, 450], OAK = 18 * K, RAIL = 2.5 * K * 1.5, SHEAR = 4 * 0.67 * K; // N/mm² that may be used: press on plywood (E01), pull on oak, press across the grain of the rail, shear along the grain
const deep = 80, skins = 13, neck = 60, head = 100, half = 40, flank = (head - neck) / 2; // mm. half: length of the key in each plate, and in a post of 160 mm: its core of 80 mm stays whole, and a key slides out past the plate beside it
const push = flank * 2 * skins * SKIN + flank * 2 * (deep - skins) * RAIL, pull = neck * deep * OAK, shear = 2 * half * deep * SHEAR, holds = Math.min(push, pull, shear) / 1000;
const slide = (half * skins * SKIN + half * (deep - skins) * RAIL) / 1000, tilt = half * 2 / 3, kN = v => v.toFixed(1);
console.log(`One key, pulled: the plates at its slanted sides hold ${kN(push / 1000)} kN, its neck ${kN(pull / 1000)}, its ears ${kN(shear / 1000)}. So ${kN(holds)} kN`);
console.log(`One key, pushed along the seam: ${kN(slide)} kN`);
// the plate: 56 x 112 cm, two skins of 6.5 mm, a spruce rail 30 mm wide on all four edges, and wool or air between
const plate = (0.56 * 1.12 * skins * KG[0] + 2 * (1.12 + 0.5) * 0.03 * (deep - skins) * KG[1]) / 1000; console.log(`One plate weighs ${plate.toFixed(1)} kg`);
export const HOLDS = holds, SLIDES = slide;
for (const [what, n, L] of [['The long edge of a plate', 7, 1.12], ['The short edge', 3, 0.56]]) console.log(`${what}, ${n} keys: ${kN(n * holds / L)} kN on each meter`);
// the post: 16 x 16 cm, 112 cm long, spruce, on each side 7 notches 40 mm deep and 80 mm high in the middle
const notch = 0.04 * 0.08 * 0.16; console.log(`One post weighs ${(450 * (0.16 * 0.16 * 1.12 - 28 * notch * 0.75)).toFixed(1)} kg`); // three quarters: where two notches meet at a corner the wood is counted once
