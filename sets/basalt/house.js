// Every piece of a building, in its real size, made from the plates that are calculated (form.js). The drawings and the count take it from here. Millimeters, y up
// There a plate reaches to the line where walls meet. Here it ends 8 cm before, at the post
import { build, HALF, POST } from './form.js'; import { KG, LONG, SHORT, T } from '../banyan/form.js';
const { cos, sin, hypot, round } = Math, E = T / 2;
// upright pieces: { n, poly: outline seen from above, y0, y1 }. Lying ones the same
const wall = (a, b) => { const l = hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * E, (b[0] - a[0]) / l * E]; return [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]]; };
const pull = (a, b, d) => { const l = hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) / l * d, a[1] + (b[1] - a[1]) / l * d]; };
// a post seen from above: twelve equal sides, 8 cm from its middle, so that one faces every wall. a: the way of one of its walls. Why: F90
export const twelve = ([x, z], a = 0) => Array.from({ length: 12 }, (_, k) => [x + POST / cos(Math.PI / 12) * cos(a + (k + 0.5) * Math.PI / 6), z + POST / cos(Math.PI / 12) * sin(a + (k + 0.5) * Math.PI / 6)]);
// from: another form of the same kind, for trunks of four plates too (jumps/six/form.js)
export function pieces(rooms, o = {}, from = build) { const f = from(rooms, o), ap = n => n.ap ?? HALF / Math.sqrt(3), out = [], posts = new Map(), near = p => p.map(v => round(v / 20)).join();
  // the lines where walls meet: every corner of every trunk
  for (const p of Object.values(f.plates)) if (p.role === 'trunk') { const { node: n, s } = p; for (const k of n.face.keys()) { const N = n.face.length, a = n.face[k], b = n.face[(k + 1) % N], turn = cos(b - a - 2 * Math.PI / N) > 0.9 ? 1 : -1, AP = ap(n), c = [n.p[0] + AP * cos(a) - turn * HALF * sin(a), n.p[1] + AP * sin(a) + turn * HALF * cos(a)], id = near(c) + ' ' + s; if (posts.has(id)) continue;
    const ways = [[turn * sin(a), -turn * cos(a)], [-turn * sin(b), turn * cos(b)], [cos(a), sin(a)], [cos(b), sin(b)]]; const ends = ways.map(w => Math.atan2(w[1], w[0])); posts.set(id, { c, s, poly: twelve(c, ends[0]), ends, way: ends[0] }); } }
  const lines = new Set([...posts.values()].flatMap(q => { const [x, z] = q.c.map(v => round(v / 20)); return [-1, 0, 1].flatMap(i => [-1, 0, 1].map(j => `${x + i},${z + j}`)); }));
  for (const [id, p] of Object.entries(f.plates)) { const P = p.at.map(q => [q[0], q[2]]), y0 = p.at[0][1], y1 = p.at[3][1];
    if (['lid', 'bottom', 'shelf'].includes(p.role)) { const b = p.band, u = q => (q[0] - b.a.p[0]) * cos(b.dir) + (q[1] - b.a.p[1]) * sin(b.dir) - ap(b.a), L = f.line, h = Math.min(...P.map(u)) + 1, k = p.role === 'shelf' ? (h < L / 2 ? 0 : L - 2 * POST - SHORT) : round(h / (L / (2 * o.long || 4))) * SHORT, at = (x, v) => { const w = ap(b.a) + POST + x; return [b.a.p[0] + w * cos(b.dir) - v * sin(b.dir), b.a.p[1] + w * sin(b.dir) + v * cos(b.dir)]; }, H = HALF - E, y = y0 + (p.role === 'lid' ? -T / 2 : p.role === 'bottom' ? T / 2 : 0); out.push({ id, n: 'Lid', role: p.role, poly: [at(k, -H), at(k + SHORT, -H), at(k + SHORT, H), at(k, H)], y0: y - T / 2, y1: y + T / 2 }); continue; }
    let [a, b] = P; if (lines.has(near(a))) a = pull(a, b, POST); if (lines.has(near(b))) b = pull(b, a, POST); const l = hypot(b[0] - a[0], b[1] - a[1]);
    if (p.role === 'side' || (p.role === 'wall' && l > 600 && !p.back)) { // between the two posts whole plates follow each other
      const d = p.band, u = q => (q[0] - d.a.p[0]) * cos(d.dir) + (q[1] - d.a.p[1]) * sin(d.dir) - ap(d.a) - POST, k = round(u(a) / LONG) * LONG, v = -(a[0] - d.a.p[0]) * sin(d.dir) + (a[1] - d.a.p[1]) * cos(d.dir), at = x => { const w = ap(d.a) + POST + x; return [d.a.p[0] + w * cos(d.dir) - v * sin(d.dir), d.a.p[1] + w * sin(d.dir) + v * cos(d.dir)]; }; if (p.role === 'side') [a, b] = [at(k), at(k + LONG)]; else [a, b] = u(a) < 10 ? [at(0), at(LONG)] : [at(f.line - 2 * POST - LONG), at(f.line - 2 * POST)]; }
    const w = round(hypot(b[0] - a[0], b[1] - a[1])), h = y1 - y0, is = [w, h].sort((x, y) => y - x).join(); const n = { '1120,560': 'Plate', '560,560': 'Half plate' }[is]; if (!n) throw new Error(`${id}: a plate of ${is}`); out.push({ id, n, role: p.role, poly: wall(a, b), y0, y1, low: p.low }); }
  for (const [id, q] of posts) for (let k = 0; k < 6; k++) out.push({ id: `post ${id}.${k}`, n: 'Post', role: 'post', poly: q.poly, c: q.c, way: q.way, ends: q.ends, y0: q.s * 3360 + k * SHORT, y1: q.s * 3360 + (k + 1) * SHORT });
  return { list: out, form: f }; }
export const flat = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2e6;
// kg. The post: birch plywood, its layers standing, 680 kg/m3, the slots not taken off
export const kg = p => (p.n === 'Post' ? flat(p.poly) * (p.y1 - p.y0) / 1e3 * 680 : (p.n === 'Lid' ? 1.2 * 0.56 : p.n === 'Plate' ? 0.6272 : 0.3136) / 0.6272 * KG);
