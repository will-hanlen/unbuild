// The frame of this set, put together from the same holes as the inside (sets/fungus/kit.js). Millimeters. z = 0 is the back of the back posts, the wall of the house ends at -160, z grows away from the house
import { T } from '../../draw/base.js';
import { join, view as draw } from '../../draw/cut.js';
import { Kit, more, WALL } from '../fungus/kit.js';
import pieces from './pieces.json' with { type: 'json' };
const box = (w, h, d, x = 0, y = 0, z = 0) => new T.BoxGeometry(w, h, d).translate(x + w / 2, y + h / 2, z + d / 2).toNonIndexed(), bush = (n, wide, r, y) => join(Array.from({ length: n }, (_, i) => new T.IcosahedronGeometry(r * (0.8 + 0.4 * ((i * 7) % 5) / 4), 1).translate(((i + 0.5) / n) * wide, y + 30 * (i % 2), 0)));
more(pieces, { 2560: 'Tall plank', 1280: 'Middle plank', 480: 'Low plank', 160: 'Block' }, {
  // the edge of the floor has slits, where the ties of the frame go in
  lid: ['Floor of the house', 0x2f6379, () => join([box(796, 396, 1440), box(32, 396, 160, 0, 0, 1440), box(668, 396, 160, 64, 0, 1440), box(32, 396, 160, 764, 0, 1440)])], green: [null, 0x3f8a4a, () => bush(5, 680, 110, 90)], beans: [null, 0x3f8a4a, () => bush(4, 620, 70, 0)], small: [null, 0x3f8a4a, () => bush(6, 640, 60, 30)], rope: ['Rain rope', 0x5aa2ff, () => new T.CylinderGeometry(14, 14, 1, 8).translate(0, 0.5, 0).toNonIndexed()] });
export const DECK = 2720, FRONT = 1280, RAIL = DECK + 960; // top of the arms under the deck; back of the front posts; top of the arms that can be put in later
const FLAT = new T.Matrix4(), FACES = new T.Matrix4().makeBasis(new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1), new T.Vector3(0, -1, 0)), HANGS = new T.Matrix4().makeBasis(new T.Vector3(0, -1, 0), new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1)), ALONG = new T.Matrix4().makeBasis(new T.Vector3(0, 0, 1), new T.Vector3(1, 0, 0), new T.Vector3(0, 1, 0)), ENDS = new T.Matrix4().makeBasis(new T.Vector3(0, -1, 0), new T.Vector3(0, 0, 1), new T.Vector3(-1, 0, 0));
const REACHES = new T.Matrix4().makeBasis(new T.Vector3(0, 0, 1), new T.Vector3(0, 1, 0), new T.Vector3(-1, 0, 0));
export class Out extends Kit {
  // something built at a slant: with pins of its own, and the holes filled so far are kept
  aside(at, make) { const { W, held, pins, mid } = this; this.pins = null; this.wall(at); make(); this.close(); return Object.assign(this, { W, held, pins, mid }); }
  // two low planks beside each back post reach into the edge of the floor of the house
  ties(a, b) { for (let i = a; i <= b; i++) { for (const s of [-2, 2]) { this.put('Low plank', REACHES, i * 800 + (s > 0 ? 62 : -38), 2400, -320); for (let d = 40; d < 480; d += 80) for (const y of [2440, 2520]) this.held.add([i, s, y, d - 320].join()); } for (const s of [-1, 0, 1]) this.held.add([i, s, 2440, -280].join()); this.pin(i, 2440, -280).pin(i, 2440, 40).pin(i, 2520, 120); } return this; }
  // one post, from its middle plank and the planks left and right of it. Arms lie on the ends of the outer planks
  // level: told before each plank, for drawings that put themselves together. The top pin of a middle plank is that of the roof
  #post(i, z, middle, outer, level) { let y = 0; for (const L of middle) { level?.(z, y + L / 2); this.plank(i, 0, z, y, L); for (const h of L > 800 && y + L < 5000 ? [40, L - 40] : [40]) for (const d of h === 40 ? [40] : [120]) this.pin(i, y + h, z + d); y += L; } for (const [a, L] of outer) { level?.(z, a + L / 2); for (const s of [-1, 1]) this.plank(i, s, z, a, L); this.pin(i, a + 120, z + 120); if (L > 400) this.pin(i, a + L - 120, z + 40); } level?.(z, 0); this.put('Foot stone', FLAT, i * 800 - 160, -60, z - 40); }
  // deck: false: one storey, with a roof
  posts(a, b, deck = true, ties = true, level) {
    for (let i = a; i <= b; i++) for (const z of [0, FRONT]) if (deck) this.#post(i, z, z ? [1600, 2560, 1280] : [1600, 1600, 1600, 1280], [[0, 2560], [DECK, 800], [RAIL, 1600], ...(z ? [] : [[5280, 480]])], level); else this.#post(i, z, z ? [1280, 1600] : [1600, 1600, 160], z ? [[0, 2560]] : [[0, 2560], [2560, 480]], level);
    return ties ? this.ties(a, b) : this;
  }
  // where no arm lies on a post at the height of the rail, blocks keep its place
  fill(a, b) { for (let i = a; i <= b; i++) for (const z of [0, FRONT]) { for (const s of [-1, 1]) if (!this.held.has([i, s, RAIL - 120, z + 40].join())) this.plank(i, s, z, RAIL - 160, 160); this.pin(i, RAIL - 120, z + 40).pin(i, RAIL - 40, z + 120); } return this; }
  // the floor of the balcony, up to the wall of the house
  deck(b) { this.arm(b, 1, DECK, 1600, -160).arm(b + 1, -1, DECK, 1600, -160); for (const i of [b, b + 1]) for (const z of [0, FRONT]) this.pin(i, DECK - (z ? 120 : 40), z + 40).pin(i, DECK - 40, z + 120); /* at the back the ties are in the way of a key 12 cm down */ for (let k = 0; k < 10; k++) { const loose = k % 3 > 0; if (k === 1 || k === 9) this.short(b, DECK, 160 * k - 160); else this.board(b, DECK, 160 * k - 160, loose); } return this; }
  short(b, top, z) { this.put('Post board', FLAT, b * 800 + 20, top - 80, z); for (const d of [40, 120]) this.held.add([b, 2, top - 40, z + d].join()).add([b + 1, -2, top - 40, z + d].join()); return this; }
  rail(b) { for (let k = 0; k < 5; k++) { const y = DECK + 80 + 240 * k; this.side(b, y, FRONT, -1); } return this; }
  // the railing at both ends of the balcony: long arms lying on edge across two posts
  ends(a, b) { for (const [i, s] of [[a, -2], [b, 2]]) for (let k = 0; k < 5; k++) { const y = DECK + 80 + 240 * k; this.put('Long arm', REACHES, i * 800 + (s > 0 ? 62 : -38), y, -160); for (let d = 40; d < 1600; d += 80) for (const h of [40, 120]) this.held.add([i, s, y + h, d - 160].join()); for (const z of [0, FRONT]) this.pin(i, y + 40, z + 40).pin(i, y + 120, z + 120); } return this; }
  // three panes one above the other, in front of the front posts
  pane(b, y) { this.put('Pane', FACES, b * 800 + 20, y + 800, FRONT + 80); for (let h = 40; h < 800; h += 80) for (const i of [[b, 2], [b + 1, -2]]) this.held.add([...i, y + h, FRONT + 120].join()); for (const h of [40, 760]) this.pin(b, y + h, FRONT + 120).pin(b + 1, y + h, FRONT + 120); return this; }
  troughs(b, top, z, plant = 'green') { this.put('Trough', FLAT, b * 800 + 20, top - 80, z).put(plant, FLAT, b * 800 + 60, top + 150, z + 160); for (let d = 40; d < 320; d += 80) this.held.add([b, 2, top - 40, z + d].join()).add([b + 1, -2, top - 40, z + d].join()); return this.pin(b, top - 40, z + 120).pin(b + 1, top - 40, z + 120); }
  // arms put in where the blocks were. In front they carry troughs, at the back a shelf
  arms(b, z) { this.arm(b, 1, RAIL, 800, z).arm(b + 1, -1, RAIL, 800, z); for (const i of [b, b + 1]) this.pin(i, RAIL - 40, z + 40); return this; }
  rod(b, y, z = FRONT + 40) { return this.put('Rod', FLAT, b * 800 - 40, y - 12, z - 12); }
  // a sloping roof on bays a to b - 1: 15 holes out, 8 holes down is 17 holes along the arm, so its holes meet those of both posts. y: the hole in the front post
  roof(a, b, y, make) {
    const slope = new T.Matrix4().makeBasis(new T.Vector3(1, 0, 0), new T.Vector3(0, 15 / 17, 8 / 17), new T.Vector3(0, -8 / 17, 15 / 17)), o = new T.Vector3(0, 40, 40).applyMatrix4(slope); return this.aside(this.W.clone().multiply(slope.setPosition(0, y + 640 - o.y, 120 - o.z)), () => {
    for (let k = a; k < b; k++) { this.arm(k, 1, 160, 1600).arm(k + 1, -1, 160, 1600); for (const i of [k, k + 1]) for (const z of [40, 1400]) { this.held.add([i, 0, 40, z].join()); this.pin(i, 40, z); } make(k); }
    });
  }
  // on a sloping roof
  glass(b, z) { this.put('Pane', FLAT, b * 800 + 20, 80, z); for (const d of [40, 760]) { for (const i of [[b, 2], [b + 1, -2]]) this.held.add([...i, 120, z + d].join()); this.pin(b, 120, z + d).pin(b + 1, 120, z + d); } return this; }
  mat(how, ...at) { return this.put('Mat', { roof: ALONG, hangs: HANGS, end: ENDS }[how], ...at); }
  // a bed under glass: n bays. closed: with its panes
  bed(n, closed) {
    for (let i = 0; i <= n; i++) { this.plank(i, 0, 0, 0, 800).plank(i, 0, 960, 0, 320); }
    for (let b = 0; b < n; b++) { for (let k = 0; k < 4; k++) this.side(b, 160 * k, 0, -1); this.side(b, 0, 960, -1).put('small', FLAT, b * 800 + 80, 60, 300).put('small', FLAT, b * 800 + 80, 60, 640); }
    for (const [i, s] of [[0, -1], [n, 1]]) { this.arm(i, s, 160, 1280, -80); this.pin(i, 40, 40).pin(i, 120, 1000); }
    const slope = new T.Matrix4().makeBasis(new T.Vector3(1, 0, 0), new T.Vector3(0, 12 / 13, 5 / 13), new T.Vector3(0, -5 / 13, 12 / 13)), o = new T.Vector3(0, 40, 280).applyMatrix4(slope); return this.aside(this.W.clone().multiply(slope.setPosition(0, 680 - o.y, 40 - o.z)), () => {
    for (let b = 0; b < n; b++) { this.arm(b, 1, 160, 1600).arm(b + 1, -1, 160, 1600); for (const i of [b, b + 1]) for (const z of [280, 1320]) { this.held.add([i, 0, 40, z].join()); this.pin(i, 40, z); } if (closed) this.glass(b, 0).glass(b, 800); }
    });
  }
  // the wall of the house behind, with its floors. out: strips that are left out
  house(n, storeys, out = []) { for (let s = 0; s < storeys; s++) { for (let k = 0; k < 2 * n; k++) if (!out.includes(`${s}.${k}`)) this.put('strip', FLAT, 400 * k + 2, 2800 * s, -260); for (let b = 0; b < n; b++) this.put('lid', FLAT, 800 * b + 2, 2802 + 2800 * s - 400, -1780); } return this; }
}
export const view = (id, name, text, make, o) => draw(id, name, text, e => make(new Out(), e).done(), o);
export { WALL };
