// What happens to a building when pieces go or come. Shows, writes nothing. Two at a time
// node tools/change.mjs gone coral#room     each piece of a building taken out alone, three storms and snows without safety. Ten minutes or more
// add and open are for the cuttlebone
// node tools/change.mjs add           a second room beside the first, step by step
// node tools/change.mjs open          the wall between two rooms goes, strip by strip. Both: a calm day, people on floors and at work on the roof, with safety, leaning two ways
// node tools/change.mjs edge cuttlebone#up     what a single edge of a plate carries, all neighbors in its line added up, against the parts drawn there. All storms and snows
// Limits, set before the first run: it comes to rest, share at most 1; one plate gone: moves at most 40 mm
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { Look, LOADS, WEATHER } from '../engine/look.js'; import { cross, dot, len, sub, unit } from '../engine/wood.js'; import { wasm as fast, HANDS } from './mark.mjs'; import { build } from '../sets/cuttlebone/form.js';
const { forms, PARTS } = await import(`../sets/${(process.argv[3] ?? 'cuttlebone').split('#')[0]}/form.js`);
const [what = 'open', which = 'cuttlebone#room'] = process.argv.slice(2), [set, one] = which.split('#'), A = [0, 0, 0, 4.2, 4.2], B = [0, 4.2, 0, 8.4, 4.2], door = ['A', 1.17, 0.32, 1.3], mid = v => [0, 1, 2].map(k => v.at.reduce((s, p) => s + p[k], 0) / v.at.length), place = v => mid(v).map(x => Math.round(x / 20)).join();
// people work on the roof, 0.75 kN/m2; on floors 2
function calm(L, [x, z]) { const f = new Float64Array(6 * L.X.length); for (const [i, m] of Object.entries(L.kg)) for (const n of L.of[i]) f[6 * n + 1] -= 1.35 * m * 9.81 / L.of[i].length; for (const { n, a, nr, floor, bare } of L.areas) if (!bare) for (const p of n) f[6 * p + 1] -= (1.5 * (floor ? 2 : nr[1] > 0.5 ? 0.75 : 0) + 1.35 * WEATHER.OWN * 0.3) * a * 1e3 / n.length; for (let k = 0; k < f.length; k += 6) { const y = f[k + 1]; f[k] -= y / 200 * x; f[k + 2] -= y / 200 * z; } return f; }
// the worst edge of each kind in one kind of weather
let whole; function edges(load) {
  const L = (whole ??= new Look(forms[one](), { wasm: fast() })), r = L.run(load), F = new Float64Array(L.rows.length), sums = new Map(), worst = {}; L.sys.law(r.U, F);
  L.rows.forEach((w, q) => { if (!F[q] || w.key[0] !== 'seam') return; for (const i of w.key.slice(1, 3)) { const v = L.P[i], own = new Set(v.rim), e = w.ends.filter(([a]) => own.has(a)), W = e.reduce((s, x) => s + Math.abs(x[1]), 0), p = [0, 1, 2].map(k => e.reduce((s, [a, b, arm]) => s + Math.abs(b) * (L.X[a][k] + arm[k]), 0) / W), far = v.edges.map(([a, b]) => len(cross(sub(p, a), unit(sub(b, a))))), id = i + '/' + far.indexOf(Math.min(...far)), g = sums.get(id) ?? sums.set(id, [0, 0, 0]).get(id); for (let k = 0; k < 3; k++) g[k] += w.way[k] * F[q] * e.reduce((s, x) => s + x[1], 0) / 1e3; } });
  for (const [id, g] of sums) { const [i, e] = id.split('/'), v = L.P[i], [a, b] = v.edges[+e], u = unit(sub(b, a)), c = cross(u, [0, 1, 0]), upright = Math.abs(u[1]) > 0.9, thin = ['web', 'edge'].includes(v.kind); if (thin && !upright) continue;
    const kind = upright ? (thin ? 'short seam' : 'tall seam') : ['wall', 'brace'].includes(v.kind) ? 'wall' : 'tile', pressed = kind === 'wall' ? g[1] < 0 === (+e === 0) : g[1] < 0 === (v.kind !== 'ceiling'), kN = upright ? [Math.hypot(g[0], g[2]), Math.abs(g[1]), 0] : [Math.abs(dot(g, c)), Math.abs(dot(g, u)), pressed ? 0 : Math.abs(g[1])], share = Math.hypot(...kN.map((f, k) => f / PARTS[kind].kN[k] / PARTS[kind].n)); if (share > (worst[kind]?.share ?? 0)) worst[kind] = { share, i, load, kN }; }
  return worst;
}
function steps() {
  if (what === 'edge') return LOADS.map(l => [l]);
  if (what === 'gone') { const P = Object.keys(forms[one]().plates), of = new Map(); for (const i of P) { const g = i.replace(/\.[xyz][01]$/, ''); of.set(g, [...(of.get(g) ?? []), i]); } return [...of]; }
  const both = build('', { A, B }, { open: [door] }), P = Object.entries(both.plates);
  if (what === 'open') { const left = new Set(Object.values(build('', { A, B }, { open: [door, ['A', 'B']] }).plates).map(place)), go = P.filter(([, v]) => !left.has(place(v))).sort((a, b) => mid(a[1])[2] - mid(b[1])[2]).map(([i]) => i); return [...go, 0].map((_, n) => [`${n} strips out`, go.slice(0, n)]); }
  const old = new Set(Object.values(build('', { A }, { open: [door] }).plates).map(place)), out = [], put = (t, has) => out.push([t, P.filter(([i, v]) => !old.has(place(v)) && !has(i, mid(v)[0] / 1e3)).map(([i]) => i)]);
  put('the old room', () => false); for (const x of [5.6, 7, 9]) put(`walls up to ${x} m`, (i, m) => i[0] === 'w' && m < x); for (const x of [5.2, 6.2, 7.2, 8, 9]) put(`and floor up to ${x} m`, (i, m) => i[0] === 'w' || m < x); return out;
}
function run([, gone]) {
  const L = new Look(what === 'gone' ? forms[one]() : build('', { A, B }, { open: [door] }), { wasm: fast(), gone, fine: what === 'gone' ? forms[one]().fine ?? 200 : 200 }), all = what === 'gone' ? ['presses 0', 'lifts 45', 'snow 0'].map(l => L.run(l, { factor: 1 / 1.5 })) : [[1, 0], [0, 1]].map(to => { const f = calm(L, to); L.loads = () => f; return L.run('calm 0'); }), top = all.reduce((a, b) => (b.share > a.share ? b : a));
  return { rest: all.every(r => r.rest), share: top.share, mm: Math.max(...all.map(r => r.moves)), at: Object.entries(top.top).sort((a, b) => b[1].share - a[1].share)[0] };
}
if (!isMainThread) { const l = steps(); for (let k = workerData; k < l.length; k += HANDS.length) parentPort.postMessage([k, what === 'edge' ? edges(l[k][0]) : run(l[k])]); }
else { const l = steps(), out = []; await Promise.all(HANDS.map(k => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: k, argv: process.argv.slice(2) }).on('error', no).on('exit', ok).on('message', ([j, r]) => out[j] = r))));
  if (what === 'edge') { for (const kind in PARTS) { const w = out.map(o => o[kind]).filter(Boolean).reduce((a, b) => (b.share > a.share ? b : a)); console.log(`${w.share.toFixed(2)}  one edge, ${kind}: ${PARTS[kind].n} parts  (${w.i}, ${w.load}: ${w.kN.map(v => v.toFixed(1)).join(', ')} kN across, along, off)`); } process.exit(); }
  const rows = l.map(([t], k) => ({ t, ...out[k] })), show = r => console.log(`${r.rest ? '' : 'NO REST '}${r.share.toFixed(2)}  ${r.mm.toFixed(0)} mm  ${r.t}  (${r.at[0]}: ${r.at[1].a}, ${r.at[1].b ?? ''})`), most = what === 'gone' ? 40 : Infinity;
  if (what === 'gone') rows.sort((a, b) => b.share - a.share); rows.slice(0, what === 'gone' ? 8 : 99).forEach(show); console.log(`${rows.length} tried, at rest ${rows.filter(r => r.rest).length}, share over 1: ${rows.filter(r => r.share > 1).length}, moves over ${most} mm: ${rows.filter(r => r.mm > most).length}, most ${Math.max(...rows.map(r => r.mm)).toFixed(1)} mm`); }
