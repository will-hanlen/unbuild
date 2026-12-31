// Every piece of the house, made of its solid parts. Its weight, its drawing and what it carries all come from here, so they cannot differ. Millimeters: x long, y high, z deep
// parts: [material, size, middle]. kg/m³ below
export const HEAVY = { ply: 680, spruce: 450, larch: 590, wool: 20, glass: 2500, steel: 7850, panel: 2300, sheet: 1100, clay: 1900, earth: 1700, hemp: 950 };
const COLOR = { ply: 0xb98549, spruce: 0xd8b77c, larch: 0x9a6a42, wool: 0xe6dcc2, glass: 0x9cc4cf, steel: 0x7d858c, panel: 0x24364f, sheet: 0x565f66, clay: 0xb5643c, earth: 0xc9a27e, hemp: 0xc2a878 };
// a hollow plate: two skins of 6.5, rails of 30 around, a rib of 18, and wool. Halfway up it has slots of 48 by 22 right through, 28 cm to both sides of the middle, in a block of wood. What hangs on a wall hangs there, inside and outside. Each skin also has four round holes of 50, 28 by 14 cm from the middle, for the boards of clay
const plate = (a, b, skin = 6.5) => { const d = 80 - 2 * skin, y = b / 2, in_ = b - 60; return [['ply', [a, b, skin], [0, 0, 40 - skin / 2]], ['ply', [a, b, skin], [0, 0, skin / 2 - 40]], ['spruce', [a, 30, d], [0, y - 15, 0]], ['spruce', [a, 30, d], [0, 15 - y, 0]], ['spruce', [30, in_, d], [a / 2 - 15, 0, 0]], ['spruce', [30, in_, d], [15 - a / 2, 0, 0]], ['spruce', [a - 60, 18, d], [0, 0, 0]], ...(a > 1100 ? [-280, 280] : a > 1000 ? [] : [0]).flatMap(x => [-1, 1].map(e => ['spruce', [90, 21, d], [x, e * 19.5, 0]])), ...[-1, 1].map(e => ['wool', [a - 60, in_ / 2 - 9, d], [0, e * (in_ / 4 + 4.5), 0]])]; };
// a panel of the outer skin. The strip reaches 16 mm down behind the lip of the hooks
// a second strip stands up behind one side of the boards and reaches 2 cm behind the next panel: what the wind drives into the joint runs down on it
const skin = a => [['larch', [a, 560, 14], [0, 0, 45]], ['larch', [40, 544, 10], [a / 2, 0, 33]], ...[-1, 0, 1].map(e => ['ply', [10, 540, 160], [e * (a / 2 - 30), 0, -42]]), ['spruce', [a, 50, 35], [0, 42.5, -104]], ['wool', [a - 40, 540, 125], [0, 0, -24.5]], ['wool', [a - 40, 240, 35], [0, -150, -104]], ['wool', [a - 40, 200, 35], [0, 170, -104]]];
const X = 1140; // a quarter of the grid: outer skin, rafters, shingles
export const KIT = {
  // frame
  Plate: { does: 'walls, bands, floors, furniture', parts: plate(1120, 560) },
  'Half plate': { does: 'the same, half as long', parts: plate(560, 560) },
  Shelf: { does: 'ties two jambs together, and is a shelf', parts: plate(1040, 560) },
  'Step plate': { does: 'a wall that stands on a lid: a step of 4 by 8 cm along one short edge', parts: plate(1120, 560), step: 'short' },
  'Long step plate': { does: 'the same, with the step along a long edge: under a band, and at the foot of a window', parts: plate(1120, 560), step: 'long' },
  'Half step plate': { does: 'the same, half as long', parts: plate(560, 560), step: 'long' },
  'Gable plate': { drawn: '126 × 51 × 8', does: 'closes the end of the roof. Its slanted side has the slope of the roof', parts: plate(1120, 560), slant: true },
  // ground
  'Ground screw': { does: 'holds the house down in a storm. Turned 1.6 m into the ground at the corners of the trunks. The only steel in the frame. In firm clay it must be 2.1 m long', parts: [['steel', [76, 1600, 8.5], [0, 0, 0]], ['steel', [100, 8, 100], [0, 804, 0]]], bought: true },
  Sill: { does: 'lies on the screws, keeps the plates off the wet ground', parts: [['larch', [1100, 90, 140], [0, 0, 0]]] },
  // floors and roof
  Joist: { does: 'carries floors, and as a rafter the roof', parts: [['spruce', [3440, 45, 45], [0, 97.5, 0]], ['spruce', [3350, 45, 45], [0, -97.5, 0]], ['ply', [3360, 150, 8], [0, 0, 0]], ['ply', [100, 45, 75], [1670, 97.5, 0]], ['ply', [100, 45, 75], [-1670, 97.5, 0]]] },
  'Floor board': { does: 'covers the keys on a band, level with the floor', parts: [['spruce', [1040, 20, 560], [0, 12.5, 0]], ...[-1, 0, 1].map(k => ['spruce', [40, 25, 560], [k * 480, -10, 0]])] },
  Threshold: { drawn: '112 × 7.8 × 4.5', sawn: true, does: 'closes the gap between a floor and a band, and above and below a door', parts: [['spruce', [1120, 45, 78], [0, 0, 0]]] },
  'Wool mat': { does: 'lies on the top floor and keeps the warmth in', parts: [['wool', [1120, 200, 560], [0, 0, 0]]] },
  'Roof sheet': { drawn: '344 × 130 × 0', sawn: true, does: 'a second skin under the shingles, for what the wind drives in', parts: [['sheet', [1300, 0.5, 3440], [0, 0, 0]]], bought: true },
  Shingle: { drawn: '114 × 48 × 2', sawn: true, does: 'one course of the roof from rafter to rafter. Lies on the course below', parts: [['larch', [1140, 18, 480], [0, 0, 0]], ['larch', [1140, 20, 35], [0, -19, 200]]] },
  Saddle: { drawn: '42 × 15 × 2', does: 'covers the joint between two shingles and holds both of them down, and the edges of the sun panels. Two legs reach down beside the rafter, a peg goes through them under its upper edge', parts: [['larch', [150, 15, 420], [0, 0, 0]], ['ply', [18, 175, 40], [32, -95, 0]], ['ply', [18, 175, 40], [-32, -95, 0]]] },
  Rope: { drawn: '60 × 2.6 × 2.3', sawn: true, does: 'hemp, 12 mm, a loop of 2.4 m. Also ties pipes to a wall. Goes over a rafter and through a slot of the wall below it. A peg in the loop twists it tight', parts: [[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([y, z]) => ['hemp', [600, 12, 9], [0, y, z]]), bought: true },
  // outer skin
  'Skin panel': { drawn: '114 × 56 × 17.4', does: 'boards outside, three ribs and wool behind. A strip across the ribs hangs behind the lips of the hooks. Lifted by 16 mm it swings out like a door and comes off alone', parts: skin(X) },
  'Half skin panel': { drawn: '60 × 56 × 17.4', does: 'the same at a corner', parts: skin(600) },
  Hook: { drawn: '20 × 6 × 5', does: 'holds the skin on the wall in a storm. Goes through a slot of a plate upright, and is turned a quarter. The strip of the panel then lies in it, so it cannot turn back', parts: [['spruce', [200, 35, 36], [0, -12.5, -6]], ['ply', [200, 60, 12], [0, 0, 18]], ['ply', [20, 20, 80], [0, -12.5, -64]], ['ply', [20, 46, 25], [0, -12.5, -116.5]]] },
  'Gable skin': { drawn: '126 × 51 × 18', does: 'the same for the slanted end of the roof', parts: [['larch', [1120, 560, 14], [0, 0, 45]], ['wool', [1120, 540, 160], [0, 0, -42]], ['ply', [10, 540, 160], [540, 0, -42]], ['ply', [10, 270, 160], [0, -135, -42]], ['spruce', [560, 50, 35], [280, 42.5, -104]]], slant: true },
  'Trim board': { drawn: '112 × 20 × 2', sawn: true, does: 'closes the skin at the corners of the house, at the slanted ends of the roof, and around windows and doors', parts: [['larch', [1120, 200, 20], [0, 0, 0]]] },
  // toward the rooms. A disc of plywood is cast into the back, with a neck and a head: a mushroom. The long edges leave room for the slots of the plate
  'Clay board': { drawn: '55 × 27 × 3.5', sawn: true, does: 'keeps fire off the wood for half an hour, on every wall of a room. The wooden mushroom in its back goes into a round hole of the plate, the board drops 13 mm and hangs. Works upright and lying. Sawn shorter in corners. The joints are filled with damp clay, water opens them again', parts: [['earth', [548, 228, 35], [0, 0, 0]], ...[-1, 1].flatMap(a => [-1, 1].map(b => ['earth', [244, 20, 35], [a * 152, b * 124, 0]])), ['ply', [120, 120, 9], [0, 0, -13.1]], ['ply', [24, 24, 11], [0, 0, -23]], ['ply', [48, 48, 12], [0, 0, -34]]] },
  Window: { does: 'two panes of 3 mm, opens outward', parts: [['spruce', [560, 40, 60], [0, 260, 0]], ['spruce', [560, 40, 60], [0, -260, 0]], ['spruce', [40, 480, 60], [260, 0, 0]], ['spruce', [40, 480, 60], [-260, 0, 0]], ['glass', [480, 480, 3], [0, 0, 9]], ['glass', [480, 480, 3], [0, 0, -9]]] },
  'Half door': { does: 'two of them make a door, one above a wall is the way out in a fire', parts: [['spruce', [1110, 1055, 4], [0, 0, 28]], ['spruce', [1110, 1055, 4], [0, 0, -28]], ['spruce', [1110, 30, 52], [0, 512, 0]], ['spruce', [1110, 30, 52], [0, -512, 0]], ['spruce', [30, 995, 52], [540, 0, 0]], ['spruce', [30, 995, 52], [-540, 0, 0]], ['wool', [1050, 995, 52], [0, 0, 0]]] },
  // stairs
  Stringer: { does: 'half of one side of a stair. Two meet on an upright plate', parts: [['ply', [2370, 210, 24], [0, 0, 0]]] },
  Tread: { does: 'one step', parts: [['spruce', [860, 40, 250], [0, 0, 0]]] },
  Railing: { does: 'at every edge where somebody could fall. Gaps of 9 cm at most', parts: [['spruce', [1120, 40, 70], [0, 470, 0]], ['spruce', [1120, 40, 40], [0, -400, 0]], ...Array.from({ length: 10 }, (_, k) => ['spruce', [25, 830, 25], [-540 + k * 120, 35, 0]])] },
  // water and sun
  Gutter: { does: 'takes the rain from the roof', parts: [['larch', [X, 18, 150], [0, 0, 0]], ['larch', [X, 90, 18], [0, 54, 66]], ['larch', [X, 90, 18], [0, 54, -66]]] },
  Barrel: { does: 'holds 220 liters of rain, stands on the ground', parts: [['sheet', [580, 930, 5], [0, 0, 0]], ['sheet', [580, 930, 5], [0, 0, 200]], ['sheet', [580, 5, 580], [0, 0, 100]]], kg: 8.5, bought: true },
  'Solar panel': { does: '100 watts. Lies on the shingles in place of nothing', parts: [], size: [1050, 30, 540], kg: 6.6, bought: true },
  // living in it
  Brick: { drawn: '24 × 11.5 × 7.1', sawn: true, does: 'a stove that stays warm all night. Bedded in clay, which water opens again', parts: [['clay', [240, 71, 115], [0, 0, 0]]] },
  Flue: { does: 'takes the smoke up inside a trunk, with at least 9 cm of air to the wood. Two steel pipes, mineral wool between', parts: [['steel', [220, 560, 1], [0, 0, 110]], ['steel', [220, 560, 1], [0, 0, -110]], ['steel', [1, 560, 220], [110, 0, 0]], ['steel', [1, 560, 220], [-110, 0, 0]], ['steel', [150, 560, 1], [0, 0, 75]], ['steel', [150, 560, 1], [0, 0, -75]], ['steel', [1, 560, 150], [75, 0, 0]], ['steel', [1, 560, 150], [-75, 0, 0]]], round: Math.PI / 4, bought: true },
  'Flue collar': { does: 'lets the flue through the roof, in place of a shingle', parts: [['steel', [1140, 0.7, 860], [0, 0, 0]]], bought: true },
  Tub: { does: 'a sink, a wash basin, the floor of a shower, or the inside of a dry toilet', parts: [['steel', [520, 0.8, 520], [0, -100, 0]], ...[-1, 1].flatMap(e => [['steel', [520, 200, 0.8], [0, 0, e * 260]], ['steel', [0.8, 200, 520], [e * 260, 0, 0]]])], bought: true },
  Pipe: { does: 'takes rain from the gutter to the barrels, and used water down inside a trunk', parts: [['sheet', [1120, 75, 3], [0, 0, 36]], ['sheet', [1120, 75, 3], [0, 0, -36]], ['sheet', [1120, 3, 69], [0, 36, 0]], ['sheet', [1120, 3, 69], [0, -36, 0]]], bought: true },
  Peg: { does: 'holds a saddle under its rafter, and twists a rope tight', parts: [['ply', [20, 40, 120], [0, 0, 0]]] },
};
for (const [name, k] of Object.entries(KIT)) { const vol = k.parts.map(([m, [a, b, c]]) => HEAVY[m] * a * b * c * 1e-9), all = vol.reduce((a, b) => a + b, 0); k.kg ??= all * (k.slant ? 0.56 : 1) * (k.round ?? 1); k.size ??= [0, 1, 2].map(q => Math.max(...k.parts.map(p => p[2][q] + p[1][q] / 2)) - Math.min(...k.parts.map(p => p[2][q] - p[1][q] / 2))); k.name = name; }
// how a piece is drawn when it is seen alone: solids in cm for draw/piece.js
export const solids = k => k.parts.map(([m, [a, b, c], [x, y, z]]) => ({ in: 'z', p: [[x - a / 2, y - b / 2], [x + a / 2, y - b / 2], [x + a / 2, y + b / 2], [x - a / 2, y + b / 2]].map(p => p.map(v => v / 10)), from: (z - c / 2 + 1000) / 10, to: (z + c / 2 + 1000) / 10, color: COLOR[m] }));
// the list on the page and in pieces.json: node tools/pieces.mjs writes it
const say = { ply: 'birch plywood', spruce: 'spruce', larch: 'larch', wool: 'sheep wool', glass: 'glass', steel: 'steel', panel: 'glass and silicon', sheet: 'plastic', clay: 'clay', earth: 'clay with hemp fibers', hemp: 'hemp' }, dm = v => String(Math.round(v / 10 * 10) / 10);
export const cards = extra => { const own = Object.values(KIT).map(k => { const L = k.size.reduce((a, b) => Math.max(a, b)), size = [...k.size].sort((a, b) => b - a).map(v => dm(v)).join(' × '), kg = k.kg < 0.1 ? '0.03' : k.kg.toFixed(1), draw = k.slant ? slanted(k) : k.parts.length ? solids(k) : [{ in: 'z', p: [[0, 0], [105, 0], [105, 54], [0, 54]], to: 3, color: COLOR.panel }];
  return { name: k.name, size, kg, wood: [...new Set(k.parts.map(p => say[p[0]]))].join(', ') || say.panel, note: k.does + (k.bought ? '. Bought, not made' : ''), ...(k.drawn && { drawn: k.drawn }), ...(k.sawn && { sawn: true }), // sawn: may also be used shorter, never longer
   ...(L >= 1000 && { long: Math.round(L / 10) }), color: k.parts.length ? COLOR[k.parts[0][0]] : COLOR.panel, draw }; }); const [plate, half, ...rest] = own; return [plate, half, ...extra.filter(p => p.name === 'Key'), ...rest, ...extra.filter(p => !KIT[p.name] && p.name !== 'Key')]; };
// a triangle: two skins and three rails, or boards and wool
const slanted = k => k.parts.filter(p => p[1][0] > 1000 && p[1][1] > 400).map(([m, [a, b, c], [, , z]]) => ({ in: 'z', p: [[0, 0], [a / 10, 0], [a / 10, b / 10]], from: (z - c / 2 + 1000) / 10, to: (z + c / 2 + 1000) / 10, color: COLOR[m] }));
