// Can every piece leave alone? Each piece is moved straight away, along its own three directions and up, down and level, and must pass all the others. Keys, pins and pegs count as pulled.
// node tools/leave.mjs cuttlebone#room    It sees whether there is room, not whether somebody is strong enough, nor what the piece held up: for that, tools/change.mjs gone
import { cross, dot, len, plus, sub, unit } from '../engine/wood.js';
const ROOMS = { up: { storeys: 2 }, wide: { N: 17 } }; // what the forms of coral are made with
const { abs, max, min } = Math, TOUCH = 4; // mm: closer than this is contact, not a collision
const axis = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
// a flat piece: corners in order, thick. A box: its lowest corner and size
export const flat = (name, q, thick) => { const n = unit(cross(sub(q[1], q[0]), sub(q[2], q[0]))), e = q.map((p, k) => unit(sub(q[(k + 1) % q.length], p))); return { name, P: q.flatMap(p => [plus(p, n, thick / 2), plus(p, n, -thick / 2)]), N: [n, ...e.map(v => cross(n, v))], E: [n, ...e] }; };
export const box = (name, at, size) => ({ name, P: [0, 1].flatMap(a => [0, 1].flatMap(b => [0, 1].map(c => [at[0] + a * size[0], at[1] + b * size[1], at[2] + c * size[2]]))), N: axis, E: axis });
const wide = (P, n) => { let a = Infinity, b = -Infinity; for (const p of P) { const v = dot(p, n); a = min(a, v); b = max(b, v); } return [a, b]; };
// how deep two shapes without inward corners are in each other, mm. 0 or less: they stand apart
export function depth(a, b) { let best = Infinity; const ask = n => { const l = len(n); if (l < 1e-6) return; const [p, q] = wide(a.P, n), [r, s] = wide(b.P, n); best = min(best, min(q - r, s - p) / l); }; for (const n of [...axis, ...a.N, ...b.N]) { ask(n); if (best <= 0) return best; } for (const e of a.E) for (const f of b.E) { ask(cross(e, f)); if (best <= 0) return best; } return best; }
const swept = (b, d, l) => ({ ...b, P: [...b.P, ...b.P.map(p => plus(p, d, l))], N: [...b.N, ...b.E.map(e => cross(d, e)).filter(n => len(n) > 1e-3)], E: [...b.E, d] });
// the test takes plates to the middle of a joint. Here each gets its real outline: upright strips end above and below the tiles, and before the corner where strips meet.
// Tongues are not in the outline, so they decide the way: tiles and short strips can only go up or down, wall strips only straight into the room or out
const real = f => Object.entries(f.plates).map(([i, { at: [a, b, c, d], at, kind }]) => { const { deep } = f.kinds[kind]; const up = { ways: [axis[1], [0, -1, 0]], far: 700 }; if (abs(c[1] - b[1]) < 1) return { ...flat(i, at, deep), ...up }; const u = unit(sub(b, a)), T = 30, E = 45, y = (p, h) => plus(p, axis[1], h); const q = flat(i, [y(plus(a, u, E), a[1] < 1 ? 0 : T), y(plus(b, u, -E), a[1] < 1 ? 0 : T), y(plus(c, u, -E), -T), y(plus(d, u, E), -T)], deep); return ['wall', 'brace'].includes(kind) ? { ...q, ways: [q.N[0], q.N[0].map(v => -v)] } : { ...q, ...up }; });
// for each piece the way out with the fewest others in it, best nobody: { name, way, behind }
export function leave(all) {
  return all.map(b => { let best = null; const ways = b.ways ?? []; if (!b.ways) for (const v of [axis[1], ...b.N, axis[0], axis[2]]) for (const s of [1, -1]) { const d = unit(v.map(x => x * s)); if (!ways.some(w => dot(w, d) > 0.999)) ways.push(d); }
    for (const d of ways) { const [a, z] = wide(b.P, d), w = swept(b, d, b.far ?? z - a); if (min(...w.P.map(p => p[1])) < min(0, ...b.P.map(p => p[1])) - TOUCH) continue; // not into the ground
      const behind = all.filter(o => o !== b && depth(w, o) > max(TOUCH, depth(b, o) + 1)).map(o => o.name); if (!best || behind.length < best.behind.length) best = { name: b.name, way: d, behind }; if (!behind.length) break; } return best ?? { name: b.name, behind: ['the ground'] }; });
}
if (process.argv[1]?.endsWith('leave.mjs')) for (const what of process.argv.slice(2)) {
  const [set, one] = what.split('#'), m = await import(`../sets/${set}/form.js`), f = m.forms[one](), all = m.solids ? m.solids(one, { flat, box }) : m.boxes ? m.boxes(ROOMS[one]).map((b, i) => box('b' + i, b.at.map(v => v * m.CELL), b.size.map(v => v * m.CELL))) : real(f), hit = all.flatMap((a, i) => all.slice(i + 1).filter(b => depth(a, b) > TOUCH).map(b => a.name + ' and ' + b.name)), t = leave(all), shut = t.filter(r => r.behind.length); if (hit.length) { console.log(`${what}: ${hit.length} pairs lie in each other: ${hit.slice(0, 4).join('; ')}`); process.exitCode = 1; continue; }
  console.log(`${what}: ${all.length} pieces, ${all.length - shut.length} can leave alone`); const kinds = {}; for (const r of shut) { const k = kinds[f.plates[r.name]?.kind ?? 'box'] ??= { n: 0, most: 0, r }; k.n++; if (r.behind.length > k.most) { k.most = r.behind.length; k.r = r; } } for (const [k, { n, most, r }] of Object.entries(kinds)) console.log(`  ${n} of kind ${k}: up to ${most} others first, like ${r.name}: ${r.behind.slice(0, 5).join(', ')}`);
}
