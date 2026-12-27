// A skin of hanging scales, put together from the same holes as sets/fungus and sets/mangrove. Millimeters.
// On a wall x runs along it, y up, z outward from the wall. Two layers of fat, 0 to 180, the ribs from 100 to 260, pins for the scales at 220. On the roof the same lies on its back
import { T } from '../../draw/base.js';
import { join, view as draw } from '../../draw/cut.js';
import { more, WALL } from '../fungus/kit.js';
import { Out } from '../mangrove/kit.js';
import pieces from './pieces.json' with { type: 'json' };
export { WALL };
const box = (w, h, d) => new T.BoxGeometry(w, h, d).translate(w / 2, h / 2, d / 2).toNonIndexed(), V = (x, y, z) => new T.Vector3(x, y, z);
more(pieces, { 2880: 'Rib' }, { cube: ['Lid of the house', 0x2f6379, () => box(796, 396, 396)], half: ['Lid of the house', 0x2f6379, () => box(396, 396, 396)] });
const I = new T.Matrix4(), TILT = Math.atan(26 / 480), LEAN = new T.Matrix4().makeRotationX(-TILT), UPWARD = new T.Matrix4().makeBasis(V(0, 1, 0), V(-1, 0, 0), V(0, 0, 1));
export const RIB = 2880, STEP = 480, A = Math.atan(5 / 12), FACE = 100; // ribs begin 100 from the wall
export class Skin extends Out {
  // a scale whose lower edge is at y, between line b and b + 1. rib: where the ribs begin. out: how far it is taken off, 0 to 1
  scale(b, y, rib = FACE, skip, kind = 'Scale') { const z = rib + 184 + 720 * Math.sin(TILT); this.put(kind, LEAN, b * 800 + 4, y, z); for (const h of [280, 600]) { this.held.add([b, 2, y + h, rib + 120].join()).add([b + 1, -2, y + h, rib + 120].join()); if (!skip) this.pin(b, y + h, rib + 120).pin(b + 1, y + h, rib + 120); } return this; }
  hang(b, y, rib = FACE) { for (const h of [280, 600]) for (const i of [b, b + 1]) this.pin(i, y + h, rib + 120); return this; }
  // ribs from line a to b, with their laths
  ribs(a, b, { rib = FACE, stones = true, from = 0 } = {}) { for (let i = a; i <= b; i++) { this.plank(i, 0, rib, from, RIB); for (const y of [0, 1360]) this.put('Lath', UPWARD, i * 800 + 37, from + y, rib + 162); if (stones) this.put('Foot stone', I, i * 800 - 160, -60, rib - 40); } return this; }
  fat(b, y, kind = 'Insulation') { for (const l of [0, 90]) this.put(kind, I, b * 800 + 13, y, l); return this; }
  // a corner board along y. x, z: its outer edge. roof: 1 at the right end of a roof, -1 at the left. The wide side then lies on the roof
  corner(x, y, z, { roof = 0, lean = 0 } = {}) { const M = new T.Matrix4().makeRotationX(-lean).multiply(new T.Matrix4().makeTranslation(-360 * roof, roof > 0 ? 1280 : 0, roof ? 0 : -360)).multiply(new T.Matrix4().makeBasis(...(roof > 0 ? [V(1, 0, 0), V(0, -1, 0), V(0, 0, -1)] : roof ? [V(-1, 0, 0), V(0, 1, 0), V(0, 0, -1)] : [V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)]))), p = V(0, 0, 0).setFromMatrixPosition(M); return this.put('Corner', M, x + p.x, y + p.y, z + p.z); }
  // the balcony of the mangrove stands 52 cm from the wall. Its ties are arms here, long enough to go through the skin
  ties(a, b) { const go = this.go, loose = this.loose ?? go; if (this.loose) this.go = undefined; for (let i = a; i <= b; i++) { for (const s of [-2, 2]) { this.put('Arm', new T.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)), i * 800 + (s > 0 ? 62 : -38), 2400, -640); for (let d = 40; d < 800; d += 80) for (const y of [2440, 2520]) this.held.add([i, s, y, d - 640].join()); } for (const s of [-1, 0, 1]) this.held.add([i, s, 2440, -600].join()); this.pin(i, 2440, -600); const stay = this.go; this.go = loose; this.pin(i, 2440, 40).pin(i, 2520, 120); this.go = stay; } this.go = go; return this; }
  // loose: a sign for the pins that hold the ties to the posts. They are pulled, and the ties stay in the house. go: what the balcony does after that
  pull(go, a, b) { for (const q of this.list) if (q.move === this.loose) { const x = q.away; q.move = q.shape === 'Key' ? e => go(e).add(V(x * 200 * ease(e, a + (b - a) * 0.35, a + (b - a) * 0.6), -90 * ease(e, a, a + (b - a) * 0.4), 0)) : e => go(e).add(V(x * 260 * ease(e, a + (b - a) * 0.5, b), 0, 0)); } return this; }
  // the way a sloping roof looks from above. The pin of a rib, 2840 high, goes through the first rafter too
  slope(at, make) { const c = Math.cos(A), s = Math.sin(A), M = new T.Matrix4().makeBasis(V(1, 0, 0), V(0, s, -c), V(0, c, s)), o = V(0, 360, 40).applyMatrix4(M); return this.aside(this.W.clone().multiply(at ?? I).multiply(M.setPosition(24, 2840 - o.y, 220 - o.z)), make); }
  // the lid of the house, boxes of 80 and 40 cm, seen as far as it shows
  lid(n, y) { for (let z = 0; z < n; z++) { const odd = z % 2; for (let x = odd; x + 1 < n; x += 2) this.put('cube', I, x * 400 + 2, y, -400 * (z + 1) + 2); this.put('half', I, odd ? 2 : (n - 1) * 400 + 2, y, -400 * (z + 1) + 2); } return this; }
}
export const view = (id, name, text, make, o) => draw(id, name, text, e => make(new Skin(), e).done(), o);
export const ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); };
