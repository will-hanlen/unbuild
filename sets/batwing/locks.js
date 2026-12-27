// The seam over a rib, the wedge that stretches the cloth, and the corner of the house
import { T } from '../../draw/base.js';
import { BAY, ease, I, lines, ribbon, rise, shape, V, view } from './kit.js';
const own = 'A short piece of the wall. The loops are drawn as flat straps. Strength is worked out by hand.', H = 640, way = (...l) => e => l.reduce((v, [a, b, d]) => v.addScaledVector(V(...d), ease(e, a, b)), V(0, 0, 0));
// only the last part of a sheet beside the rib. right: the sheet on the right, whose side lies under the other
const right = lines.sheet.slice(0, 3).concat([[420, 300]]), left = [[-420, 300]].concat(lines.sheet.slice(3).map(([x, z]) => [x - BAY, z]));
shape('partR', 'Clear sheet', 'Clear sheet', () => rise(ribbon(right), 0, H)); shape('partL', 'Sheet', 'Sheet', () => rise([...ribbon(left), [[80, 306], [110, 306], [110, 336], [80, 336]]], 0, H)); shape('partS', 'Strip', 'Strip', () => rise(ribbon(lines.strip), 0, H));
shape('partN', 'Clear sheet', 'Clear sheet', () => rise(ribbon(lines.sheet.slice(0, 3).concat([[420, 300]])), 0, H));
const post = (k, i = 0) => k.plank(i, -0.5, 180, 0, 800).plank(i, 0.5, 260, 0, 800);
export const views = [
  view('seam', 'Two sheets meet over a rib', 'Both sheets climb over the edge of the rib, one on top of the other. The rib stands 12 cm above the line where the cloth is held, so rain runs beside it and not over it. To open it, untie the upper flap and lift it.', k => { post(k); k.go = way([0.4, 1, [260, 0, 330]]); k.put('partR', I, 0, 80, 0); k.go = way([0, 0.45, [-60, 0, 300]], [0.4, 1, [-260, 0, 60]]); k.put('partL', I, 0, 80, 0); k.go = undefined; return k; }, { slide: 'Open the seam', look: [14, 46] }),
  view('wedge', 'A wedge pulls the cloth tight', 'Seen from behind. Each sheet has a sewn loop every 40 cm. The loop goes through a hole in the rib, and a wedge goes through the loop on the other side. A tap from above drives the wedge down and pulls the cloth tight. When the cloth has grown longer after a year, tap again.', k => {
    post(k); k.go = way([0.5, 1, [0, 0, 0]]); k.put('partR', I, 0, 80, 0).put('partL', I, 0, 80, 0); k.go = way([0.55, 1, [-260, 0, 0]]); k.put('loopL', I, 0, 200, 300); k.go = way([0.55, 1, [260, 0, 0]]); k.put('loopR', I, 0, 280, 300); k.go = way([0, 0.5, [0, 420, 0]]); k.put('Wedge', I, 24, 180, 280).put('Wedge', new T.Matrix4().makeRotationY(Math.PI), -24, 100, 320); k.go = undefined; return k; }, { slide: 'Take the wedges out', look: [200, 24] }),
  view('corner', 'The corner of the house', 'No rib stands on the corner itself. A strip goes over the last rib of one wall and the first rib of the next, and cuts the corner off. It covers both seams.', k => { post(k).put('partL', I, 0, 80, 0); const M = new T.Matrix4().makeRotationY(Math.PI / 2).setPosition(-122, 0, 122); k.wall(M); post(k).put('partN', I, 0, 80, 0); k.wall(I); k.go = way([0, 1, [320, 0, 320]]); k.put('partS', I, 0, 80, 0); k.go = undefined; return k; }, { slide: 'Take the strip off', look: [45, 42] }),
].map(v => Object.assign(v, { labels: true, own }));
// a closed loop of strap: sewn to the hem at one end, around the wedge at the other. s: 1 the cloth lies on the left
function strap(s) { const P = [[-72, 0], [-30, 11], [24, 11], [60, 24], [60, -24], [24, -11], [-30, -11], [-72, 0]].map(([x, z]) => [s * x, z]); return rise(ribbon(P, 2), -12, 12); }
shape('loopL', 'Loop', 0x8a3324, () => strap(1)); shape('loopR', 'Loop', 0x8a3324, () => strap(-1));
