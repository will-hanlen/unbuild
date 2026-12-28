// One line of the hill, seen from the side, and the whole hill at a slant: node picture.mjs
import { writeFileSync } from 'node:fs'; import { build, hill } from './form.js';
const color = r => (/post/.test(r) ? '#a9744f' : /cheek|flange/.test(r) ? '#d9a441' : /lid|bottom/.test(r) ? '#cfd8c3' : '#7f9b76'), poly = (q, c) => `<polygon points="${q.map(p => p.map(v => v.toFixed(0)).join()).join(' ')}" fill="${c}" stroke="#333" stroke-width="12"/>`;
const f = build(hill(5, 5, 3)), P = Object.values(f.plates), z0 = 3 * 4480 + 280, side = P.filter(p => p.at.every(q => Math.abs(q[2] - z0) < 1)).map(p => poly(p.at.map(q => [q[0], -q[1]]), color(p.role)));
writeFileSync(new URL('side.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-600 -10500 23600 10900">${side.join('')}</svg>`);
const a = 0.6, e = 0.45, to = ([x, y, z]) => { const u = x * Math.cos(a) + z * Math.sin(a), w = -x * Math.sin(a) + z * Math.cos(a); return [u, -y * Math.cos(e) + w * Math.sin(e), w * Math.cos(e) + y * Math.sin(e)]; };
const all = P.map(p => { const q = p.at.map(to); return { q, d: q.reduce((s, v) => s + v[2], 0) / q.length, c: color(p.role) }; }).sort((m, n) => m.d - n.d), xs = all.flatMap(p => p.q.map(v => v[0])), ys = all.flatMap(p => p.q.map(v => v[1])), [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
writeFileSync(new URL('hill.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[l, t, r - l, b - t].map(v => v.toFixed(0)).join(' ')}">${all.map(p => poly(p.q.map(v => v.slice(0, 2)), p.c)).join('')}</svg>`);
