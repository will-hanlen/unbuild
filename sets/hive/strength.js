// The hive's rooms for the detailed test: six walls of 2.4 m, a roof of squares and triangles, everything else worked out from that. Same as models/jigsaw/room.py and jigsaw_spine.py (whole=1) of the old project. mm, kN, y up
import { dot, sub, plus, mul, cross, len, unit, mean } from '../../engine/wood.js';
import { WEATHER, cp } from '../../engine/look.js';
import { Detail } from '../../engine/detail.js';
const A = 2400, Y = [0, 1, 0], { PI, abs, atan2, cos, sin, tan, sqrt, hypot, max, min } = Math, rad = d => d * PI / 180, g9 = 9.81e-3;
// How strong and stiff each joint is. [kN a mm, kN] for a meter of seam or for one joint. Worked out by hand from the drawing, or guessed: memory/questions.md
export const HOLDS = {
  seam: { play: 1, along: [15, 9], push: [15, 33], pull: [15, 13.5], across: [10, 2.43], off: 0.3 }, // off: play across the plate, where the hidden cards hold
  squeezed: { along: 0.3, shut: 2 },                    // seams that the lever pulls tight: play left along them; pushed they close after 2 mm
  lever: { force: 4.7, give: 1.4, slip: 0.5, free: 3, along: [5, 4], pull: [3.5, 6] }, // kN for a square face, half for a triangle; its seam gives 1.4 mm first
  key: { play: 0.3, along: [8, 8.1], push: [15, 20.4], pull: [8, 10.2], across: [4, 4.4] },
  peg: { play: 0.3, side: [5, 3], out: [5, 2], push: [20, 20] },
  foot: [100, 40], root: { play: 0.3, high: 900, hold: [5, 10] }, belt: [7, 15],
  kg: { strip: 9.6, triangle: 11.2, bar: 9.8, sill: 5.3 }, gust: 1.11,
};
function faces() { // of one room
  const ring = (n, h, t = 0) => { const R = A / 2 / sin(PI / n); return Array.from({ length: n }, (_, i) => [R * cos(2 * PI * i / n + t), h, R * sin(2 * PI * i / n + t)]); }, lo = ring(6, 0), hi = ring(6, A), r = A / 2 / sin(PI / 3), up = ring(3, A + sqrt(A * A - (A * cos(PI / 6) - r * cos(PI / 3)) ** 2), PI / 6), F = lo.map((p, i) => [p, lo[(i + 1) % 6], hi[(i + 1) % 6], hi[i]]), near = p => up.reduce((a, b) => (len(sub(b, p)) < len(sub(a, p)) ? b : a));
  hi.forEach((p, i) => { const q = hi[(i + 1) % 6], both = up.find(u => abs(len(sub(u, p)) - A) < 1e-3 && abs(len(sub(u, q)) - A) < 1e-3); F.push(both ? [p, q, both] : [p, q, near(q), near(p)]); }); F.push(up); return F;
}
// rooms: the way to each room, through which walls of the first: [[], [0], [1]] are three around a point. open: walls without plates; room r has faces 20 r + 0..12. load: 'presses', 'lifts', 'snow' (deep, as in a valley between roofs). wind: degrees it blows from. inside: pressure inside. gone: bars left out. safe: with safety on the loads. cards: kN a meter of the hidden cards beside a bar. fine: 2 for a net twice as fine
export function room({ rooms = [[]], open = [], load = 'presses', wind = 30, inside = 0.2, gone = [], safe = true, force = HOLDS.lever.force, give = HOLDS.lever.give, cards, fine = 1 } = {}) {
  const { Q, OWN, SNOW } = WEATHER, H = 47, corners = [], same = v => { let c = corners.find(w => len(sub(w, v)) < 1); if (!c) corners.push(c = v); return c; }, one = faces().map(f => f.map(same)), F = one.map((f, j) => ({ j, f, mid: [0, A / 2, 0] })), many = rooms.length > 1, twins = [], outside = new Set(); open = [...open];
  rooms.forEach((way, b) => { if (!b) return; const far = way.reduce((s, a) => { const m = mean(one[a]), h = [m[0], 0, m[2]]; return plus(s, h, 2 + 110 / len(h)); }, [0, 0, 0]);
    one.forEach((f, k) => { const g = f.map(v => same(plus(v, far))), j = 20 * b + k, t = k < 6 && F.find(e => (e.j / 20 | 0) !== b && e.f.length === g.length && len(sub(mean(e.f), mean(g))) < 111); if (t) { twins.push([t.j, j]); outside.add(t.j).add(j); open.push(j); } F.push({ j, f: g, mid: plus(far, [0, A / 2, 0]) }); }); });
  const bars = new Map(), plates = [], wall = j => j % 20 < 6, id = v => corners.indexOf(v);
  for (const e of F) {
    let { f, mid } = e; const m = f.length, c = mean(f); let n = unit(cross(sub(f[1], f[0]), sub(f[2], f[0]))); if (dot(n, sub(c, mid)) < 0) { f = [...f].reverse(); n = mul(n, -1); } e.n = n; const d = m === 4 ? 200 : 500 / sqrt(3), inn = f.map(p => plus(c, sub(p, c), 1 - 2 * d * tan(PI / m) / A));
    f.forEach((p, a) => { const q = f[(a + 1) % m], k = [id(p), id(q)].sort((a, b) => a - b).join(); if (!bars.has(k)) bars.set(k, []); bars.get(k).push({ j: e.j, e, q: [p, q, inn[(a + 1) % m], inn[a]], n }); }); if (wall(e.j) && open.includes(e.j)) continue;
    const name = `${wall(e.j) ? 'wall' : 'roof'} ${e.j}`; if (m === 3) { plates.push({ name, e, q: inn, n, rank: 0, tri: true }); continue; }
    const low = min(...f.map(v => v[1])), s = f.findIndex((p, a) => abs(f[(a + 1) % 4][1] - p[1]) < 1 && p[1] <= low + 1), [p, q, r, t] = [0, 1, 2, 3].map(b => inn[(s + b) % 4]), L = (x, y, k) => plus(x, sub(y, x), k); // strips run from the lower edge to the upper
    for (let b = 0; b < 5; b++) plates.push({ name: `${name}.${b}`, e, q: [L(p, q, b / 5), L(p, q, (b + 1) / 5), L(t, r, (b + 1) / 5), L(t, r, b / 5)], n, rank: b % 2, last: b === 4 });
  }
  const B = [...bars.values()].map((fl, k) => { const [p, q] = fl[0].q; return { name: `bar ${k}`, fl, p, q, sill: fl.length === 1 && max(p[1], q[1]) < 1, post: abs(p[1] - q[1]) > 1 && min(p[1], q[1]) < 1, low: p[1] < q[1] ? p : q, high: p[1] < q[1] ? q : p }; });
  // weather on a flat part of a face
  const press = (q, { j, n, mid }, isBar) => {
    const more = isBar && open.includes(j) && !outside.has(j) ? A * A / (A * A - (A - 400) ** 2) : 1, out = !outside.has(j), k = safe ? 1 : 0.667; let F = [0, 0, 0]; // an open outer wall has a light wall or glass in it, whose wind goes to its four bars
    for (const t of q.length === 4 ? [q.slice(0, 3), [q[0], q[2], q[3]]] : [q]) { const a = len(cross(sub(t[1], t[0]), sub(t[2], t[0]))) / 2e6 / 3, m = mean(t); for (const v of t) {
      const g = plus(mul(m, 0.5), v, 0.5), flat = hypot(n[0], n[2]) <= 0.01, az = flat ? atan2(-(g[2] - mid[2]), g[0] - mid[0]) : atan2(-n[2], n[0]), to = cos(az - rad(wind)), W = 1.5 * HOLDS.gust * Q * a, down = v => F = plus(F, Y, -v), along = v => F = plus(F, n, v);
      if (load === 'snow') down(1.35 * OWN * a + (wall(j) ? 0 : 3 * SNOW * a * n[1]));
      else if (wall(j)) { const c = out ? cp(az - rad(wind)) : 0.5; if (load === 'lifts') { down(0.9 * OWN * a); along(-(c - inside * out) * more * W); } else { down(1.35 * OWN * a); along(-(c + 0.3 * out) * more * W); } }
      else if (load === 'lifts') { down(0.9 * OWN * a); along(((to > 0.7 ? 1.1 : 0.8) + inside) * W); }
      else { down(1.35 * OWN * a + 0.75 * SNOW * a * n[1]); along(-((to > 0 ? 0.5 : -0.4) + 0.3) * W); }
    } } return mul(F, k);
  };
  const sheets = [], push = [], still = [], put = (s, F, kg) => { sheets.push(s); push.push(plus(F, Y, -kg * g9)); still.push([0, 0, 0]); }, here = B.filter(b => !gone.includes(b.name)), { seam: S, squeezed: Z, lever: V, key: K, peg: P, kg } = HOLDS, times = ([k, s], m) => [k * m, s * m];
  for (const { name, e, q, n, tri } of plates) put({ piece: name, face: e.j, at: q, n, skin: 3, half: H, ...(tri ? { bend: [0.63, 0.63], along: sub(q[1], q[0]), grid: [16 * fine] } : { bend: [0.9, 0.27], along: sub(q[3], q[0]), grid: [4 * fine, 20 * fine] }) }, press(q, e), tri ? kg.triangle : kg.strip);
  for (const b of here) b.fl.forEach(({ j, e, q, n }, h) => put({ piece: b.name, face: j, at: q, n, skin: 7.5, half: 22, bend: [0.9, 0.27], along: sub(q[1], q[0]), grid: [20 * fine, 2 * fine], joined: h > 0 }, press(q, e, true), kg[b.sill ? 'sill' : 'bar'] * max(1, b.fl.length / 2) / b.fl.length));
  // seams: wherever two straight edges in one plane lie on each other
  const locks = [], belts = [], nth = {}, edges = [...plates.flatMap(({ name, q, n, e, rank, tri, last }) => q.map((p, a) => ({ i: name, p, r: q[(a + 1) % q.length], n, j: e.j, c: mean(q), rank, tri, last }))), ...B.flatMap(b => b.fl.map(({ j, q, n }) => ({ i: b.name, p: q[2], r: q[3], n, j, c: mean(q), rank: 2 })))], sheet = (i, j) => sheets.findIndex(s => s.piece === i && s.face === j);
  edges.forEach((a, k) => { const u = unit(sub(a.r, a.p)), L = len(sub(a.r, a.p)); for (const b of edges.slice(k + 1)) {
    if (a.i === b.i || abs(dot(a.n, b.n)) < 0.999 || len(cross(sub(b.p, a.p), u)) > 0.5 || abs(dot(unit(sub(b.r, b.p)), u)) < 1 - 1e-6) continue; const [s, t] = [dot(sub(b.p, a.p), u), dot(sub(b.r, a.p), u)], lo = max(0, min(s, t)), hi = min(L, max(s, t)); if (hi - lo <= 10) continue;
    const [i, j] = a.rank < b.rank ? [a, b] : [b, a], g = plus(a.p, u, (lo + hi) / 2), l = hi - lo, m = l / 1e3; let w = cross(a.n, u); if (dot(w, sub(g, i.c)) < 0) w = mul(w, -1); nth[i.i] = (nth[i.i] ?? 0) + 1; if ([i, j].some(e => gone.includes(e.i))) continue;
    // in every face the lever pulls at one long seam: that of the last strip against its bar, or the third side of a triangle
    const short = l < 1000, lever = !short && !(i.tri ? nth[i.i] < 3 : !(i.last && j.rank === 2)), h = max(1, Math.round(l / 100)), al = lever ? [V.slip, ...times(V.along, m)] : [short ? S.play : Z.along, ...times(S.along, m)], ac = [S.off, S.across[0] * m, (cards && j.rank === 2 ? cards : S.across[1]) * m];
    locks.push({ kind: 'seam', name: locks.length, a: i.i, b: j.i, at: g, axes: [mul(cross(a.n, w), -1), w, a.n], how: 'seam', points: Array.from({ length: h }, (_, e) => [-H, H].map(z => [l * ((e + 0.5) / h - 0.5), 0, z])).flat(), lim: { '+x': al, '-x': al, '+y': [lever ? V.free : short ? S.play : Z.shut, ...times(S.push, m)], '-y': lever ? [give, ...times(V.pull, m)] : [short ? S.play : 0, ...times(S.pull, m)], '+z': ac, '-z': ac } });
    if (lever) { const f = mul(w, force * (l < 1900 ? 0.5 : 1)); for (const [e, k] of [[i, 1], [j, -1]]) { const at = sheet(e.i, a.j); push[at] = plus(push[at], f, k); still[at] = plus(still[at], f, k); } }
  } });
  for (const b of here) {
    const [n0] = b.fl.map(f => f.n);
    if (b.sill) { const u = mul(unit(sub(b.q, b.p)), -1), c = [0, 100, 200]; locks.push({ kind: 'sill', name: b.name, a: b.name, b: null, at: mean([b.p, b.q]), axes: [u, Y, cross(u, Y)], points: [-900, -300, 300, 900].flatMap(x => [[x, -H, 0], [x, H, 0]]), lim: { '+x': c, '-x': c, '+z': c, '-z': c, '-y': [0, 200, 400], '+y': [S.play, 50, 400] } }); }
    else if (b.post) { const R = HOLDS.root, r = [R.play, ...R.hold], axes = [Y, n0, cross(Y, n0)]; locks.push({ kind: 'foot', name: b.name, a: b.name, b: null, at: b.low, axes, points: [[0, 0, 0]], lim: { '-x': [0, ...HOLDS.foot] } }, { kind: 'root', name: b.name, a: b.name, b: null, at: plus(b.low, Y, R.high), axes, points: [[0, 0, 0]], lim: { '+y': r, '-y': r, '+z': r, '-z': r } }); }
  }
  for (const [s, t] of twins) for (const b of here) for (const f of b.fl) { if (f.j !== s) continue; const g = mean(f.q); let best; for (const c of here) for (const h of c.fl) if (h.j === t) { const m = mean(h.q); if (!best || len(sub(m, g)) < len(sub(best.m, g))) best = { c, m }; } const out = unit(sub(best.m, g)), u = mul(unit(sub(f.q[1], f.q[0])), -1), side = [P.play, ...times(P.side, 5)]; locks.push({ kind: 'peg', name: b.name, a: b.name, b: best.c.name, at: mean([g, best.m]), axes: [u, out, cross(u, out)], how: 'back', half: 55, points: [0, 1, 2, 3, 4].map(e => [(e + 0.5) * 400 - 1000, 0, 0]), lim: { '+x': side, '-x': side, '+z': side, '-z': side, '+y': [0.3, ...times(P.push, 5)], '-y': [P.play, ...times(P.out, 5)] } }); }
  const ends = new Map(); for (const b of B) for (const { j, q, n } of b.fl) for (const [o, i] of [[q[0], q[3]], [q[1], q[2]]]) { const k = j + ',' + id(o); if (!ends.has(k)) ends.set(k, []); ends.get(k).push({ b: b.name, o, i, n, c: mean(q) }); }
  for (const [x, y] of ends.values()) { if (gone.includes(x.b) || gone.includes(y.b)) continue; const u = unit(sub(x.i, x.o)), g = mean([x.i, x.o]); let w = cross(x.n, u); if (dot(w, sub(g, x.c)) < 0) w = mul(w, -1); const al = [2 * K.play, ...K.along], ac = [S.off, ...K.across]; locks.push({ kind: 'key', name: locks.length, a: x.b, b: y.b, at: g, axes: [mul(cross(x.n, w), -1), w, x.n], how: 'seam', points: [-60, 60].flatMap(x => [[x, 0, -H], [x, 0, H]]), lim: { '+x': al, '-x': al, '+y': [K.play, ...K.push], '-y': [2 * K.play, ...K.pull], '+z': ac, '-z': ac } }); }
  const posts = here.filter(b => b.post); for (const a of posts) for (const b of posts) if (B.indexOf(a) < B.indexOf(b) && abs(len(sub(a.high, b.high)) - A) < 1) belts.push({ a: a.name, p: a.high, b: b.name, q: b.high, k: HOLDS.belt[0], most: HOLDS.belt[1] });
  return { sheets, locks, belts, push, still, lean: load === 'snow' ? [1, 0] : [-cos(rad(wind)), sin(rad(wind))] };
}
// First only the levers pull, then the weather comes too. moves: from the pulled room, all: from the drawing, both in mm
export function test(options, wasm) { const m = room(options), D = new Detail(m, wasm), a = D.run(m.still, m.lean), b = D.run(m.push, m.lean), big = o => Object.entries(o).reduce((p, q) => (q[1] > p[1] ? q : p)), [where, moves] = big(D.moved(b.U, a.U)), [, all] = big(D.moved(b.U)); return { rest: a.rest && b.rest, share: b.share, top: b.top, moves, all, where, model: D, U: b.U }; }
