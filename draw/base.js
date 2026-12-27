// What every drawing is made with. No screen is needed here, so the tests can build all drawings in node.
// One drawing is built at a time, into G. Its unit is 38.1 mm (`UNIT`), a leftover of our first kit
import * as T from '../lib/three.js';
import { edges } from './edges.js';
export { T };
export const UNIT = 38.1;
export let G = new T.Group();
export const begin = () => (G = new T.Group());
const mats = {};
export const mat = c => (mats[c] ??= new T.MeshLambertMaterial({ color: c }));
export const line = new T.LineBasicMaterial({ color: 0x2b2a26, transparent: true, opacity: 0.55 });
export const ground = (y = 0) => { const m = new T.Mesh(new T.CircleGeometry(4000, 64).rotateX(-Math.PI / 2), mat(0x1d5066)); m.position.y = y; m.userData.ground = true; G.add(m); return m; };
// a person of 175 cm, for size
export function person(x, z, y = 0) {
  const body = new T.Mesh(new T.CapsuleGeometry(4.6, 27, 3, 10), mat(0xf2d9c0)), head = new T.Mesh(new T.SphereGeometry(3, 10, 8), mat(0xf2d9c0));
  body.scale.set(0.8, 1, 0.55); body.position.set(x, y + 18.4, z); head.position.set(x, y + 41.2, z); body.userData.piece = head.userData.piece = { name: 'a person', piece: `person ${x} ${z} ${y}` }; G.add(body, head); return [body, head];
}
// a straight piece between two points, w wide and d deep
export function bar({ from, to, w, d, color }) {
  const a = new T.Vector3(...from), b = new T.Vector3(...to), x = b.clone().sub(a), L = x.length(); x.normalize();
  const z = new T.Vector3().crossVectors(x, new T.Vector3(0, 1, 0)).normalize(), y = new T.Vector3().crossVectors(z, x), g = new T.BoxGeometry(L, d, w), m = new T.Mesh(g, mat(color));
  m.add(new T.LineSegments(edges(g, 12), line)); m.position.copy(a.add(b).multiplyScalar(0.5)); m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); G.add(m); return m;
}
// from which side a drawing is seen: [degrees around, degrees up]
export const from = ([a, h]) => { const [x, y] = [a, h].map(v => (v * Math.PI) / 180); return [Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y)]; };
