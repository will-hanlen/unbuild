// Hand sums for the key that joins two plates of this set: node sets/banyan/sums.js. Written down before the first result, nothing was tried on real wood
// A key is shaped like a bow tie. It drops into both plates from the side and fills their whole depth of 80 mm. It presses on the skins (birch plywood, 6.5 mm each side) and on a spruce rail glued along the edge between them
const SAFE = 1.5, K = 0.7 / 1.3, SKIN = 9, KG = [680, 450], OAK = 18 * K, RAIL = 2.5 * K * 1.5, SHEAR = 4 * 0.67 * K; // N/mm² that may be used: press on plywood (E01), pull on oak, press across the grain of the rail, shear along the grain
const deep = 80, skins = 13, neck = 60, head = 100, half = 50, flank = (head - neck) / 2; // mm. half: length of the key in each plate
const push = flank * 2 * skins * SKIN + flank * 2 * (deep - skins) * RAIL, pull = neck * deep * OAK, shear = 2 * half * deep * SHEAR, holds = Math.min(push, pull, shear) / 1000;
const slide = (half * skins * SKIN + half * (deep - skins) * RAIL) / 1000, tilt = half * 2 / 3, kN = v => v.toFixed(1);
console.log(`One key, pulled: the plates at its slanted sides hold ${kN(push / 1000)} kN, its neck ${kN(pull / 1000)}, its ears ${kN(shear / 1000)}. So ${kN(holds)} kN`);
console.log(`One key, pushed along the seam: ${kN(slide)} kN`);
// the plate: 60 x 120 cm, two skins of 6.5 mm, a spruce rail 30 mm wide on all four edges, and wool or air between
const plate = (0.6 * 1.2 * skins * KG[0] + 2 * (1.2 + 0.54) * 0.03 * (deep - skins) * KG[1]) / 1000; console.log(`One plate weighs ${plate.toFixed(1)} kg`);
export const HOLDS = holds, SLIDES = slide;
for (const [what, need] of [['any seam', 60]]) console.log(`Keys for each meter of ${what}, ${need} kN: ${kN(need / holds)}, along it ${kN(need / slide)}`);
