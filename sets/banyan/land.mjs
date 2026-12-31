// What a commune eats, the land that grows it, and what goes back to the land. node sets/banyan/land.mjs [people]   Yields are our cautious guesses for farming without bought fertilizer
const PEOPLE = +process.argv[2] || 24, LOST = 0.25, CLOVER = 0.25; // lost: seed, mice, rot, bad years. clover: the part of the field that rests and feeds the soil
// grams a day for one person, kcal in 100 g, protein and nitrogen in %, tons a hectare, part of the harvest that is eaten, kg in a liter when stored
const FOOD = { grain: { g: 300, kcal: 335, protein: 11, N: 1.9, t: 3.5, use: 1, l: 0.75 }, potatoes: { g: 500, kcal: 77, protein: 2, N: 0.32, t: 20, use: 1, l: 0.65 }, 'beans and lentils': { g: 80, kcal: 340, protein: 23, N: 3.7, t: 2, use: 1, l: 0.8, fixes: true }, 'sunflowers for oil': { g: 40, kcal: 884, protein: 0, N: 2.8, t: 1.5, use: 0.3, l: 0.4, cake: true } }, GARDEN = { m2: 110, kcal: 300, protein: 8 };
let kcal = GARDEN.kcal, protein = GARDEN.protein, field = 0, out = 0; const f = (v, d = 0) => v.toFixed(d);
for (const [n, c] of Object.entries(FOOD)) { const eaten = c.g * 0.365, kg = eaten / c.use / (1 - LOST), m2 = kg / c.t * 10; kcal += c.g * c.kcal / 100; protein += c.g * c.protein / 100; field += m2; const N = c.fixes || c.cake ? 0 : kg * c.N / 100; out += N;
  console.log(`${n.padEnd(20)} ${f(c.g)} g a day, ${f(kg)} kg harvested a year, ${f(m2)} m² | for ${PEOPLE}: ${f(kg * PEOPLE / 1000, 1)} t, ${f(kg * PEOPLE / c.l / 1000, 1)} m³ to store`); }
const all = field / (1 - CLOVER) + GARDEN.m2, ate = protein * 0.16 * 0.365;
console.log(`each person: ${f(kcal)} kcal and ${f(protein)} g of protein a day | fields ${f(field)} m², with clover ${f(field / (1 - CLOVER))}, garden ${GARDEN.m2}: ${f(all)} m² | for ${PEOPLE}: ${f(all * PEOPLE / 1e4, 1)} ha`);
console.log(`nitrogen a person and year: the harvest takes ${f(out, 1)} kg out of the soil, the person eats ${f(ate, 1)} kg and gives it all back`);
// toilets: urine 1.4 l and solids 0.14 l a day, and as much again of sawdust and ash twice over. Kept as the guidelines say: urine up to 6 months, solids 2 years
const urine = 1.4 * 182 * PEOPLE, solid = 0.14 * 3 * 730 * PEOPLE; console.log(`to keep: urine of half a year ${f(urine / 1000, 1)} m³, ${Math.ceil(urine / 220)} barrels | solids of two years ${f(solid / 1000, 1)} m³, ${Math.ceil(solid / 220)} barrels`);
