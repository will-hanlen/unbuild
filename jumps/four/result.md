# Jump four: a round hall in a hollow hill

All of this is calculated or guessed on a computer. Nothing was built.

## The answer
| Question | Answer |
|---|---|
| The idea | **Fins.** 16 hollow walls stand around the hall like the spokes of a wheel. Higher up each one reaches further in, brick by brick, until all 16 press against each other around a skylight |
| Why no long beam is needed | The roof pushes the fins outward, the rooms that lean inward push back. The two nearly cancel |
| How big | Hall **14.0 m wide, 8.4 m high** in the middle, 9.5 m wide where the roof begins. Three storeys of rooms and gardens around it, 23 m over all |
| What the roof carries | A garden, 350 kg/m² of wet soil, as on every terrace |
| Does it stand? | Yes, in every storm and snow, with at most 89% of the strength |
| Wider | 16.3 m fails with a garden on all of its roof (115%). Without soil on the inner 11.8 m of the roof it stands (95%) |

`side.svg` shows a cut through it.

## Nine candidates
Hand sums: `node jumps/four/sums.mjs`. All for a hall 16 m wide. With safety: a garden 7.9 kN/m², a light roof with snow 2.6.

| | Candidate | The sum | |
|---|---|---|---|
| 1 | Rings of beams, each on the middles of the ring below (hogan) | 12 sides: 50 layers, 137 kNm in a beam of 4.1 m, with a light roof 45. 6 sides: 12 layers, but beams of 8 m | dead |
| 2 | Flat wheel of the banyan's bands | bends with 95 kNm a meter: 13 keys a meter, 5 to 6 fit | dead |
| 3 | Dome of short planks, each held by the middle of its neighbors (lamella) | garden: 142% on a calm day. Light roof: 47%, but the ring at its foot is pulled with 62 kN, 9 keys at every joint | only as a light roof |
| 4 | Dome of one layer of plates | pressed with half of what it holds, but snaps inward at about 10 kN/m², a garden brings 7.9 | too close |
| 5 | Arms that reach in and do not touch | 243 kNm at the rim, two walls a storey high hold 146 | dead |
| 6 | **Fins that touch at the top** | one carries about 360 kN straight down, and pushes with 20 to 40 | **tested** |
| 7 | The same with bundles of sticks and hinges | 11 sticks a leg, slanted struts in every bay, a knot nobody has drawn | second best, lighter |
| 8 | Bowl that hangs from a ring | 12 keys a meter, the ring is pressed with 670 kN | dead |
| 9 | Stepped dome of one ring on the next, no fins | each step turns the wall with 18 kNm a meter, its weight holds 9 | dead |

## The pieces
| Piece | Size | Weight | Where |
|---|---|---|---|
| Plate of the banyan | 56 x 112 x 8 cm | 9.9 kg | all of the fins. Its half, 56 x 56 cm, at every second end |
| Ring plates | 56 cm by 66 to 109 cm | up to 9.7 kg | from fin to fin, standing and lying. Each radius has its own length: 15 sizes, some with a slanted end |
| Wedge plates, two | 112 cm long, narrow at one end | 3.8 and 10.4 kg | flat on top, in the gaps around the skylight |
| Key | that of the banyan | | |

- **Kinds:** 19 sizes of plate and one key. 60% of all plates are the banyan's, with its halves 83%.
- **A fin:** two walls 56 cm apart, with plates across at every end. It is 4.5 m deep and has a door of 1.1 x 2.2 m in every storey.
- **Two plates side by side** where most weight goes down: the front of the lowest storey.
- **Rooms:** 16 on every storey, 4.5 m deep. On the ground 2.2 m wide at the hall and 3.9 at the garden, on top 1.3 and 3.1. Open to the hall over their whole width, 2.8 m high. Upstairs they need a railing there.
- **Edges that meet at a slant** need a slanted strip, 11 degrees, one kind. It is not counted above.

## Next to the banyan
| | Hollow hill, hall 14 m | The same, 16.3 m, inner roof light | Banyan, three storeys ([[F43]]) | Limit |
|---|---|---|---|---|
| Lean of a storey | 7.4 mm | 8.3 mm | 9.5 mm | 20 |
| Roof of the hall sinks | 22 mm | 22 mm | | 39 |
| Most strength used | 89%, plywood | 95%, edges | 97% | 100% |
| Keys | 76% | 78% | | 100% |
| Wood on a square meter of floor, gardens counted | 51 kg | 47 kg | 50 kg | |
| Wood on a square meter of hall roof | 65 kg | 58 kg | | |
| Plates on a square meter of floor | 6.4 | 5.8 | 5.5 | |
| Floor lost to walls | about 18% | about 16% | about 7% | |

- **No wood is saved.** The hall costs as much wood a square meter as rooms do.
- 832 m² of floor and garden, and 154 m² of hall on the ground, which are not counted.
- The limit for the roof is 1/300 of 11.8 m, set before the first run for the wider hall. The smaller hall also keeps 1/300 of its own 9.5 m: 32 mm.

**Where the push goes, snow all over:** a fin stands with 348 kN, 8.7 m from the middle, its foot reaches from 7.0 to 11.5 m. It pushes outward with 27 kN, 8% of its weight: the ground holds that by friction, **a pulled ring at the foot is not needed**. Around the skylight the walls press with 33 kN and the wedge plates with 41.

## Trying to break it
Hall 14 m, garden on the roof. Bold: over a limit.

| | Lean | Roof sinks | Keys | Edges pressed | Plywood |
|---|---|---|---|---|---|
| Every storm and snow, wind from 32 sides | 8.6 mm | 23 mm | 78% | 88% | 92% |
| Joints 0.4 times as stiff | 15.3 | **42** | 83% | 89% | **105%** |
| 0.1 mm of play in every key | 8.9 | 28 | 90% | 87% | 97% |
| Soil gone on one half | 5.5 | 18 | 63% | 76% | 77% |
| No soil, storm that lifts | 5.4 | 3 | 70% | 22% | 36% |
| No soil, no floors, storm that lifts | 5.6 | 2 | 73% | 17% | 38%, feet 48% |
| Finer nets, snow | 1.9 | 19 | 66% | 84% | 85% |
| One plate gone, weather without safety | moves 19, limit 40 | | 76% | 74% | 67% |
| One fin alone, before the skylight closes, own weight only | 0.7 | 5 | 22% | 28% | 28% |

The first two lines are from 30 December, with a rib in every plate ([[F54]]) and the mended program ([[F53]]). The others and the tables above are older.

- **One plate gone:** each of the 210 different ones in snow, no one fails. The worst 19 of them in two storms too. Where two lie side by side, one goes.
- It never falls, not even without soil. But then the feet must hold it down, with about 24 kN on a meter.
- 16.3 m with a garden on all of its roof: the keys at the lower edge of the skylight are pulled apart, 103 to 115%. More fins, a deeper rim, more double plates did not cure it.

## What was changed on the way
The limits stayed.
1. Without the wedge plates the rim of the skylight had 200% of what it holds. Flat plates on top halved that.
2. At the front of the lowest storey 190% came together in one corner. Cured by the smaller hall, cross plates that stand above each other, and double plates there.
3. Outer rings with one row of lying plates were pulled off by suction, 142%. Now they have two rows.
4. **First runs were wrong:** short edges were held at one point only, so ring plates turned freely. Now at two points.

## How it was calculated
- The quick look of the project, its storms, snow, safety, key and rules for keys and edges, with corners at any angle. `form.js` the building, `hill.js` its numbers, `judge.js` counts, `run.mjs` runs.
- Most runs take one half of the building, cut along the wind. Storms along a fin were run with the whole: the same within 3 points.
- Floors lie from fin to fin. Outer walls give their wind to the ring above and the fins below.

## Not solved
- **Hands.** Inside a fin are 48 cm. One reaches the keys from the rooms, but to drive one out somebody must squeeze in, or open a plate first.
- **Double plates:** how two plates side by side share the weight and the keys is not drawn.
- **Floors:** joists have a different length every 56 cm. They are not counted, as for the banyan.
- **Building it:** a fin holds itself while it reaches in, so no tower is needed under the roof. But the last plates are set 9 m above the hall. It needs a net and a way to stand. Not every step was tested.
- Top rooms are narrow at the hall. Two rooms join only through a door, because the fins carry.
- A whole fin gone, fire, creep, ground that sinks, stairs, rain at the skylight, noise.
- The thin plates at the rings were tested as parts of the whole, not for folding alone.

## In a hill of the banyan
- Same storeys, 3.36 m, so floors and gardens meet at one height.
- It stands alone in a hole: leave out 5 x 5 trunks, that is 26.2 m clear, the hall needs 23.0. On each side 1.6 m stay open: light for the lowest rooms, light bridges further up.
- 4 of its 16 bays face the square streets. Each is a way in, 3.9 m wide outside and 2.2 at the hall.
- The corners of the hole stay free: stairs, a small court, or trunks of the banyan put back.
- Neither holds the other. In a storm they may come about 5 cm closer to each other, bridges must allow that.
