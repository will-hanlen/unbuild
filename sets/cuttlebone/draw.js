// Buildings from the cuttlebone set, drawn from the same description that is tested (form.js)
import { people, sheet, sketch, stick } from '../../draw/sketch.js';
import { assemble, storeys } from '../../draw/assembly.js';
import { build, forms, STOREY } from './form.js';
const COLOR = { wall: ['Wall strip', 0xe0a04c], brace: ['Wall strip', 0xe0a04c], edge: ['Short strip', 0x5b8fa8], web: ['Short strip', 0x5b8fa8] }, TILE = 0xefe0c0, m = p => p.map(v => v / 1000);
// far: how high the slider lifts each storey, roof how far it lifts what lies over the walls, wide: how far walls go outward. show: which pieces
function put(form, { far = 0, roof = 0, wide = 0, show = () => true } = {}) {
  const [cx, , cz] = form.inside, groups = new Map(); let tiles = 0;
  for (const [name, { at, kind }] of Object.entries(form.plates)) {
    const c = [0, 1, 2].map(k => at.reduce((s, p) => s + p[k], 0) / at.length), s = +name.slice(1).split('.')[0]; if (!show(c, kind, s)) continue;
    const over = { wall: 0, brace: 0, ceiling: 1, edge: 2, web: 2, floor: 3, roof: 3 }[kind], go = [0, s * (far + 3 * roof) + over * roof, 0];
    if (COLOR[kind]) { const [a, b, u] = at.map(m), d = Math.hypot(c[0] - cx, c[2] - cz) || 1, k = 0.045 / 0.64, x = (i, y) => [a[0] + (b[0] - a[0]) * i, y, a[2] + (b[2] - a[2]) * i], y = [a[1] + 0.03 * (over !== 0 || s > 0), u[1] - 0.03], mid = [x(0.5, y[0]), x(0.5, y[1])]; if (over === 0) { go[0] = (c[0] - cx) / d * wide; go[2] = (c[2] - cz) / d * wide; }
      stick(...COLOR[kind], mid[0], mid[1], 0.05, 0.64 * (1 - 2 * k), { go, up: [b[0] - a[0], 0, b[2] - a[2]] }); continue; }
    tiles++; const g = groups.get(s + kind) ?? groups.set(s + kind, { go, parts: [] }).get(s + kind), q = at.map(p => [(c[0] + (p[0] - c[0]) * 0.975) / 1000, 0, (c[2] + (p[2] - c[2]) * 0.975) / 1000]), y = c[1] / 1000, on = (p, h) => [p[0], y + h, p[2]];
    g.parts.push(q.map(p => on(p, 0.03)), q.map(p => on(p, -0.03)), ...q.map((p, i) => [on(p, -0.03), on(q[(i + 1) % 5], -0.03), on(q[(i + 1) % 5], 0.03), on(p, 0.03)]));
  }
  for (const { go, parts } of groups.values()) sheet('Tile', TILE, parts, 0, { go }); return tiles;
}
// all tiles of a storey are one mesh, so the count is set by hand
const view = (id, name, text, form, how, who, o) => { let n; const v = sketch(id, name, text, () => { n = put(form(), how); people(...who); }, o), make = v.build; v.build = function () { const f = make.call(v); v.counts.Tile.n = n; return f; }; return v; };
const H = STOREY / 1000, G = 4.2, cell = (s, i, j) => [s, i * G, j * G, (i + 1) * G, (j + 1) * G], WIDE = 1.3;
// a house around a court. Every storey is smaller, and the roof below is its terrace
const house = () => {
  const on = { 0: [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [3, 1], [0, 2], [3, 2], [0, 3], [1, 3]], 1: [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]], 2: [[0, 0], [1, 0]] }, rooms = {}, open = []; for (const s in on) for (const [i, j] of on[s]) rooms[`${s}${i}${j}`] = cell(+s, i, j);
  open.push(['000', '010'], ['001', '002'], ['020', '030'], ['031', '032'], ['003', '013'], ['100', '110'], ['101', '102'], ['200', '210']); const d = (r, x, z) => open.push([r, x * G, z * G, WIDE]);
  d('010', 1.5, 1); d('020', 2.5, 1); d('001', 1, 1.5); d('002', 1, 2.5); d('031', 3, 1.5); d('032', 3, 2.5); d('013', 1.5, 3); d('032', 3.5, 3); d('013', 2, 3.5); d('030', 4, 0.5); d('120', 2.5, 1); d('110', 1.5, 1); d('120', 3, 0.5); d('102', 0.5, 3); d('101', 1, 1.5); d('210', 2, 0.5); d('200', 0.5, 1);
  return build('house', rooms, { open });
};
const built = (v, middle) => assemble(v, storeys(STOREY, 2200, middle));
export const views = [
  built(view('house', 'A house around a court', 'Sixteen units, 4.2 m wide, on three storeys. Not calculated. Not drawn: railings, stairs.', house, { far: 1.6 }, [[6.5, 6.5], [7.6, 8.2], [15, 15.5], [10.5, 2, H + 0.03, [0, 1.6, 0]], [2, 13.8, H + 0.03, [0, 1.6, 0]], [10, 2.2, 2 * H + 0.03, [0, 3.2, 0]]], { slide: 'Lift the storeys apart', look: [38, 32] }), [8400, 8400]),
  built(view('balcony', 'A high room with a balcony all round', '6.2 m wide, two storeys high, front cut away. Without the balcony the walls would sway far too much.', forms.balcony, { roof: 0.35, show: ([, , z], kind) => z < (kind === 'wall' || kind === 'edge' ? 4300 : 4000) }, [[3, 2.6], [4.3, 3.2], [1, 0.8, H + 0.03, [0, 1.05, 0]], [5.4, 2.4, H + 0.03, [0, 1.05, 0]]], { slide: 'Lift the floors', look: [18, 16], kind: 'test' }), [3100, 2100]),
  view('room', 'One room, pulled apart', 'From below: walls, ceiling tiles, short strips, and the same tiles again as the roof.', forms.room, { roof: 0.7, wide: 0.7 }, [[2.1, 2.3], [2.1, -1.6]], { slide: 'Pull the pieces apart', look: [205, 22], kind: 'test' }),
  built(view('three', 'Three rooms open to each other', 'Each 4.2 m wide, without a post where they meet.', forms.three, { roof: 1.1 }, [[2.1, 2.2], [6.3, 2], [6.4, 6.4]], { slide: 'Lift the roof', look: [215, 38], kind: 'test' }), [4200, 4200]),
  built(view('upstairs', 'A storey on top', 'The upper walls stand on the seams of the lower ones. The stair is not drawn.', forms.up, { far: 1.8 }, [[2.1, -1.6], [2.1, 5.9]], { slide: 'Lift the upper storey', look: [212, 18], kind: 'test' }), [2100, 2100]),
];
