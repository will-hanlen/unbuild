// Puts the pieces of this set together. Every hole lies 8 cm from the next, so a drawing can only be made from joints that can be made. Millimeters, y up
// Lines stand 800 apart along x: line i holds an upright or a leg. Bay b lies between line b and b + 1. z goes from the wall into the room
import { T } from '../../draw/base.js';
import { join, slab, view as draw } from '../../draw/cut.js';
import pieces from './pieces.json' with { type: 'json' };
const V = (x, y, z) => new T.Vector3(x, y, z), BAY = 800, by = Object.fromEntries(pieces.map(p => [p.name, p])), PLANK = { 2320: 'Upright', 1600: 'Long arm', 800: 'Arm', 720: 'Table leg', 320: 'Short arm' };
const mm = r => r.map(p => p.map(v => v * 10)), shape = l => join(l.map(s => { const R = [s.p, ...(s.holes ?? [])].map(mm), a = (s.from ?? 0) * 10, b = s.to * 10; return s.in === 'z' ? slab(R, a, b) : s.in === 'x' ? slab(R.map(r => r.map(([z, y]) => [-z, y])), a, b).rotateY(Math.PI / 2) : slab(R.map(r => r.map(([x, z]) => [x, -z])), a, b).rotateX(-Math.PI / 2); }));
const limb = (r, l) => new T.CapsuleGeometry(r, l, 6, 20).toNonIndexed(), head = (y, x = 0) => new T.SphereGeometry(110, 20, 14).translate(x, y, 0).toNonIndexed();
const solid = (w, h, d) => new T.BoxGeometry(w, h, d).translate(w / 2, h / 2, d / 2).toNonIndexed(), HOUSE = { strip: ['Wall of the house', 0x4f7f97, () => solid(396, 2400, 80)], floor: ['Floor of the house', 0x2f6379, () => solid(796, 40, 796)], man: [null, 0xf2d9c0, () => join([limb(170, 1000).translate(0, 700, 0), head(1600)])], sits: [null, 0xf2d9c0, () => join([limb(150, 380).scale(1, 1, 0.75).translate(0, 330, 0), head(850), ...[-90, 90].flatMap(x => [limb(80, 340).rotateX(Math.PI / 2).translate(x, 85, 200), limb(65, 300).translate(x, -190, 400)])])], lies: [null, 0xf2d9c0, () => join([limb(150, 380).scale(1, 1, 0.75).rotateZ(Math.PI / 2).translate(-250, 130, 0), head(130, -790), ...[-90, 90].map(z => limb(80, 640).rotateZ(Math.PI / 2).translate(420, 90, z))])], drain: ['Water pipe', 0x5aa2ff, () => new T.CylinderGeometry(25, 25, 1, 12).rotateZ(Math.PI / 2).translate(0.5, 0, 0).toNonIndexed()] };
const cache = {}, geo = new Proxy(cache, { get: (c, n) => (c[n] ??= HOUSE[n] ? HOUSE[n][2]() : shape(by[n].draw)) });
// which way the length, the width and the thickness of a piece point
const turn = (x, y, z) => new T.Matrix4().makeBasis(V(...x), V(...y), V(...z)), FLAT = turn([1, 0, 0], [0, 1, 0], [0, 0, 1]), STANDS = turn([0, 1, 0], [0, 0, 1], [1, 0, 0]), REACHES = turn([0, 0, 1], [0, 1, 0], [-1, 0, 0]), FACES = turn([1, 0, 0], [0, 0, 1], [0, -1, 0]), BACKS = turn([1, 0, 0], [0, 0, -1], [0, 1, 0]), TURNED = turn([-1, 0, 0], [0, 1, 0], [0, 0, -1]);
// a set that shares these holes brings its own pieces: more planks { length: name }, and more shapes { id: [name, color, () => shape] }
export const more = (list, planks = {}, shapes = {}) => { for (const p of list) { const was = by[p.name]; if (was && JSON.stringify(was.draw) !== JSON.stringify(p.draw)) throw new Error(`two different pieces are called ${p.name}`); by[p.name] ??= p; } Object.assign(PLANK, planks); Object.assign(HOUSE, shapes); };
export const WALL = { back: (x, z) => FLAT.clone().setPosition(x, 0, z), left: (x, z) => turn([0, 0, -1], [0, 1, 0], [1, 0, 0]).setPosition(x, 0, z), right: (x, z) => turn([0, 0, 1], [0, 1, 0], [-1, 0, 0]).setPosition(x, 0, z), front: (x, z) => turn([-1, 0, 0], [0, 1, 0], [0, 0, -1]).setPosition(x, 0, z) };
// the holes that are filled, and which section filled them. rank: which section is later
const rank = g => (!g?.t ? -1 : g.n ?? (g.t.call ? 0 : g.t));
class Held extends Set { constructor(kit) { super(); this.kit = kit; this.of = new Map(); } add(k) { this.of?.set(k, this.kit.go); return super.add(k); } }
export class Kit {
  constructor() { this.list = []; this.go = undefined; this.wall(FLAT); }
  // a new row of lines, with its own place and direction. The pins of the row before are put in first
  wall(at) { this.close(); this.W = at; this.held = new Held(this); this.pins = new Map(); this.mid = new Map(); return this; }
  put(name, at, x, y, z) { const [n, color] = HOUSE[name] ?? [name, by[name].color]; this.list.push({ shape: name, name: n, color, base: this.W.clone().multiply(at.clone().setPosition(x, y, z)), move: this.go }); return this; }
  // for assembled(): what is put in from now on belongs to the section that begins at t. A pin belongs to the last section that needs it
  when(t, how = 'out', o = {}) { this.go = t === null ? undefined : { t, how, out: V(0, 0, 1).transformDirection(this.W), along: V(1, 0, 0).transformDirection(this.W), ...o }; return this; }
  // a way in steps, seen from the wall that is being built: x along it, y up, z out into the open. [from, to, [x, y, z]] on the slider, one after the other or together
  way(...steps) { const L = steps.map(([a, b, d]) => [a, b, V(...d).transformDirection(this.W).multiplyScalar(Math.hypot(...d))]); return e => L.reduce((v, [a, b, d]) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return v.addScaledVector(d, t * t * (3 - 2 * t)); }, V(0, 0, 0)); }
  // slot: -2 foot of the board on the left, -1 arm, 0 upright or leg, 1 arm, 2 foot on the right
  pin(i, y, z) { this.pins.set([i, y, z].join(), [i, y, z, this.go]); return this; }
  close() { if (!this.pins) return; for (const m of this.mid.values()) this.#stand(...m); const last = this.go; for (const [i, y, z, go] of this.pins.values()) this.#pin(i, y, z, go); this.go = last; this.pins = null; }
  // a short pin holds three pieces side by side, a long one five. The flat head lies on the side where nothing is. away: which way along the line each of them leaves, a pin toward its head, its key toward its tail
  #pin(i, y, z, go) {
    const has = [-2, -1, 0, 1, 2].filter(k => this.held.has([i, k, y, z].join())); for (const k of has) { const g = this.held.of.get([i, k, y, z].join()); if (g && !(rank(g) <= rank(go))) go = g; } // it goes in after the last piece that it holds
    const lo = Math.min(0, ...has), hi = Math.max(0, ...has), long = hi - lo > 2, to = !long && lo < -1 ? -1 : hi < 1 ? -1 : 1, [a, b] = long ? [-2, 2] : lo < -1 ? [-2, 0] : hi > 1 ? [0, 2] : [-1, 1].map(k => (has.length === 2 && !has.includes(-1) && k < 0 ? 0 : has.length === 2 && !has.includes(1) && k > 0 ? 0 : k)), x = i * BAY, end = k => [-62, -36, -12, 12, 38][k + 2], far = k => [-38, -12, 12, 36, 62][k + 2];
    const as = n => { this.list.at(-1).away = n; }; this.go = go; for (let k = a; k <= b; k++) if (!has.includes(k)) { this.put('Ring', FLAT, x + end(k), y - 25, z - 25); as(k > 0 ? 1 : k < 0 ? -1 : -to); } const least = b - a < 2 ? 1 : 0; if (least) { this.put('Ring', FLAT, x + (to > 0 ? far(b) : end(a) - 24), y - 25, z - 25); as(to); }
    const head = to > 0 ? end(a) - 8 : far(b) + 8, tail = to > 0 ? far(b) + 24 * least : end(a) - 24 * least; this.put(long ? 'Long pin' : 'Pin', to > 0 ? FLAT : TURNED, x + head, y - 20, z - to * 20); as(-to); this.put('Key', FLAT, x + tail + (to > 0 ? 3 : -11), y - 30, z - 6); as(to);
  }
  #stand(i, z, L, go) { const last = this.go; this.go = go; this.put(PLANK[L], STANDS, i * BAY - 12, 0, z); for (let y = 40; y < L; y += 80) for (const d of [40, 120]) this.held.add([i, 0, y, z + d].join()); this.go = last; }
  // a plank standing on line i in one of the three places side by side, from height y
  plank(i, slot, z, y, L) { this.put(PLANK[L], STANDS, i * BAY - 12 + 24 * slot, y, z); for (let h = 40; h < L; h += 80) for (const d of [40, 120]) this.held.add([i, slot, y + h, z + d].join()); return this; }
  // an upright or a leg on line i. Where two are asked for, the longer one stands
  leg(i, z, L) { const k = i + ',' + z; if (!(this.mid.get(k)?.[2] >= L)) this.mid.set(k, [i, z, L, this.go]); return this; }
  uprights(a, b) { for (let i = a; i <= b; i++) { this.leg(i, 0, 2320).put('Head', turn([0, 0, 1], [0, 1, 0], [-1, 0, 0]), i * BAY + 36, 2240, 0); for (const d of [40, 120]) { this.pin(i, 2280, d); this.held.add([i, 1, 2280, d].join()); } } return this; }
  arm(i, side, top, L, z = 0) { this.put(PLANK[L], REACHES, i * BAY + (side > 0 ? 36 : -12), top - 160, z); for (let d = 40; d < L; d += 80) for (const y of [40, 120]) this.held.add([i, side, top - y, z + d].join()); return this; }
  #feet(b, y, z) { this.held.add([b, 2, y, z].join()); this.held.add([b + 1, -2, y, z].join()); return this; }
  // a board lying in bay b. loose: it only lies between its neighbors
  board(b, top, z, loose) { this.put('Board', FLAT, b * BAY + 20, top - 80, z); for (const d of [40, 120]) this.#feet(b, top - 40, z + d); return loose ? this : this.pin(b, top - 40, z + 40).pin(b + 1, top - 40, z + 40); }
  // boards on edge. face: where the wood begins. to: 1 it looks into the room, -1 to the wall
  side(b, y, face, to = 1) { this.put('Board', to > 0 ? FACES : BACKS, b * BAY + 20, to > 0 ? y + 160 : y, face - to * 80); for (const d of [40, 120]) { this.#feet(b, y + d, face - to * 40).pin(b, y + d, face - to * 40).pin(b + 1, y + d, face - to * 40); } return this; }
  // two arms and the boards on them. at: where arms are pinned a second time below. basin: three boards give way to it
  shelf(b, top, L = 320, { z = 0, at = [40], boards = L / 160, basin } = {}) {
    this.arm(b, 1, top, L, z).arm(b + 1, -1, top, L, z); for (const d of at) this.pin(b, top - 120, d).pin(b + 1, top - 120, d); this.pin(b, top - 40, z + 120).pin(b + 1, top - 40, z + 120);
    for (let k = 0; k < boards; k++) if (!basin || k < 1 || k > 3) this.board(b, top, z + 160 * k, k > 0 && k < boards - 1); if (basin) { this.put('Basin', FLAT, b * BAY + 20, top - 140, z + 160); for (let d = 200; d < 640; d += 80) this.#feet(b, top - 40, z + d); for (const d of [200, 600]) this.pin(b, top - 40, z + d).pin(b + 1, top - 40, z + d); } return this;
  }
  // a shelf so deep that it needs legs in front
  deep(b, top, leg, o = {}) { const L = o.L ?? 800; for (const i of [b, b + 1]) for (const z of o.legs ?? [L - 160]) { this.leg(i, z, leg); this.pin(i, top - (leg < top ? 120 : 40), z + 120).pin(i, top - 120, z + 40); } return this.shelf(b, top, L, o); }
  // a table or a bench that stands free: n bays
  table(n, top, leg, L = 800) { for (let b = 0; b < n; b++) { this.deep(b, top, leg, { L, legs: [0, L - 160], at: [] }); this.side(b, leg > 400 ? 80 : 0, 160); if (L > 400) this.side(b, leg > 400 ? 80 : 0, L - 160, -1); } return this; }
  // pads lie across a bay, or lean against something by so much
  pad(b, top, z, { lean = 0, end = false, dx = 0 } = {}) { const c = Math.cos(lean), s = Math.sin(lean); return this.put('Pad', lean ? turn([1, 0, 0], [0, -s, -c], [0, c, -s]) : end ? turn([0, 0, -1], [0, 1, 0], [1, 0, 0]) : FLAT, b * BAY + 20 + dx, top, end ? z + 760 : z); }
  lamp(i, y, z, side = 1) { this.put('Lamp', FLAT, i * BAY + 12, y - 120, z); for (const d of [40, 120]) { this.held.add([i, 1, y, z + d].join()); this.pin(i, y, z + d); } return this; }
  people(...P) { for (const [x, z, y = 0, how = 'man', a = 0] of P) this.put(how, new T.Matrix4().makeRotationY((a * Math.PI) / 180), x, y, z); return this; }
  floor(x0, z0, nx, nz) { for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) this.put('floor', FLAT, x0 + 800 * i, -40, z0 + 800 * k); return this; }
  strips(n, skip = [], z = -110, x = 0) { for (let k = 0; k < n; k++) if (!skip.includes(k)) this.put('strip', FLAT, x + 400 * k + 2, 0, z); return this; }
  done() { this.close(); for (const q of this.list) q.base = new T.Matrix4().makeTranslation(0, 60, 0).multiply(q.base); return { geo: cache, list: this.list, all: this.list.map(q => geo[q.shape]) }; }
}
export const view = (id, name, text, make, o) => draw(id, name, text, e => make(new Kit(), e).done(), o);
// the same pieces twice, in two places: each goes to a piece of its own kind. What only one of the two needs (pins, rings) grows or shrinks away
// a building puts itself together. Every piece carries, in place of its way, when and how it comes: { t: in which 128th of the slider its section begins, or a function of the piece and its middle, how, out: into the open, along: the line }, see Kit.when
// how: 'out' it slides in from the open, 'down' it is let down, 'over' it slides in so much higher and is let down, 'whole' a group that comes finished. Planks first, then boards, then rings, pins, keys. steps: the last part of the way, for one that has to go around something
export function assembled(list) {
  const small = q => /^(Pin|Long pin|Key|Ring)$/.test(q.shape), at = new Map(list.map(q => [q, middle(q)])), row = (q, y) => { const c = at.get(q); return [Math.round(c.dot(q.move.along) / 200), Math.round(c.dot(q.move.out) / 40), Math.round((c.y - 60 + y) / 80 - 0.5)].join(); }, pins = new Set(list.filter(q => q.move?.t !== undefined && /in$/.test(q.shape)).map(q => rank(q.move) + row(q, 0)));
  for (const q of list) { const g = q.move; if (g?.t === undefined) continue; const { along } = g, how = g.how.call ? g.how(q, at.get(q)) : g.how, out = g.level ? V(g.out.x, 0, g.out.z).normalize() : g.out, t = g.t.call ? g.t(q, at.get(q)) : g.t, FAR = 9000 + 340 * t + (g.far ?? 0) + (small(q) && how !== 'whole' ? 1700 : 0), S = [], // the later it comes, the farther away it waits, so that nothing has to pass through what waits
       far = how === 'down' ? V(0, -6000 - 240 * t, 0) : out.clone().multiplyScalar(-FAR), go = (a, b, v) => S.push([a, b, v]);
    if (g.steps) for (const [a, b, [x, y, z]] of g.steps(q)) go(t + a, t + b, V(0, y, 0).addScaledVector(along, x).addScaledVector(out, z));
    else if (how === 'whole') go(g.long ? t : t - 2, t + (g.long ?? 2), far);
    else if (!small(q) && how === 'over') { const late = /board/i.test(q.shape) ? 1 : 0; go(t + late - 2, t + late + 2, V(0, 0, 0).addScaledVector(out, -FAR)); go(t + late + 2, t + late + 3, V(0, -g.high, 0)); }
    else if (!small(q)) { const late = /board|Pane|Pad|Basin|Lamp|Trough|Mat|green|beans/i.test(q.shape) ? 1 : 0; go(t + late - 2, t + late + 2, far); }
    else { let lag = 0; /* the later one waits farther away */ while (lag < 4 && pins.has(rank(g) + row(q, 80 * (lag + 1)))) lag++; const s = t + (how === 'over' || how === 'down' ? 5 : 3) + 3 * lag, pulled = 160, away = V(0, 0, 0).addScaledVector(along, -q.away), side = lag % 2 ? 230 : 200, z = g.pins?.(q, at.get(q), lag) ?? [[0, 0, -Infinity]];
      // every corner of a way must lie on a whole tick: the check takes the way between two ticks as straight
      const from = (a, b) => z.forEach(([x, y, d], i) => { if (d === -Infinity) d = -FAR - 500 * lag; const n = z.length; go(a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n, V(0, y, 0).addScaledVector(along, x).addScaledVector(out, d)); });
      if (q.shape === 'Ring') from(s - (z.length > 2 ? 3 : 4), s); else if (q.shape === 'Key') { from(s - (z.length > 2 ? 2 : 3), s + 1); go(s + 1, s + 2, away.clone().multiplyScalar(side)); go(s + 2, s + 3, V(0, 75, 0).transformDirection(q.base).multiplyScalar(62)); } else { from(s - (z.length > 2 ? 3 : 4), s); go(s, s + 1, away.clone().multiplyScalar(pulled)); } }
    q.move = e => { const c = e * TICKS, d = V(0, 0, 0); for (const [a, b, v] of S) { const x = Math.min(1, Math.max(0, (c - a) / (b - a))); d.addScaledVector(v, x * x * (3 - 2 * x) - 1); } return d; }; }
  return list;
}
// a building becomes another one, step by step. A, B: how it is at first and at the end. plan(q, c, to) -> steps for a piece q of A whose middle is c, or for a piece of B that waits somewhere at first (to: true).
// Steps are [from, to, [x, y, z], turn], in 128ths of the slider, so that the check (tools/through.mjs) sees every corner of a way. become(a) -> the piece of B that a turns into. Each step goes straight on from the one before
export const TICKS = 128;
const middle = q => { const g = geo[q.shape]; if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox.getCenter(V()).applyMatrix4(q.base); }, same = q => q.shape + q.base.elements.map(v => Math.round(v * 10)).join();
export function steps(q, list, turn) {
  const c = middle(q), from = V(), quiet = new T.Quaternion(), all = new T.Quaternion(); if (turn) all.setFromRotationMatrix(turn);
  return e => { const t = e * TICKS, d = V(); let r = 0; for (const [a, b, v, spin] of list) { const x = Math.min(1, Math.max(0, (t - a) / (b - a))), s = x * x * (3 - 2 * x); d.addScaledVector(from.set(...v), s); if (spin) r = s; }
    return turn ? new T.Matrix4().makeTranslation(c.x + d.x, c.y + d.y, c.z + d.z).multiply(new T.Matrix4().makeRotationFromQuaternion(quiet.identity().slerp(all, r))).multiply(new T.Matrix4().makeTranslation(-c.x, -c.y, -c.z)) : d; };
}
// loose(q, c): a piece that is in the same place before and after, but has to go out of the way in between
export const changing = (id, name, text, make, plan, { loose = () => false, ...o }) => { let r; return draw(id, name, text, () => r ??= (() => {
  const [A, B] = make().map(k => k.done().list), still = l => new Set(l.filter(q => !loose(q, middle(q))).map(same)), inA = still(A), inB = still(B), out = A.filter(q => inB.has(same(q))), a = A.filter(q => !inB.has(same(q))), b = B.filter(q => !inA.has(same(q)));
  plan({ a, b, middle, move: (q, list, to) => { const turn = to && new T.Matrix4().extractRotation(to.base).multiply(new T.Matrix4().extractRotation(q.base).invert()); out.push({ ...q, move: steps(q, list, turn && Math.abs(turn.elements[0] + turn.elements[5] + turn.elements[10] - 3) > 1e-6 ? turn : null) }); } });
  return { geo: cache, list: out }; })(), { ...o, built: [0, 1] }); };
