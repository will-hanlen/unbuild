// Hand sums for a key that pulls itself tight: node sets/banyan/key.js. Written before the hill was asked. Nothing was tried on real wood
// The bow tie of sums.js, but thinner toward its far end: 1 mm on every 12 mm, on each slanted side. Driven in deeper, it draws the two plates together. It is driven out from the other side
import { HOLDS } from './sums.js';
const deep = 80, head = 100, neck = 60, half = 40, flank = (head - neck) / 2, slope = flank / half, taper = 1 / 12, n = v => v.toFixed(2);
console.log('\n--- the key that pulls itself tight');
// 1 it must stay in: the taper has to be less steep than friction, low and high for wood on wood
for (const mu of [0.2, 0.4]) { const drive = 3, press = drive / 2 / (mu + taper); console.log(`friction ${mu}: ${taper < mu ? 'stays in' : 'SLIDES OUT'}. A push of ${drive} kN presses the plates together with ${n(press)} kN, and ${n(2 * press * (mu - taper))} kN drive it out again`); }
// 2 it shrinks across its width when the air gets drier. Part of its width for each 1% of moisture: solid oak across the grain, birch plywood in its plane. 3% between summer and winter
for (const [wood, part] of [['solid oak', 0.003], ['birch plywood', 0.0002]]) { const thinner = head * part * 3 / 2, gap = thinner / slope; console.log(`${wood}: each side ${n(thinner)} mm thinner in winter, so each plate gets ${n(gap)} mm of play. Driving it ${(gap / taper).toFixed(0)} mm deeper takes that away`); }
// 3 how stiff: wood gives where the key presses, at each of four slanted sides. A guess, low and high, kN for each mm
for (const [what, side] of [['low', 5], ['high', 20]]) console.log(`${what}: one key ${side} kN a mm, so a meter of seam with a key every 16 cm ${n(side / 0.16)}`);
// 4 what it holds: at the thin end the slanted sides are narrower
const less = (flank - deep * taper * slope / 2) / flank; console.log(`It holds ${n(HOLDS * less)} kN pulled, ${n(100 * less)}% of the straight one: ${n(3 * HOLDS * less / 0.56)} kN on a meter of the short edge`);
