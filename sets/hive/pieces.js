// The pieces of the hive for its page. The shapes are the ones of the big drawings, and the sizes are measured on them, so they cannot differ. Weights from docs/sets/
import { T } from '../../draw/base.js';
import rooms from './rooms.json' with { type: 'json' };
import layer from './layer.json' with { type: 'json' };
import { KIND, pocketed } from './rooms.js';
import { KIND as DEEP, shapes } from './layer.js';
import { LATCH, one } from './latch.js';
import { GLASS, RAIL } from './mega.js';
import { CARDS_ON_ROD, KEY_WEDGE, keyParts, rod } from './joints.js';
import { lift, slab } from '../../draw/cut.js';
import { box } from '../../draw/piece.js';
const { PI } = Math, H = rooms.thick / 2, face = m => rooms.layout[m], rect = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]], board = (l, h, d) => () => slab([rect(l, h)], 0, d);
const down = g => g.clone().rotateX(-PI / 2), deep = n => () => down(shapes()[n]);
// a folded bar as a roof ridge: two equal sides at the 120 degrees between two walls, cut on the slant along the fold. It is two shells, one inside the other
const folded = (a, b) => { const g = [1, -1].map(m => { const s = slab([pocketed('4', face('4')['bar 0'][1])], a, b), P = s.attributes.position, c = 0.5, w = Math.sqrt(0.75);
  for (let i = 0; i < P.count; i++) { const [x, y, z] = [P.getX(i), P.getY(i), P.getZ(i)], cut = y < -1199 ? (-z * c) / w : 0, v = y + 1200 + cut; P.setXYZ(i, x - Math.sign(x) * cut, z * w - v * c, m * (v * w + z * c)); }
  if (m > 0) for (let i = 0; i < P.count; i += 3) { const p = [P.getX(i), P.getY(i), P.getZ(i)]; P.setXYZ(i, P.getX(i + 1), P.getY(i + 1), P.getZ(i + 1)); P.setXYZ(i + 1, ...p); } // mirrored, so its faces are turned round
  s.computeVertexNormals(); return s; }); return g; };
const still = new T.Matrix4(), S = (g, move, color) => ({ g, move, color });
const P = ([name, color], kg, draw, note, o = {}) => {
  const p = { name, color, kg, note, slide: o.slide, look: o.look, draw: () => { const l = [draw()].flat().map(x => (x.g ? x : S(x))); return { geo: Object.fromEntries(l.map((x, i) => [i, x.g])), list: l.map((x, i) => ({ shape: i, color: x.color ?? color, base: still, move: x.move })) }; } };
  const cm = v => (v >= 10 ? Math.round(v) : +v.toFixed(1)); let s; // measured when somebody asks
  return Object.defineProperties(p, { box: { get: () => (s ??= box(p)) }, l: { get: () => p.box[0] }, size: { get: () => p.box.map(cm).join(' × ') + (o.size ?? '') } });
};
const kg = n => layer.kg[n].toFixed(1), triangle = (t, cut) => () => { const h = (1130.5 * Math.sqrt(3)) / 2, k = 95 / Math.sqrt(3), m = 565.25; return down(slab([cut ? [[0, 0], [1130.5, 0], [m + k, h - 95], [m - k, h - 95]] : [[0, 0], [1130.5, 0], [m, h]]], 0, t)); };
export const CARDS = [
  P(KIND.lid, '10', () => slab([face('4')['plate 0'][1]], -H, H).rotateZ(PI / 2), 'tongues on all sides. 10.07 kg, just over the limit'),
  P(KIND.frame, '10', () => slab([face('4')['plate 1'][1]], -H, H).rotateZ(PI / 2), 'pockets along its sides, tongues at its ends'),
  P(KIND.triangle, '9.7', () => slab([face('3').plate[1]], -H, H), 'for the roof'),
  P(CARDS_ON_ROD, 'about 1', () => down(rod()), 'hidden inside every plate, one for each edge. Drawn: a long edge'),
  P(KIND.bar, 'two halves of 9.6 to 9.9', () => [...folded(-H, 0).map(g => S(g)), ...folded(0, H).map(g => S(g, e => lift(0, 260 * e, 0)))], 'along every edge of a room. One half lies inside the other. It comes in four angles; this one joins two walls', { slide: 'Take the halves apart' }),
  P(KIND.key, '0.5', () => { const { geo, side } = keyParts(); return [...[0, 1].map(i => S(down(geo['k' + i]), e => lift(side(i) * 60 * e, 0, 0))), S(down(geo.kw), e => lift(0, 130 * e, 0), KEY_WEDGE)]; }, 'two halves and a wedge. Shaped like a bow tie, it joins two folded bars', { slide: 'Take it apart' }),
  P(LATCH.crank, null, () => one('crank').rotateZ(PI / 10), 'the handle and the crank it turns'),
  P(LATCH.bow, null, () => one('bow').rotateZ(PI / 2), 'bends 6 mm and keeps pressing'),
  P(LATCH.wedge, null, () => one('wedge').rotateZ(PI / 2), 'holds the ends of the bows'),
  P(LATCH.link, null, () => one('link'), 'from the lever to the loose tongue'),
  P(LATCH.tongue, null, () => one('tongue'), 'pulls the wall against the folded bar'),
  P(LATCH.pin, null, () => one('pin', 1), 'the lever turns on it. Two thinner pins hold the link'),
  P(['Belt rod', 0xc9a06a], '2.9', () => down(slab([[[0, -48], [60, -20], [2340, -20], [2400, -48], [2400, 48], [2340, 20], [60, 20], [0, 48]]], 0, 40)), 'runs around the top of a room, from post to post. In the strength tests, not yet in the big drawings', { size: ', length not exact' }),
  P(['Post socket', 0x7f8fb0], '7', () => slab([[[0, 0], [800, 0], [150, 900], [0, 900]]], 0, 24), 'two at each post, to keep it upright. In the strength tests, not yet in the big drawings'),
  P(DEEP.beam, kg('beam'), deep('beam'), 'twelve in each floor, all alike'),
  P(DEEP.hub, kg('hub'), () => shapes().hub.clone().rotateX(PI / 2), 'in the middle of a floor. Six beams meet in it', { look: [32, 45] }),
  P(DEEP.corner, kg('corner'), deep('corner'), 'at each post. Three beams meet in it', { look: [32, 45] }),
  P(DEEP.star, kg('star'), deep('star'), 'where three rooms meet. Holds three posts together', { look: [32, 45] }),
  P(DEEP.neck, kg('neck'), () => shapes().neck.clone().rotateZ(PI / 4).rotateX(-PI / 2).rotateZ(PI / 2), 'the part of a post inside the floor. The boards around it carry the stars. Not solved: the lower ones reach 8 cm past its end'),
  P(DEEP.post, null, () => shapes().post.clone().rotateZ(PI / 4).rotateX(-PI / 2).rotateZ(PI / 2), 'the joint to the folded bars is not designed yet'),
  P(DEEP.tile, kg('tile'), triangle(50), 'lift one out to reach the pipes'),
  P(DEEP.tilecut, `up to ${kg('tile')}`, triangle(50, true), 'the same with one tip cut, to leave room for the post'),
  P(DEEP.ceiling, kg('ceiling'), triangle(10), 'hangs under the beams'),
  P(DEEP.seam, kg('seam'), board(2000, 50, 196), 'covers the gap between two rooms'),
  P(DEEP.wedge, '0.03', deep('wedge'), 'tightens a beam'),
  P(DEEP.latch, '0.09', deep('latch'), 'lies over the wedge'),
  P(GLASS, null, board(2000, 400, 110), 'a strip with glass in it. Not designed yet'),
  P(RAIL, null, board(2000, 1000, 60), 'for terraces and balconies. Not designed yet'),
];
