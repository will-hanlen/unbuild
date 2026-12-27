// Buildings from the coral set, drawn from the same description that is tested (form.js)
import { assemble, man, side } from '../../draw/assembly.js';
import { box, people, sketch } from '../../draw/sketch.js';
import { boxes, CELL } from './form.js';
const C = CELL / 1000, LONG = ['Long box', 0xe0a04c], SHORT = ['Short box', 0xb98549];
// lift: how high the slider takes each layer. show: which boxes
function put(o, { lift = 0, by = 0, show = () => true } = {}) { const N = (o.N ?? 13) / 2; for (const b of boxes(o)) if (show(b)) { const mid = b.at.map((v, k) => (v + b.size[k] / 2) * C); box(...(Math.max(...b.size) > 1 ? LONG : SHORT), mid, b.size.map(v => v * C - 0.012), { go: [(mid[0] - N * C) * by, b.at[1] * lift, (mid[2] - N * C) * by] }); } }
export const views = [
  // laid like bricks, one layer after the other
  assemble(sketch('up', 'Two storeys', 'The stair and its hole are not drawn.', () => { put({ storeys: 2 }, { lift: 0.12 }); people([2.6, -1.4], [6.4, 2]); }, { slide: 'Lift the layers', look: [205, 20], kind: 'test' }), ({ name, mid }) => (man(name) ? null : Math.floor(mid.y / 400))),
  sketch('inside', 'A look inside', '4.4 m wide, 2.4 m high. The front is left out.', () => { put({}, { show: b => b.at[2] > 0 }); people([2.2, 2.6], [3.4, 1.8]); }, { look: [195, 12], kind: 'test' }),
  sketch('room', 'One room, pulled apart', 'No seam runs through two layers.', () => { put({}, { lift: 0.25, by: 0.45 }); people([2.6, -1.6]); }, { slide: 'Pull the boxes apart', look: [215, 24], kind: 'test' }),
];
