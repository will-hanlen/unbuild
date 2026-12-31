// The face as the standard: boards that lap over each other by two steps, a peg in every hole. The eight rooms of Basalt with such joints in place of keys: node jumps/six/pegs.mjs
// 12 pegs on a meter, two rows. A peg of oak 3 kN (our guess everywhere). It gives way by 1 mm for 2 kN: a guess, tight pegs in thick boards lie between 1 and 4
import { build, hill } from '../../sets/basalt/form.js'; import { judge, look } from '../../sets/basalt/judge.js';
const pc = v => (100 * v).toFixed(0) + '%', H = hill(1, 2), run = (name, key) => { const f = build(H, key ? { key, fine: 560 } : { fine: 560 }), L = look(f); for (const l of ['presses 0', 'lifts 90']) { const r = judge(f, L, l), ok = r.rest && r.all <= 1 && r.lean <= 20; console.log(`${ok ? 'STANDS' : 'FAILS '} ${name.padEnd(34)}${l.padEnd(10)} lean ${r.lean.toFixed(1)} mm, strength ${pc(r.all)}${r.rest ? '' : ', no rest'}`); } };
const per = 12 / 5.4, peg = (k, play) => ({ play, pull: [k * per, 3 * per], slide: [k * per, 3 * per], out: [k * per, 3 * per] }); // for each key that was there
run('keys of Banyan'); for (const [k, play] of [[2, 0], [1, 0], [2, 0.3], [2, 1]]) run(`pegs, ${k} kN a mm, ${play} mm loose`, peg(k, play));
