// Buildings of the sets that are put together while one looks, for the sections of the overview. The word in the address: set-view
import { assemble } from '../draw/assembly.js';
import { views as hive } from '../sets/hive/draw.js';
import d from '../sets/hive/rooms.json' with { type: 'json' };
// one side after the other: which of n parts of a circle a point lies in
const side = (x, z, n) => Math.min(n - 1, Math.floor((Math.atan2(x, -z) / (2 * Math.PI) + 0.5) * n)), man = name => name === 'man' || name === 'a person';
const UP = 2990, STEP = 2 * Math.hypot(d.faces[0][2][0], d.faces[0][2][2]) + d.thick, rooms = [];
for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { const c = [STEP * q * Math.cos(Math.PI / 6), STEP * (r + q / 2)]; rooms.push(c); }
const near = (L, p) => L.reduce((a, b) => (Math.hypot(b[0] - p.x, b[1] - p.z) < Math.hypot(a[0] - p.x, a[1] - p.z) ? b : a));
// all that stands on one floor comes at once, because walls, railings and the roofs beside them reach into each other. A floor comes in six parts
const hill = ({ name, low, mid }) => {
  if (man(name) && low < 200) return null; const k = Math.floor(low / UP), r = low - k * UP;
  if (name === 'Neck of a post') return k * 100 + 10; if (/^(Hub|Beam|Floor|Ceiling)/.test(name)) return k * 100 + 20 + side(...near(rooms, mid), 6); return (k && r > 2300 ? k + 1 : k) * 100;
};
export const views = [
  assemble(hive.find(v => v.id === 'hill'), 'hive-hill', hill),
];
