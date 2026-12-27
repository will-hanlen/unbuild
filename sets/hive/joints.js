// How the pieces of the hive lock, one joint at a time: open when the slider is at its start, locked at its end. Millimeters, z toward the room (or up, at the floor)
import { T } from '../../draw/base.js';
import rooms from './rooms.json' with { type: 'json' };
import d from './layer.json' with { type: 'json' };
import key from './key.json' with { type: 'json' };
import { KIND, pocketed } from './rooms.js';
import { KIND as DEEP, shapes } from './layer.js';
import { join, lift, slab, view } from '../../draw/cut.js';
export const CARDS_ON_ROD = ['Cards on a rod', 0xb04a7a];
const face = rooms.layout['4'], H = rooms.thick / 2, SKIN = 8, UP = new T.Matrix4().makeRotationX(-Math.PI / 2), flat = new T.Matrix4();
const ease = (e, a, b) => { const x = Math.min(1, Math.max(0, (e - a) / (b - a))); return x * x * (3 - 2 * x); };
// what lies on one side of a line: keep(p) >= 0
const clip = (ring, keep) => ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length], a = keep(p), b = keep(q), m = () => p.map((v, k) => v + ((q[k] - v) * a) / (a - b)); return [...(a >= 0 ? [p] : []), ...(a * b < 0 ? [m()] : [])]; });
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// list entries: shape, [name, color], base, way(e) in mm
const put = (list, shape, kind, move, base = flat, named = true) => list.push({ shape, name: named && kind[0], color: kind[1], base, move });
const short = n => clip(clip(face[n][1], ([, y]) => 300 - y), ([, y]) => y + 300);

function tongues() {
  const geo = { a: slab([short('plate 0')], -H, H), b: slab([short('plate 1')], -H, H) }, list = [];
  put(list, 'a', KIND.lid, () => lift(0, 0, 0)); put(list, 'b', KIND.frame, e => lift(0, 0, 420 * (1 - e)));
  return { geo, list };
}
// two plates with their upper skins off. Cards 9 thick, as in the sums; the rod 16 x 24
const rodOf = n => join([...Array.from({ length: n }, (_, k) => slab([rect(200 * k - 4.5, -28, 9, 116)], -H + SKIN + 1, H - SKIN - 1)), slab([rect(-60, 62, 200 * (n - 1) + 120, 24)], -8, 8)]);
export const rod = () => rodOf(9);
function cards() {
  const s = 30 * Math.tan((25 * Math.PI) / 180), N = 800, seam = [[0, 30]]; for (let k = 0; k < 4; k++) { const x = 200 * k + 50; seam.push([x + s, 30], [x - s, -30], [x + 100 + s, -30], [x + 100 - s, 30]); } seam.push([N, 30]);
  const half = (ring, rib) => join([slab([ring], -H, -H + SKIN), slab([rib], -H + SKIN, H - SKIN)]), list = [], geo = { own: half([...seam, [N, 300], [0, 300]], rect(0, 96, N, 24)), other: half([...[...seam].reverse(), [0, -300], [N, -300]], rect(0, -54, N, 24)), rod: rodOf(3).translate(100, 0, 0) };
  const down = e => 330 * (1 - ease(e, 0, 0.5)); // first the plate goes in, then the rod is pushed
  put(list, 'other', KIND.frame, () => lift(0, 0, 0), UP); put(list, 'own', KIND.lid, e => lift(0, down(e), 0), UP); put(list, 'rod', CARDS_ON_ROD, e => lift(100 * ease(e, 0.55, 1), down(e), 0), UP);
  return { geo, list };
}
// the corner key: two halves with a ridge that catches in the bars, and a wedge between them. Outlines from sim/explore, as in web/lab/bar.html
const [r0, r1] = key.ridge, half = i => join([slab([key.plain[i]], -H, r0), slab([key.ridges[i]], r0, r1), slab([key.plain[i]], r1, H - 6)]);
export const KEY_WEDGE = 0x8fd1c4;
export const keyParts = () => { const geo = { k0: half(0), k1: half(1), kw: slab([rect(-14, -34, 28, 68)], -46, 46) }; const side = i => Math.sign(key.plain[i].reduce((t, p) => t + p[0], 0)); return { geo, side }; };
function corner() {
  const { geo, side } = keyParts(), bar = clip(pocketed('4', face['bar 0'][1]), ([x]) => -700 - x), c = Math.SQRT1_2, o = face['key 0'][1], mid = [0, 1].map(i => o.reduce((t, p) => t + p[i], 0) / o.length), list = [], base = new T.Matrix4().makeBasis(lift(c, c, 0), lift(-c, c, 0), lift(0, 0, 1)).setPosition(...mid, 0);
  geo.bar = slab([bar], -H, H); geo.bar2 = slab([bar.map(([x, y]) => [y, x])], -H, H);
  put(list, 'bar', KIND.bar, () => lift(0, 0, 0)); put(list, 'bar2', KIND.bar, () => lift(0, 0, 0));
  for (const i of [0, 1]) put(list, 'k' + i, KIND.key, e => { const g = -side(i) * 7 * (1 - ease(e, 0.5, 1)); return lift(g * c, g * c, 230 * (1 - ease(e, 0, 0.45))); }, base, i === 0);
  put(list, 'kw', ['', KEY_WEDGE], e => lift(0, 0, 400 - 230 * ease(e, 0, 0.45) - 170 * ease(e, 0.5, 1)), base, false);
  return { geo, list };
}
// the end of a beam in the plate at a post. Only the upper half: below it is the same again
function beam() {
  const S = d.shapes, all = shapes(), side = (r, w) => slab([r], -w / 2, w / 2).rotateX(Math.PI / 2), near = r => clip(clip(r, ([x]) => 620 - x), ([, z]) => z + 230), list = [], turn = new T.Matrix4();
  const geo = { plate: all.corner.clone(), wedge: all.wedge.clone(), latch: all.latch.clone(), beam: join([side(near(S.chords.find(r => r[0][0][1] > -100)[0]), 60), side(near(S.slopes[0][0]), 45), side(near(S.blades[0][0]), 18), slab([clip(S.hand[0][0], ([x]) => 620 - x)], -20, 20)]) };
  const base = UP.clone().multiply(turn), at = f => e => { const v = f(e); return lift(v[0], v[2], -v[1]); };
  put(list, 'plate', DEEP.corner, () => lift(0, 0, 0), base); put(list, 'beam', DEEP.beam, at(e => [0, 0, 330 * (1 - ease(e, 0, 0.4))]), base);
  put(list, 'wedge', DEEP.wedge, at(e => [0, 0, 420 * (1 - ease(e, 0.4, 0.7))]), base); put(list, 'latch', DEEP.latch, at(e => [0, 230 * (1 - ease(e, 0.7, 0.88)), 230 * (1 - ease(e, 0.85, 1))]), base);
  return { geo, list };
}
const o = (slide, look, more) => ({ slide, look, floor: false, near: 0.95, start: 0.3, built: [1], ...more });
export const joints = {
  tongues: view('tongues', 'Tongues go into pockets', 'A plate slides straight in from the room. Its flared tongues fit the pockets of the next plate, so the two cannot be pulled apart sideways.', tongues, o('Push the plate in', [38, 20])),
  cards: view('cards', 'Hidden cards keep it from falling out', 'Inside each plate, thin cards sit on a rod. Push the rod 10 cm and the cards slip in behind the tongues of the next plate. Drawn with the upper skins off.', cards, o('Plate in, then push the rod', [20, 48])),
  key: view('key', 'A key ties the corners', 'Two folded bars meet at a corner. The two halves of the key go in close together, then a wedge spreads them until they grip both bars.', corner, o('Key in, then the wedge', [-28, 30])),
  beam: view('beam', 'Beams drop into the floor plates', 'The head of the beam drops into its pocket from above. A wedge behind it takes up the play, and a flat latch is laid over both.', beam, o('Beam, wedge, latch', [-35, 38])),
};
