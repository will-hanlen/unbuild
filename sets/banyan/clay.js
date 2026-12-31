// The boards of clay on every wall of a room. A wooden mushroom in the back of each one goes into a round hole of the plate, the board drops 13 mm and hangs. Four holes on each side of a plate, a board on each. Millimeters
import { GRID as G, STOREY as H } from './form.js';
export const THICK = 35, HOLE = 50, NECK = 24, HEAD = 48, GAP = 12; // what hangs lower than the hole: (50 - 24) / 2
export const WAY = 140; // so much free room in front, and it comes off. Without it the board is shut in: the stair or the counter has to go first
const MIN = 60; // narrower strips are not cut, there the joint is filled by hand
// which side of an upright plate looks into a room: not outside, not into a trunk, not into a band, not into a closed wall, not under the roof
export function room(plan, [X, Y, Z]) { const L = plan.long * G, Q = plan.deep * G, off = v => ((v + G / 2) % G + G) % G - G / 2, gx = off(X), gz = off(Z), i = Math.round(X / G), d = Math.floor(Z / G);
  if (X < -560 || X > L + 560 || Z < -560 || Z > Q + 560 || Y > plan.storeys * H || (Math.abs(gx) < 560 && Math.abs(gz) < 560)) return false;
  const y = ((Y % H) + H) % H; if (y > 2240 + 560 && (Math.abs(gx) < 560 || Math.abs(gz) < 560)) return false; // the hollow of a band
  return !(Math.abs(gx) < 560 && plan.frame.walls.filter(([w]) => w === `z${i}.${d}`).length > 1); } // closed by plates on both sides. With one it is a niche of the room
export function clay(list, put, plan) {
  const cell = 1000, M = new Map(), keys = (lo, hi) => { const k = []; for (let a = Math.floor(lo[0] / cell); a <= Math.floor(hi[0] / cell); a++) for (let b = Math.floor(lo[1] / cell); b <= Math.floor(hi[1] / cell); b++) for (let c = Math.floor(lo[2] / cell); c <= Math.floor(hi[2] / cell); c++) k.push(a + ',' + b + ',' + c); return k; };
  const add = (p, lo = p.c.map((v, q) => v - p.s[q] / 2), hi = p.c.map((v, q) => v + p.s[q] / 2)) => { const b = { p, lo, hi }; for (const k of keys(lo, hi)) (M.get(k) ?? M.set(k, []).get(k)).push(b); };
  for (const p of list) if (p.n === 'Stringer') { const C = Math.abs(Math.cos(p.rx)), S = Math.abs(Math.sin(p.rx)), h = [p.s[0], p.s[1] * C + p.s[2] * S, p.s[1] * S + p.s[2] * C]; add(p, p.c.map((v, q) => v - h[q] / 2), p.c.map((v, q) => v + h[q] / 2)); } else if (!p.slope && !p.rz && !p.rx && p.n !== 'Hook') add(p);
  const ahead = (p, ax, o, clay, own) => { const lo = p.c.map((v, q) => v - p.s[q] / 2), hi = p.c.map((v, q) => v + p.s[q] / 2); (o > 0 ? hi : lo)[ax] += o * WAY; return [...new Set(keys(lo, hi).flatMap(k => M.get(k) ?? []))].some(b => b.p !== own && b.p.c !== p.c && (b.p.n === 'Clay board') === clay && [0, 1, 2].every(q => Math.min(b.hi[q], hi[q]) - Math.max(b.lo[q], lo[q]) > 1)); }, made = [];
  let whole = 0, sawn = 0, area = 0, bare = 0; const why = {};
  for (const p of list.filter(p => /plate/i.test(p.n) && !p.slant && p.s[1] !== 80 && ['frame', 'skin', 'home'].includes(p.part))) { const ax = p.s[0] === 80 ? 0 : 2, al = 2 - ax; if (p.s[ax] !== 80) continue;
    for (const o of [-1, 1]) { const at = [...p.c]; at[ax] += o * 200; if (!room(plan, at)) continue; const tall = p.s[1] > 700, wide = p.s[al] > 700, U = wide ? [-280, 280] : tall ? [-140, 140] : [0], V = tall ? [-280, 280] : [-140, 140];
      for (const u of U) for (const v of V) { const su = tall ? 280 : 560, sv = tall ? 560 : 280, c = [0, 0, 0]; c[ax] = p.c[ax] + o * (40 + THICK / 2); c[al] = p.c[al] + u; c[1] = p.c[1] + v; const lo = [...c], hi = [...c], S = [0, 0, 0]; S[ax] = THICK; S[al] = su - GAP; S[1] = sv - GAP; for (const q of [0, 1, 2]) { lo[q] -= S[q] / 2; hi[q] += S[q] / 2; } area += su * sv / 1e6;
        const near = [...new Set(keys(lo, hi).flatMap(k => M.get(k) ?? []))].filter(b => b.p !== p), hits = () => near.find(b => [0, 1, 2].every(q => Math.min(b.hi[q], hi[q]) - Math.max(b.lo[q], lo[q]) > 1)); let b, n = 0, ok = true;
        while (ok && (b = hits()) && n++ < 9) { const cuts = [1, al].flatMap(q => [[q, 'lo', b.hi[q] + 6], [q, 'hi', b.lo[q] - 6]]).map(([q, e, x]) => { const a = e === 'lo' ? x : lo[q], z = e === 'hi' ? x : hi[q]; return { q, e, x, left: z - a, holds: a < c[q] - 30 && z > c[q] + 30 }; }).filter(k => k.holds && k.left > MIN).sort((k, l) => l.left / (hi[l.q] - lo[l.q]) - k.left / (hi[k.q] - lo[k.q])); if (!cuts.length) { ok = false; why[b.p.n] = (why[b.p.n] ?? 0) + 1; } else (cuts[0].e === 'lo' ? lo : hi)[cuts[0].q] = cuts[0].x; }
        if (!ok || hits()) { bare += su * sv / 1e6; continue; } const s = hi.map((x, q) => x - lo[q]), m = hi.map((x, q) => (x + lo[q]) / 2); n ? sawn++ : whole++; const q = { n: 'Clay board', c: m, s }; add(q); made.push([q, ax, o, p, { part: 'clay', hangs: c.map((x, k) => (k === ax ? p.c[ax] + o * 40 : x)), into: o * (ax ? 3 : 1), tall, on: p.id }]); } } }
  // shut: a stair or a counter stands before it. after: the board around the corner comes off first
  for (const [q, ax, o, p, more] of made) put('Clay board', q.c, q.s, { ...more, shut: ahead(q, ax, o, false, p), after: ahead(q, ax, o, true, p) });
  return { whole, sawn, area, bare, why };
}
