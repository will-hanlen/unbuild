// Is tools/through.mjs right? Small made-up cases: these must hit, those must not. node tools/through.mjs prove
import { T } from '../draw/base.js'; import { join, lift, slab, view } from '../draw/cut.js'; import { box, band, sheet, sketch, stick } from '../draw/sketch.js'; import { L, locks, part, box as mm } from '../draw/lock.js'; import { conePin, wholeBlock } from '../sets/barnacle/joint.js';
const S = draw => sketch('', '', '', draw, { slide: 'x' }), RED = 0xff0000, rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], still = () => new T.Matrix4().makeTranslation(0, 500, 0);
// shapes in mm, each with its way
const C = (list, o) => view('', '', '', () => ({ geo: Object.fromEntries(list.map(([g], i) => [i, g])), list: list.map(([, move], i) => ({ shape: i, name: 'piece ' + i, color: RED, base: still(), move })) }), { slide: 'x', floor: false, ...o });
const lock = (...parts) => locks([], [L('', '', [], '', () => parts)])[0];
const ring = () => slab([rect(-100, -100, 200, 200), rect(-30, -30, 60, 60)], -20, 20), peg = () => slab([rect(-28, -28, 56, 56)], -100, 100);
// a groove that is narrow at its mouth, and a tongue with a thick head in it
const groove = () => slab([[[-100, 0], [-100, -100], [100, -100], [100, 0], [20, 0], [20, -20], [50, -20], [50, -60], [-50, -60], [-50, -20], [-20, -20], [-20, 0]]], 0, 300), tongue = () => slab([[[-17, 60], [-17, -23], [-47, -23], [-47, -57], [47, -57], [47, -23], [17, -23], [17, 60]]], 0, 300);
const board = (at, o) => box('Board', RED, at, [1, 0.5, 0.02], o), cone = d => C([[join([wholeBlock(-1)])], [conePin(), e => lift(d * e, 0, 0)]]);
// a cloth 4 mm thick that runs up at a slant, and beside it a wedge that is wider at its upper end. As in sets/batwing/locks.js, where the corner stands 3 mm in the cloth from the beginning
const cloth = () => slab([[[26, 424], [70, 300], [74, 300], [30, 424]]], 0, 640).rotateX(-Math.PI / 2).scale(1, 1, -1), wedge = (z, x = 0) => slab([[[24 + x, 0], [44 + x, 0], [68 + x, 240], [24 + x, 240]]], z, z + 40);
// a block joined from two halves, and a blade 6 mm thick in front of the seam between them
const halves = () => join([slab([rect(-100, 0, 200, 60)], 0, 100), slab([rect(-100, -60, 200, 60)], 0, 100)]), blade = () => slab([rect(-50, -3, 100, 6)], 101, 200);
// a small block runs to a corner and back at a right angle. The corner lies between two steps of the check, at 64.5 of 128. path(e) -> how far along each of the two legs
const corner = (x, y) => e => { const t = e * 128 - 64.5; return lift(t < 0 ? x * t : 0, t > 0 ? y * t : 0, 0); }, block = (x, y, s = 10) => slab([rect(x - s, y - s, 2 * s, 2 * s)], 0, 40), within1 = e => Math.min(1, Math.max(0, e * 128 - 64));
export const HIT = {
  'a block touches another only at the corner of its way, between two steps': C([[block(12, -12)], [block(0, 0), corner(200, 200)]]),
  'two blocks at different speeds meet beside the straight line, between two steps': C([[block(-75, 0), e => lift(300 * within1(e) ** 2, 0, 0)], [block(0, -150), e => lift(0, 300 * within1(e), 0)]]),
  'a blade goes into a joined block, exactly along the seam': C([[halves()], [blade(), e => lift(0, 0, -50 * e)]]),
  'the corner of a wedge moves 3 mm into a thin cloth': C([[cloth()], [wedge(276, -8), e => lift(8 * e, 0, 0)]]),
  'a thin board jumps over another in a fiftieth of a second': S(() => { board([0, 1, 0]); board([0, 1, 1], { go: [0, 0, -2], when: [0.5, 0.503] }); }),
  'two sheets of cloth, 2 mm thick, go through each other': S(() => { const q = z => [[[0, 1, z], [1, 1, z], [1, 2, z], [0, 2, z]]]; sheet('Cloth', RED, q(0), 0.002); sheet('Cloth', RED, q(0.5), 0.002, { go: [0, 0, -1] }); }),
  'a slanted stick meets another': S(() => { stick('Stick', RED, [0, 1, 0], [1, 2, 0], 0.05, 0.05); stick('Stick', RED, [0, 2, 0.5], [1, 1, 0.5], 0.05, 0.05, { go: [0, 0, -1] }); }),
  'a peg goes sideways in its hole': C([[ring()], [peg(), e => lift(40 * e, 0, 0)]]),
  'a tongue goes up out of a groove that is narrow at its mouth': C([[groove()], [tongue(), e => lift(0, 300 * e, 0)]]),
  'a pin leaves a hole that is not drawn and goes on into the next board': S(() => { box('Pin', RED, [0, 1, 0], [0.02, 0.02, 0.1], { go: [0, 0, 0.5] }); board([0, 1, 0]); board([0, 1, 0.3]); }),
  'a beam lies 1 cm too deep and sinks another 8 mm': S(() => { board([0, 1, 0]); box('Beam', RED, [0, 1.29, 0], [0.5, 0.1, 0.1], { go: [0, -0.008, 0] }); }),
  'a lever turns through a post': lock(part('Lever', [mm(0, 400, 0, 20, -10, 10)], [[0, 1, [0, 0, 0], 180, [0, 0]]]), part('Post', [mm(-20, 20, -100, 100, 200, 240), mm(-20, 20, -100, 100, -240, -200)])),
  'a piece sinks into the ground': S(() => box('Post', RED, [0, 0.5, 0], [0.1, 1, 0.1], { go: [0, -0.1, 0] })),
  'a band is pulled through a post': S(() => { band('Band', [[-1, 1, 0.5], [0, 1.2, 0.5], [1, 1, 0.5]], 0.02, { go: [0, 0, -1] }); box('Post', RED, [0, 1, 0], [0.1, 2, 0.1]); }),
  'a cone is pushed the wrong way': cone(20),
  'a piece grows into another': view('', '', '', e => ({ geo: { a: slab([rect(0, 0, 100, 100)], 0, 50), b: slab([rect(120, 0, 100 - 60 * -e, 100).map(([x, y]) => [x - 60 * e, y])], 0, 50) }, list: ['a', 'b'].map(k => ({ shape: k, name: k, color: RED, base: still() })) }), { slide: 'x', fresh: true }),
};
export const FREE = {
  'a block goes around another, its corner between two steps': C([[block(-50, 50)], [block(0, 0), corner(200, 200)]]),
  'a wedge goes up, its corner 3 mm in a thin cloth from the beginning': C([[cloth()], [wedge(276), e => lift(0, 300 * e, 0)]]),
  'the corner of a wedge moves 1 mm into a thin cloth': C([[cloth()], [wedge(276, -8), e => lift(5.4 * e, 0, 0)]]),
  'slanted sticks pass, although the boxes around them meet': S(() => { stick('Stick', RED, [0, 1, 0], [1, 2, 0], 0.05, 0.05); stick('Stick', RED, [0.2, 1, 0.5], [1.2, 2, 0.5], 0.05, 0.05, { go: [0, 0, -1] }); }),
  'a peg goes straight out of its hole': C([[ring()], [peg(), e => lift(0, 0, 400 * e)]]),
  'a peg goes straight through a ring that it was not in': C([[ring()], [peg().translate(0, 0, 300), e => lift(0, 0, -600 * e)]]),
  'a peg slides in the corner of two boards that only touch': C([[join([slab([rect(0, 0, 100, 10)], 0, 100), slab([rect(0, 10, 10, 90)], 0, 100)])], [slab([rect(12, 12, 30, 30)], 20, 60), e => lift(0, 200 * e, 0)]]),
  'the same with boxes': C([[join([new T.BoxGeometry(100, 10, 100), new T.BoxGeometry(10, 90, 100).translate(-45, 50, 0)])], [new T.BoxGeometry(30, 30, 30).translate(-20, 25, 0), e => lift(0, 200 * e, 0)]]),
  'a tongue slides along its groove': C([[groove()], [tongue(), e => lift(0, 0, 400 * e)]]),
  'a pin is pulled out of a hole that is not drawn': S(() => { box('Pin', RED, [0, 1, 0], [0.02, 0.02, 0.1], { go: [0, 0, 0.5] }); board([0, 1, 0]); }),
  'two halved beams, notches not drawn, are lifted off each other': S(() => { box('Beam', RED, [0, 1, 0], [1, 0.1, 0.05]); box('Beam', RED, [0, 1, 0], [0.05, 0.1, 1], { go: [0, 1, 0] }); }),
  'a board slides along another, 3 mm too deep': S(() => { board([0, 1, 0]); board([0, 1, 0.017], { go: [0.9, 0, 0] }); }),
  'a lever turns the free way': lock(part('Lever', [mm(0, 400, 0, 20, -10, 10)], [[0, 1, [0, 0, 0], 60, [0, 0]]]), part('Post', [mm(-20, 20, -100, 100, 200, 240)])),
  'what moves together stays together': S(() => { board([0, 1, 0], { go: [0, 1, 0] }); box('Beam', RED, [0, 1.1, 0], [0.5, 0.1, 0.1], { go: [0, 1, 0] }); }),
  'two pieces change places, one after the other': S(() => { board([0, 1, 0], { go: [0, 1, 0], when: [0, 0.5] }); board([0, 1, 1], { go: [0, 0, -1], when: [0.5, 1] }); }),
  'a cone is pulled back': cone(-120),
};
// each case in ten positions, the whole turned around an upright line: the answer must not change
export async function prove(through, turnAll = () => {}) {
  const wrong = [], turns = [0, 7, 30, 45, 61, 90, 118, 180, 233, 301]; for (const deg of turns) { turnAll(deg);
    for (const [name, v] of Object.entries(HIT)) if (!through(v).length) wrong.push(`through: not seen, turned by ${deg}: ${name}`);
    for (const [name, v] of Object.entries(FREE)) { const h = through(v)[0]; if (h) wrong.push(`through: should be free, turned by ${deg}: ${name}, ${h.a} and ${h.b}, ${h.deep.toFixed(1)} mm at ${h.at.toFixed(2)}`); } }
  turnAll(0); return { wrong, n: Object.keys(HIT).length + Object.keys(FREE).length, turns: turns.length };
}
