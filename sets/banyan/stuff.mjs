// What one house takes: material, glue, cuts, hours. node sets/banyan/stuff.mjs [common]   Everything is counted from house.js, the assumptions stand in the lines below
import { COMMON, HOUSE, house } from './house.js'; import { KIT, HEAVY } from './kit.js'; import { build, seam } from './form.js';
const PLAN = process.argv[2] === 'common' ? COMMON : HOUSE, L = house(PLAN), n = {}; for (const p of L) n[p.n] = (n[p.n] ?? 0) + 1;
const own = Object.entries(n).filter(([k]) => !KIT[k].bought), m3 = {}, sheet = {}; let glue = 0, saw = 0;
for (const [k, c] of own) { const f = KIT[k].slant ? 0.56 : 1; for (const [m, s] of KIT[k].parts) { const [a, b, t] = [...s].sort((x, y) => y - x); m3[m] = (m3[m] ?? 0) + c * f * a * b * t * 1e-9; if (m === 'ply') sheet[t] = (sheet[t] ?? 0) + c * f * a * b * 1e-6; saw += c; } if (KIT[k].parts.filter(p => p[0] === 'ply').length > 1) glue += c; }
// keys: every seam of the frame, and the edges of floors by hand: 2 for each long edge
const b = build('', PLAN.frame.high, PLAN.frame), E = new Map(), key = q => q.map(Math.round).join(); let keys = 0; for (const [i, p] of Object.entries(b.plates)) for (let k = 0; k < 4; k++) { const a = p.at[k], c = p.at[(k + 1) % 4], id = [key(a), key(c)].sort().join('|'); (E.get(id) ?? E.set(id, []).get(id)).push([i, a, c]); }
for (const l of E.values()) for (let k = 1; k < l.length; k++) { const [, a, c] = l[0], len = Math.hypot(...a.map((v, i) => v - c[i])), u = c.map((v, i) => (v - a[i]) / len), s = seam(b.plates, l[0][0], l[k][0], u); if (isFinite(s.keys)) keys += s.keys * len / 1000; }
const floorKeys = L.filter(p => p.part === 'floors' && /plate/i.test(p.n)).length * 3; keys = Math.round(keys + floorKeys);
const ply = Object.entries(sheet).map(([t, a]) => `${t} mm ${Math.round(a)} m²`).join(', ');
console.log('made here:', own.reduce((s, [, c]) => s + c, 0), 'pieces, bought:', Object.entries(n).filter(([k]) => KIT[k].bought).map(([k, c]) => `${c} ${k}`).join(', '));
console.log('plywood:', ply, `(${m3.ply.toFixed(1)} m³) and ${(keys * 0.0004).toFixed(1)} m³ for ${keys} keys`); console.log('wood:', ['spruce', 'larch'].map(m => `${m} ${m3[m].toFixed(1)} m³`).join(', '), '| wool', m3.wool.toFixed(0), 'm³,', (m3.wool * HEAVY.wool).toFixed(0), 'kg | glass', (m3.glass * 1000 / 3).toFixed(0), 'm² of panes');
console.log('pieces with glue:', glue, ' single parts to saw:', saw);
{ const len = f => L.filter(p => p.n === 'Sill' && f(p)).length * 1.1, wall = len(p => p.c[1] === -45), floor = len(p => p.c[1] !== -45); console.log(`gravel: ${(wall * 0.5 * 0.4).toFixed(0)} m³ in trenches 50 wide and 40 deep under ${wall.toFixed(0)} m of sills with walls, ${(floor * 0.3 * 0.15).toFixed(0)} m³ under ${floor.toFixed(0)} m with floors`); }
