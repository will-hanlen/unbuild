// Tools for drawing how two pieces lock, piece by piece. Millimeters, y up. Closed when the slider is at its start
import { shaped, sketch, turned, NAMES, LOCK, WOOD } from './sketch.js';
export const box = (...v) => v, prism = (axis, from, to, ...p) => ({ axis, from, to, p }), many = (l, f) => l.flatMap(f);
// steps: [from, to, [x, y, z], turn in degrees around [x, z]]. One after the other, or together
const ease = (e, a, b) => { const x = Math.min(1, Math.max(0, (e - a) / (b - a))); return x * x * (3 - 2 * x); };
const way = steps => e => { const f = { d: [0, 0, 0], r: 0, o: [0, 0] }; for (const [a, b, d, deg, o] of steps) { const k = ease(e, a, b); d.forEach((v, i) => (f.d[i] += (v * k) / 1000)); if (deg) { f.r += (deg * k * Math.PI) / 180; f.o = o.map(v => v / 1000); } } return f; };
// o: short: only a piece of its length is drawn. extra: solids after this many are a guess and not in the size. n: this is a part of one piece (half a pair)
export const part = (name, solids, steps = [], o = {}) => ({ name, solids, steps, ...o });
export const S = { short: true };
// a pair of wedges past each other, `long` along the axis they are driven, together `t` thick and `w` wide. put: (along, thick) -> outline. out: how far they go
export const pairOf = (axis, along, thick, [w0, w1], out, when, name = 'Wedge pair') => {
  const [a0, a1] = along, [t0, t1] = thick, m = (t0 + t1) / 2, s = (t1 - t0) / 4, d = k => (axis === 'z' ? [k, 0, 0] : [0, 0, k]);
  const put = axis === 'y' ? l => l.map(([a, t]) => [t, a]) : l => l; // axis y: outline is (x, z), driven along z
  return [part(name, [prism(axis, w0, w1, ...put([[a0, t0], [a1, t0], [a1, m - s], [a0, m + s]]))], [[...when, d(-out)]], { n: 0.5 }), part(name, [prism(axis, w0, w1, ...put([[a0, m + s], [a1, m - s], [a1, t1], [a0, t1]]))], [[...when, d(out)]], { n: 0.5 })];
};
// the two ends of a band. Each ends in a loop, and the pair of wedges goes through both. The wedges hold the far end of each loop, so a thicker pair draws the ends together
export const bandLock = name => {
  const T = 4, H = 34, end = (s, z0) => { const X = (a, b) => (s < 0 ? [a, b] : [-b, -a]); return [box(...X(-300, -124), -T / 2, T / 2, z0, z0 + 50), box(...X(-124, -120), -H, H, z0, z0 + 50), box(...X(-120, 24), H - T, H, z0, z0 + 50), box(...X(-120, 24), -H, T - H, z0, z0 + 50), box(...X(20, 24), T - H, H - T, z0, z0 + 50)]; };
  return [part(name, end(-1, -55), [[0.6, 1, [-140, 0, 0]]], { n: 0.5 }), part(name, end(1, 5), [[0.6, 1, [140, 0, 0]]], { n: 0.5 }), ...pairOf('y', [-80, 80], [-20, 20], [-20, 20], 190, [0, 0.6])];
};
export const L = (id, name, of, text, parts, o = {}) => ({ id, name, of: [].concat(of), text, parts, times: 1, guess: [], look: [30, 22], ...o });
const color = (pieces, name) => NAMES[name] ?? pieces.find(p => (p.as ?? p.name) === name || p.name === name)?.color ?? (/Wedge|Peg|Pin|Key|Band/.test(name) ? LOCK : WOOD);
const size = p => { const l = []; for (const q of p.solids.slice(0, p.extra ? -p.extra : undefined)) l.push(...corners(q)); return [0, 1, 2].map(i => [Math.min(...l.map(c => c[i])), Math.max(...l.map(c => c[i]))]); };
const corners = q => (Array.isArray(q) ? [0, 1].flatMap(a => [2, 3].flatMap(b => [4, 5].map(c => [q[a], q[b], q[c]]))) : [q.from, q.to].flatMap(t => q.p.map(([a, b]) => turned(q.axis === 'z' ? [a, b, t] : q.axis === 'y' ? [a, t, b] : [t, b, a], q.turned))));
// the ground hides what lies below 0, so every drawing is lifted above it
const lift = (q, y) => (Array.isArray(q) ? q.map((v, i) => (i === 2 || i === 3 ? v + y : v)) : q.axis === 'y' ? { ...q, from: q.from + y, to: q.to + y } : { ...q, p: q.p.map(([a, b]) => [a, b + y]) });
const lowest = parts => Math.min(...parts.flatMap(p => { const y = Math.min(...p.solids.flatMap(corners).map(c => c[1])), f = way(p.steps); return Array.from({ length: 21 }, (_, i) => y + f(i / 20).d[1] * 1000); }));
const view = pieces => l => Object.assign(sketch(l.id, l.name, l.text, () => { const all = l.parts(), up = 20 - lowest(all); for (const p of all) { const q = { ...p, solids: p.solids.map(v => lift(v, up)) }, s = size(q); shaped(p.name, color(pieces, p.name), q.solids, way(p.steps), { at: s.map(([a, b]) => (a + b) / 2000), size: s.map(([a, b]) => (b - a) / 1000) }); } }, { slide: 'Open it', look: l.look }), { labels: true, start: 0.45, own: l.own });
export const locks = (pieces, list) => list.map(view(pieces));
