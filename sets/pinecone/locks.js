// How a scale hangs, and how two scales meet over a rib
import { T } from '../../draw/base.js';
import { ease, FACE, STEP, view } from './kit.js';
const FIRST = 160, way = (...l) => e => l.reduce((v, [a, b, d]) => v.addScaledVector(new T.Vector3(...d), ease(e, a, b)), new T.Vector3());
const own = 'Drawn at real size, without the insulation. Strength worked out by hand.';
export const views = [
  view('hook', 'How a scale comes off', 'Seen from behind. A finger of each hook keeps the storm from pulling the scale away.', k => {
    k.ribs(0, 1); [0, 1, 2].forEach(c => { k.go = c === 2 ? way([0, 0.1, [0, 38, 0]], [0.1, 0.35, [0, 0, 420]], [0.3, 0.5, [0, 260, 200]]) : c === 1 ? way([0.45, 0.55, [0, 38, 0]], [0.55, 0.8, [0, 0, 420]], [0.8, 1, [0, -160, 260]]) : undefined; k.scale(0, FIRST + STEP * c, FACE, true); k.go = undefined; k.hang(0, FIRST + STEP * c); }); return k;
  }, { slide: 'Take out the middle one', look: [205, 12] }),
  view('seam', 'Two scales side by side', 'A gap of 8 mm, so that the wood can swell. Rain that blows in runs down the lath behind it and leaves at the foot of the wall.', k => {
    k.plank(1, 0, FACE, 0, 1280); k.put('Lath', new T.Matrix4().makeBasis(new T.Vector3(0, 1, 0), new T.Vector3(-1, 0, 0), new T.Vector3(0, 0, 1)), 837, 0, FACE + 162); [0, 1].forEach(b => { k.go = way([0, 0.3, [0, 36, 0]], [0.3, 0.7, [0, 0, 260]], [0.6, 1, [(b ? 1 : -1) * 260, 0, 0]]); k.scale(b, 160, FACE, true); }); k.go = undefined; for (const h of [440, 760]) k.pin(1, h, FACE + 120); return k;
  }, { slide: 'Open the seam', look: [20, 40] }),
].map(v => Object.assign(v, { labels: true, own }));

