// The three drawings beside the sections of the overview: buildings of the sets that are put together while one looks
import { assemble } from '../draw/assembly.js';
import { views as hive } from '../sets/hive/draw.js';
import d from '../sets/hive/rooms.json' with { type: 'json' };
import { views as pinecone } from '../sets/pinecone/draw.js';
import { views as cuttlebone } from '../sets/cuttlebone/draw.js';
const of = (views, id) => views.find(v => v.id === id), skin = of(pinecone, 'house');
// one side after the other: which of n parts of a circle a point lies in
const side = (x, z, n) => Math.min(n - 1, Math.floor((Math.atan2(x, -z) / (2 * Math.PI) + 0.5) * n)), man = name => name === 'man' || name === 'a person';
// the hill, storey by storey: walls, the short posts on them, floors, roofs, and then railings and people. A wall, a floor or a roof is never torn apart, so each piece goes with the middle of its wall or room
const UP = 2990, STEP = 2 * Math.hypot(d.faces[0][2][0], d.faces[0][2][2]) + d.thick, rooms = [], walls = [];
for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { const c = [STEP * q * Math.cos(Math.PI / 6), STEP * (r + q / 2)]; rooms.push(c); for (const i of [0, 1, 2]) { const a = ((30 + 60 * i) * Math.PI) / 180; walls.push([c[0] + (STEP / 2) * Math.cos(a), c[1] + (STEP / 2) * Math.sin(a)]); } }
const near = (L, p) => L.reduce((a, b) => (Math.hypot(b[0] - p.x, b[1] - p.z) < Math.hypot(a[0] - p.x, a[1] - p.z) ? b : a));
const hill = ({ name, low, mid }) => {
  if (man(name) && low < 200) return null; const k = Math.floor(low / UP), r = low - k * UP, at = (storey, part, L, n) => storey * 100 + part * 10 + (L ? side(...near(L, mid), n) : 0);
  if (name === 'Neck of a post') return at(k, 1); if (/^(Hub|Beam|Floor|Ceiling)/.test(name)) return at(k, 2, rooms, 6); if (man(name) || name === 'Railing') return at(k - 1, 4);
  return r > 2300 || (r > 1000 && r < 2100) ? at(r > 2300 ? k : k - 1, 3, rooms, 3) : at(k, 0, walls, 6);
};
// the high room: strips side by side, then a whole floor
const high = ({ name, low, mid }) => { if (man(name) && low < 1500) return null; const h = man(name) ? 3100 : mid.y - 100, k = Math.floor(h / 3200), floor = h - k * 3200 > 2200; return k * 100 + (floor ? 50 : side(mid.x - 3100, mid.z - 3100, 8)); };
export const views = [
  assemble(of(hive, 'hill'), 'hive-hill', hill),
  assemble(of(cuttlebone, 'balcony'), 'cuttlebone-balcony', high),
  // here the way apart is drawn layer by layer already. Backwards it is the way together
  { ...skin, id: 'pinecone-house', slide: ['Build it', 1], built: [1], frame: 'end', get counts() { return skin.counts; }, build() { const tick = skin.build(); return e => tick(1 - e); } },
];
