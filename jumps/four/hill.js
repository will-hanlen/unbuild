// The two buildings that were tested. All numbers are steps of 56 cm, see form.js
const six = (a, b, c) => [a, b, c].flatMap(v => Array(6).fill(v)), doors = (a, b, c) => [[a, 0, 2, 4], [b, 6, 2, 4], [c, 12, 2, 4]];
// hall 14 m wide, 8.4 m high, garden on all of its roof
export const HILL = { inn: [10, 10, 10, 10, 9, 9, 8, 8, 8, 7, 7, 7, 6, 5, 3, 0, 0, 0], out: six(18, 16, 14), doors: doors(14, 12, 10), ties: [10], ends: [[10, 0, 12]], double: [[9, 14, 0, 6]], wedges: 4, deck: 2 };
// hall 16.3 m wide, 8.4 m high. It stands only without earth on the inner 8 steps of its roof: { ...WIDE, light: 8 } in run.mjs
export const WIDE = { inn: [12, 12, 12, 12, 11, 11, 10, 10, 10, 9, 9, 9, 8, 7, 4, 0, 0, 0], out: six(20, 18, 16), doors: doors(16, 14, 12), ties: [12, 10], ends: [[12, 0, 12]], double: [[11, 16, 0, 6]], thick: 6, foot: 8.2, wedges: 4, deck: 2 };
