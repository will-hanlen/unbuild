// Do the skins of the plate buckle? By hand: node sets/banyan/skins.mjs   The formula for a long strip of plate, pressed along its length: 4 x pi² E / 12 (1 - nu²) x (thick / free width)² if its edges may turn, 6.97 in place of 4 if they are held firmly
// free width: between the rails along the edges, 30 mm each, and a rib in the middle if there is one. Plywood is taken as equally stiff both ways, as in the engine
import { WOOD } from '../../engine/look.js';
const { E, NU, SKIN } = WOOD, t = 7.5, at = (b, k) => k * Math.PI ** 2 * E / 12 / (1 - NU * NU) * (t / b) ** 2, kg = w => 1.06 * w * 0.065 * 450;
console.log(`Skins may be used up to ${SKIN} N/mm²`);
for (const [what, b, more] of [['rim only', 500, 0], ['one rib of 18 mm in the middle', 241, kg(0.018)], ['one rib of 30 mm in the middle', 235, kg(0.03)], ['two ribs of 18 mm', 155, 2 * kg(0.018)]]) console.log(`${what.padEnd(34)} buckles at ${at(b, 4).toFixed(1)} to ${at(b, 6.97).toFixed(1)} N/mm², ${more.toFixed(2)} kg more`);
