// Which rooms can trunks of three and of four plates make together? node sets/basalt/five.mjs
// A corner of a room has 120 degrees at a trunk of three plates and 90 at one of four. All sides of a room are whole plates between two posts. Every closed room with these corners, sides of up to six plates
const POST = 80, LONG = 1120, side = m => m * LONG + 2 * POST; let best = { gap: 1e9 }, whole = 0, tried = 0;
// five corners, the only mix: 120 + 120 + 120 + 90 + 90 = 540
for (const turns of [[90, 60, 60, 90, 60], [90, 90, 60, 60, 60]]) for (let k = 0; k < 6 ** 5; k++) { const m = [0, 1, 2, 3, 4].map(q => Math.floor(k / 6 ** q) % 6 + 1); let x = 0, y = 0, a = 0; m.forEach((v, q) => { x += side(v) * Math.cos(a * Math.PI / 180); y += side(v) * Math.sin(a * Math.PI / 180); a += turns[q]; }); const gap = Math.hypot(x, y); tried++; if (gap < 1) whole++; if (gap < best.gap) best = { gap, m, turns }; }
console.log(`${tried} rooms with five corners tried, ${whole} close. Best: sides of ${best.m.join(', ')} plates, open by ${best.gap.toFixed(0)} mm`);
