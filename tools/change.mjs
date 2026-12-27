// What happens to a cuttlebone when pieces go or come. Shows, writes nothing. Two at a time
// node tools/change.mjs gone room     each plate of a building taken out alone, three storms and snows without safety. Most of a minute for ten plates
// node tools/change.mjs add           a second room beside the first, step by step
// node tools/change.mjs open          the wall between two rooms goes, strip by strip. Both: a calm day, people on floors and at work on the roof, with safety, leaning two ways
// Limits, set before the first run: it comes to rest, share at most 1; one plate gone: moves at most 40 mm
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { Look, WEATHER } from '../engine/look.js'; import { wasm as fast, HANDS } from './mark.mjs'; import { build, forms } from '../sets/cuttlebone/form.js';
const [what = 'open', which = 'room'] = process.argv.slice(2), A = [0, 0, 0, 4.2, 4.2], B = [0, 4.2, 0, 8.4, 4.2], door = ['A', 2.1, 0, 1.3], mid = v => [0, 1, 2].map(k => v.at.reduce((s, p) => s + p[k], 0) / v.at.length), place = v => mid(v).map(x => Math.round(x / 20)).join();
// people work on the roof, 0.75 kN/m2; on floors 2
function calm(L, [x, z]) { const f = new Float64Array(6 * L.X.length); for (const [i, m] of Object.entries(L.kg)) for (const n of L.of[i]) f[6 * n + 1] -= 1.35 * m * 9.81 / L.of[i].length; for (const { n, a, nr, floor, bare } of L.areas) if (!bare) for (const p of n) f[6 * p + 1] -= (1.5 * (floor ? 2 : nr[1] > 0.5 ? 0.75 : 0) + 1.35 * WEATHER.OWN * 0.3) * a * 1e3 / n.length; for (let k = 0; k < f.length; k += 6) { const y = f[k + 1]; f[k] -= y / 200 * x; f[k + 2] -= y / 200 * z; } return f; }
function steps() {
  if (what === 'gone') return Object.keys(forms[which]().plates).map(g => [g, [g]]);
  const both = build('', { A, B }, { open: [door] }), P = Object.entries(both.plates);
  if (what === 'open') { const left = new Set(Object.values(build('', { A, B }, { open: [door, ['A', 'B']] }).plates).map(place)), go = P.filter(([, v]) => !left.has(place(v))).sort((a, b) => mid(a[1])[2] - mid(b[1])[2]).map(([i]) => i); return [...go, 0].map((_, n) => [`${n} strips out`, go.slice(0, n)]); }
  const old = new Set(Object.values(build('', { A }, { open: [door] }).plates).map(place)), out = [], put = (t, has) => out.push([t, P.filter(([i, v]) => !old.has(place(v)) && !has(i, mid(v)[0] / 1e3)).map(([i]) => i)]);
  put('the old room', () => false); for (const x of [5.6, 7, 9]) put(`walls up to ${x} m`, (i, m) => i[0] === 'w' && m < x); for (const x of [5.2, 6.2, 7.2, 8, 9]) put(`and floor up to ${x} m`, (i, m) => i[0] === 'w' || m < x); return out;
}
function run([, gone]) {
  const L = new Look(what === 'gone' ? forms[which]() : build('', { A, B }, { open: [door] }), { wasm: fast(), gone }), all = what === 'gone' ? ['presses 0', 'lifts 45', 'snow 0'].map(l => L.run(l, { factor: 1 / 1.5 })) : [[1, 0], [0, 1]].map(to => { const f = calm(L, to); L.loads = () => f; return L.run('calm 0'); }), top = all.reduce((a, b) => (b.share > a.share ? b : a));
  return { rest: all.every(r => r.rest), share: top.share, mm: Math.max(...all.map(r => r.moves)), at: Object.entries(top.top).sort((a, b) => b[1].share - a[1].share)[0] };
}
if (!isMainThread) { const l = steps(); for (let k = workerData; k < l.length; k += HANDS.length) parentPort.postMessage([k, run(l[k])]); }
else { const l = steps(), out = []; await Promise.all(HANDS.map(k => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: k, argv: process.argv.slice(2) }).on('error', no).on('exit', ok).on('message', ([j, r]) => out[j] = r))));
  const rows = l.map(([t], k) => ({ t, ...out[k] })), show = r => console.log(`${r.rest ? '' : 'NO REST '}${r.share.toFixed(2)}  ${r.mm.toFixed(0)} mm  ${r.t}  (${r.at[0]}: ${r.at[1].a}, ${r.at[1].b ?? ''})`), most = what === 'gone' ? 40 : Infinity;
  if (what === 'gone') rows.sort((a, b) => b.share - a.share); rows.slice(0, what === 'gone' ? 8 : 99).forEach(show); console.log(`${rows.length} tried, at rest ${rows.filter(r => r.rest).length}, share over 1: ${rows.filter(r => r.share > 1).length}, moves over ${most} mm: ${rows.filter(r => r.mm > most).length}, most ${Math.max(...rows.map(r => r.mm)).toFixed(1)} mm`); }
