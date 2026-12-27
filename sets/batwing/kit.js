// A skin of cloth, put together from the same holes as the pine cone, the shelf fungus and the mangrove. Millimeters.
// On a wall x runs along it, y up, z outward from the wall. Wool from 0 to 180, ribs from 180 to 420, one every 1600, the cloth held at 300. On the roof the same lies on its back, on posts
import { T } from '../../draw/base.js';
import { join, slab, view as draw } from '../../draw/cut.js';
import { more, WALL } from '../fungus/kit.js';
import { ease, Skin } from '../pinecone/kit.js';
import pieces from './pieces.json' with { type: 'json' };
import { BAY, HOLD, lines, LONG, profile, ribbon, STEP, THICK, TOP, Z } from './shape.js';
export { BAY, ease, LONG, WALL };
export const V = (x, y, z) => new T.Vector3(x, y, z), I = new T.Matrix4(), OUT = 122; // the last rib of a wall stands so far beyond the corner of the house
const color = Object.fromEntries(pieces.map(p => [p.name, p.color])), basis = (a, b, c) => new T.Matrix4().makeBasis(V(...a), V(...b), V(...c)), BACK = new T.Matrix4().makeRotationY(Math.PI), AWAY = basis([0, 0, 1], [0, 1, 0], [-1, 0, 0]), LIES = basis([1, 0, 0], [0, 0, -1], [0, 1, 0]);
// flat pieces [along the wall, away from it] pushed up from y0 to y1
const rise = (R, y0, y1) => join(R.map(r => slab([r.map(([x, z]) => [x, -z])], y0, y1).rotateX(-Math.PI / 2))), mirror = R => R.map(r => r.map(([x, z]) => [-x, z]).reverse());
// the same with an upper end that follows a line: the spare cloth is folded in behind it
const cutTop = (R, y0, top) => { const g = rise(R, 0, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) < 0.5 ? y0 : Math.max(y0 + 5, top(p.getX(i)))); g.computeVertexNormals(); return g; };
const plain = ribbon([[HOLD, Z], [BAY - HOLD, Z]]), roll = L => new T.CylinderGeometry(55, 55, L, 14).rotateZ(Math.PI / 2).toNonIndexed();
// the ridge strip goes up and down over every rib, on both slopes. L: from a to b along the ridge, seen from line 0
const drape = (a, b) => { const P = [[a, a < -40 ? 372 : Z + 14]], last = Math.round(b / BAY - 0.3) * BAY; for (let i = 0; i * BAY < b + 100; i++) for (const [d, z] of [[-HOLD - 8, Z + 30], [-46, TOP + 33], [46, TOP + 33], [HOLD + 24, Z + 42]]) { const x = i * BAY + d; if (x > a + 5 && x < b - 5 && x !== -HOLD - 8 && !(b > last + 200 && x === last + HOLD + 24)) P.push([x, z]); } P.push([b, P.at(-1)[1] > TOP ? 372 : P.at(-1)[1]]); return ribbon(P); };
export const RIDGE = 2992, LID = 2800; // from the end of a rafter to the ridge, along the cloth; how high the lid of the first storey ends
// at the eave the last 22 cm of a roof cloth hang straight down, past the end of the rafter
const HANG = 220, eave = R => { const g = rise(R, 0, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.5) { p.setY(i, HANG - HANG * 5 / 13); p.setZ(i, p.getZ(i) - HANG * 12 / 13); } else p.setY(i, HANG - 1); g.computeVertexNormals(); return join([rise(R.slice(0, 6), HANG, LONG), ...(R[6] ? [rise([R[6]], HANG, LONG - 420)] : []), g]); };
const strip = color.Strip;
more(pieces, { 1120: 'Tall post', 400: 'Tie', 720: 'Table leg' }, {
  corner: ['Strip', strip, () => rise(profile.strip, 0, LONG)], shortCorner: ['Strip', strip, () => rise(profile.strip, 0, 1440)], cornerTop: ['Strip', strip, () => rise(profile.strip, 0, 690)], edge: ['Strip', strip, () => eave(profile.edge)], edgeL: ['Strip', strip, () => eave(mirror(profile.edge))], edge2: ['Strip', strip, () => rise(profile.edge, 0, 2650)], edge2L: ['Strip', strip, () => rise(mirror(profile.edge), 0, 2650)],
  ...Object.fromEntries(['Sheet', 'Clear sheet', 'Cotton sheet'].flatMap(n => [[n + ' eave', [n, color[n], () => eave(profile.sheet)]], [n + ' high', [n, color[n], () => join(profile.sheet.map((q, i) => rise([q], 0, i === 2 ? 2800 : 2650)))]], [n + ' end', [null, color[n], () => rise(plain, 0, 160)]]])),
  rolled: [null, color.Sheet, () => roll(1340)], low: ['Half sheet', color['Half sheet'], () => join(profile.sheet.map((q, i) => rise([q], i === 2 ? 0 : 105, 800)))], top: ['Sheet', color.Sheet, () => join([rise(profile.sheet.slice(0, 6), 0, 580), rise([profile.sheet[6]], 0, 390)])], flat: [null, color.Sheet, () => rise(plain, -2380, 0)],
});
export class Wing extends Skin {
  low = 0;
  done() { const r = super.done(); if (this.low) for (const q of r.list) q.base = new T.Matrix4().makeTranslation(0, this.low, 0).multiply(q.base); return r; }
  // the four walls of a house w wide and d deep, whose near left corner stands at 0, 0
  sides(w, d) { return [WALL.back(-OUT, 0), WALL.left(w, OUT), new T.Matrix4().makeRotationY(Math.PI).setPosition(w + OUT, 0, -d), WALL.right(0, -d - OUT)]; }
  // a rib on line i from height y: planks one after the other, the inner row and the outer row
  rib(i, y, inner, outer = inner) { for (const [slot, z, l] of [[-0.5, 180, inner], [0.5, 260, outer]]) { let h = y; for (const L of l) { this.plank(2 * i, slot, z, h, L); h += L; } } const end = inner.reduce((a, b) => a + b, 0); for (let h = y + 440; h < y + end; h += STEP) this.bolt(i, h, Z); return this; }
  bolt(i, y, z) { return this.put('Pin', I, i * BAY - 50, y - 20, z - 20); }
  long(i, y, z) { return this.put('Long pin', I, i * BAY - 76, y - 20, z - 20); }
  stone(i, y) { return this.put('Foot stone', I, i * BAY - 160, y - 60, 180); }
  spread(b, ys) { for (const y of ys) this.put('Spreader', I, b * BAY + 24, y, 180); return this; }
  // the wedges of one sheet whose lower end is at y. Its loops sit 100 and 180 above that end, then every 400: its right side holds on line b + 1, its left side on line b
  wedges(b, y, n = 7, from = 0) { for (let k = from; k < n; k++) this.put('Wedge', I, (b + 1) * BAY + 24, y + STEP * k, Z - 20).put('Wedge', BACK, b * BAY - 24, y + 80 + STEP * k, Z + 20); return this; }
  // out: a sheet further up lies outside the one below it
  sheet(b, y, kind = 'Sheet', out = 0, from = 0) { this.put(kind, I, b * BAY, y, out); return this.wedges(b, y, kind === 'Half sheet' ? 3 : 7, from); }
  corner(i, y, out = 0, name = 'corner') { return this.put(name, I, i * BAY + out, y, out); }
  // a rib held to a post on the lid: a tie and, where no rafter stands, a short post on a shoe of its own
  tie(i, side = -1, y = LID, own = false) { this.put('Tie', AWAY, i * BAY + 12 + (i % 3 ? 60 : 36) * side, y, -140); this.long(i, y + 40, 220); if (own) this.plank(2 * i, 1.5 * side, -140, y + 80, 320).put('Shoe', AWAY, i * BAY + (side < 0 ? 112 : 48), y, -460); return this; }
  // posts under a rafter on line i. n: how many, 1040 apart along the rafter. y: the top of the lid
  posts(i, n, y = LID, last = 3) { const side = i ? -1 : 1; for (let k = 0; k < n; k++) { const z = -220 - 960 * k; let h = y + 80; for (const L of [[320], [720], [1120], [720, 800], [1120, 800]][k]) { this.plank(2 * i, (i % last ? 1.5 : 2.5) * side, z, h, L); h += L; } this.put('Shoe', I, i * BAY + (i === last ? -530 : i ? -48 : 50), y, z); } return this; }
  // a slope: x along the eave, y up along the rafters, z as on a wall. Its holes meet those of the posts, for 5 up on 12 along is 13 on the slant
  onRoof(y, make) { const u = V(0, 5 / 13, -12 / 13), w = V(0, 12 / 13, 5 / 13), o = V(0, y + 360, -100).addScaledVector(u, -600).addScaledVector(w, -220); return this.aside(this.W.clone().multiply(new T.Matrix4().makeBasis(V(1, 0, 0), u, w).setPosition(o)), make); }
  // wool on the lid of a house w wide, in the rows between the shoes. y: its top
  wool(w, d, y) { const M = basis([0, 0, 1], [1, 0, 0], [0, 1, 0]), z0 = [-1007, -1967, 1193 - d, 233 - d]; for (const l of [0, 90]) { z0.forEach((z, r) => { const n = r % 3 ? 2 : 3; for (let k = 0; k < n; k++) this.put('Wool', M, w / 2 - 692 * n + 1384 * k + 7, y + l, z); }); } return this; }
  fatten(b, s, last) { for (const l of [0, 90]) for (const y of [60, 1430]) this.put(last ? 'Slim wool' : 'Wool', I, b * 800 + 50, y + 2800 * s, l); return this; }
}
export const view = (id, name, text, make, o) => draw(id, name, text, e => make(new Wing(), e).done(), o);
// a shape that is only needed once
export const shape = (id, name, tone, make) => more([], {}, { [id]: [name, typeof tone === 'string' ? color[tone] : tone, make] });
export { color, cutTop, drape, lines, profile, ribbon, rise };
