// How the pieces lock, with the way they come apart: the same joints as in the big drawings
import { T } from '../../draw/base.js';
import { view } from './kit.js';
const V = (x, y, z) => new T.Vector3(x, y, z), ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); };
const locks = [view('seat', 'An arm that lies on a post', 'A post is three planks side by side. The two outer ones stop and leave a gap. The arm lies in it, on the end of the plank below, so the wood carries the weight and the pins only keep the arm from tipping. To open: push the keys out, pull the pins, lift the trough off and pull the arms out to the front. The post stays.', k => {
  for (const i of [0, 1]) { k.plank(i, 0, 0, 0, 1600); for (const s of [-1, 1]) k.plank(i, s, 0, 0, 800).plank(i, s, 0, 960, 480); k.pin(i, 680, 120).pin(i, 120, 40).pin(i, 1080, 120).pin(i, 1320, 40); }
  k.close(); const stays = k.list.length; k.pins = new Map(); k.arm(0, 1, 960, 800).arm(1, -1, 960, 800).troughs(0, 960, 240); for (const i of [0, 1]) k.pin(i, 920, 40).pin(i, 840, 40); k.close();
  for (const q of k.list.slice(stays)) { const left = V(0, 0, 0).setFromMatrixPosition(q.base).x < 400 ? -1 : 1, steps = { Key: [[0, 0.15, [0, -70, 0]], [0.15, 0.4, [left * 330, 0, 0]]], Pin: [[0.15, 0.45, [left * 260, 0, 0]]], 'Long pin': [[0.15, 0.45, [left * 260, 0, 0]]], Ring: [[0.2, 0.5, [left * 130, 0, 0]]], Trough: [[0.45, 0.75, [0, 420, 120]]], green: [[0.45, 0.75, [0, 420, 120]]], Arm: [[0.65, 1, [0, 0, 420]]] }[q.shape] ?? []; q.move = e => steps.reduce((v, [a, b, d]) => v.addScaledVector(V(...d), ease(e, a, b)), V(0, 0, 0)); }
  return k;
}, { slide: 'Open it', look: [32, 22] })];
export const views = locks.map(v => Object.assign(v, { labels: true, own: 'The pieces are drawn at their real size. The slot in the pin is not drawn. Their strength is worked out by hand.' }));
