# Jump one: buildings in which no joint carries bending

All of this is calculated or guessed on a computer. Nothing was built.

## The answer
| Question | Answer |
|---|---|
| Can a stack stand by its weight alone? | Not with trunks 1.1 m wide. With seams that open they lean 74 mm at two storeys, and tip over in a storm that lifts. Trunks twice as wide: only a hand sum, not tested |
| Can a hill stand if every joint is a hinge that only presses? | Yes, with slanted struts between the posts and wet soil on the terraces. We call it **Reed** |
| What it saves | The frame weighs about a third of the banyan's |
| What it costs | It is held down by its soil. Without soil the posts need pegs and the feet need screws in the ground. Struts stand in the bands between rooms |

## Twelve candidates
Hand sums: `node jumps/one/sums.mjs`. Loads with safety: a terrace 7.9 kN/m², a floor under a room 4.5 kN/m². Storm on a hill of three storeys: about 290 kN.

| | Candidate | The sum | |
|---|---|---|---|
| 1 | Trunks that stand by weight, beams lie on them | weight holds 23 kNm a trunk, the storm turns with 31 | tested, fails |
| 2 | The same with wooden rods inside | without soil 60 kN of pull a trunk, a lath of 4 x 6 cm carries 22, so three laths, each with joints that pull | not first |
| 3 | Arches from floor to floor | soil dug away on one side moves the push by 16 to 31 cm, more than half of any light arch. One block out, and it falls | dead |
| 4 | House of cards, walls at 60 degrees | 3.5 sticks a meter, 15 kg/m², but only half of the floor has 2 m of headroom | dead |
| 5 | Posts and slanted sticks | with two slanted sticks in a frame each gets 30 kN, a pinned joint holds 6. **If the stick only pushes, no pin is needed** | tested, stands |
| 6 | Floors that hang from masts | 41 kN a hanger, swings 51 cm a storey | dead, as I24 |
| 7 | Soil in hanging cloth | pulls 19 kN on each meter of edge that has no neighbor | only inside a terrace |
| 8 | Soil inside the trunks | 4.3 t in the lowest storey helps with 21 kNm | only as a helper |
| 9 | Flat vault of blocks | pushes out with 56 kN a meter | dead, as I25 |
| 10 | Masts with stays of rope | the rope stretches: 20 cm sideways, 6 allowed | dead, as I32 |
| 11 | Arms that reach out, held by weight behind | 11 kNm a meter, needs as much soil inside as outside | dead, as D19 |
| 12 | Long walls that stand by weight | as stiff as a trunk of the same wood, no gain | same as 1 |

## Reed
Number 5, changed in one point. Our shed of crossed sticks and the set Tree failed because every stick hung on pins. Here nothing hangs.

| Piece | Size | Weight | Work |
|---|---|---|---|
| Stick | 8 x 8 cm, 3.36 m | 9.7 kg | 4 to 12 in a bundle are a post. They stand on the sticks below |
| Beam | 36 cm high, 3.48 m, two flanges and a thin web | 9.7 kg | lies on two posts. Up to 5 side by side. Bends only inside itself |
| Strut | hollow, 14 x 14 cm, 4.43 m, boards of 9 mm | 9.8 kg | stands between the foot of one post and the head of the next. Only pushes |

- **Grid:** 3.6 m, storeys 3.36 m, 3 m high under the beams.
- **Struts lean toward the middle of the hill**, two side by side. So wind from any side presses the floors together more than it pulls them apart.
- **The only pull** is in the beam ends: two oak pegs in each.
- **Long pieces:** two people carry a stick, a beam or a strut because of its length.

## Reed next to the banyan
A hill of three storeys, about 730 m² of floor, the same storms, snow and 350 kg/m² of wet soil.

| | Banyan | Reed | Trunks of the banyan, but beams that only lie and struts that only push |
|---|---|---|---|
| Lean of a storey, limit 20 mm | 9.5 mm | 9.5 mm | 7.5 mm |
| Most strength used | 97% | 90%, a strut | 100%, a beam |
| Wood of the frame, without floors | 48 kg/m² | **16 kg/m²** | 24 kg/m² |
| Plates or sticks | 5.5 per m² and many keys | 1.6 per m² | 2.7 per m² |
| Joints that carry bending | most | none | none |
| Joists between the beams, for comparison | not counted | 5.7 kg/m² | 3.3 kg/m² |
| Kind of model | quick look with plates | small model of hinges | the same, rougher |

The numbers of the banyan's lean and strength are from [[F43]], its wood is counted from `sets/banyan/form.js`. Models differ, so 90% and 97% are not as close to each other as they look.

## Trying to break it
Reed, three storeys. Bold: over the limit, or falls.

| | Lean | Strut | Beam | Post | One stick of a post gone | Peg |
|---|---|---|---|---|---|---|
| All 19 storms and snows | 9.5 mm | 90% | 88% | 64% | 83% | 56% |
| Wind from 36 sides | 9.5 | 90% | 88% | 65% | 87% | 56% |
| Joints 0.4 times as stiff | 11.3 | 91% | 90% | 65% | 77% | 53% |
| 3 mm of play, not 1 | 17.9 | **114%** | 89% | 72% | 96% | 53% |
| 3 mm of play and 0.2 times as stiff | **22.7** | **102%** | 95% | 65% | 83% | 52% |
| Dry soil, 210 kg/m² | 9.3 | 91% | 88% | 75% | 92% | 58% |
| No soil, storms that lift | **falls** | | | | | |
| No soil, posts pegged and feet held down | 10.0 | 91% | 87% | 64% | 80% | 59%, in the posts **107%** |
| Soil dug away on one half, storms that lift | **falls** | | | | | |
| The same, posts pegged and feet held down | 10.5 | 94% | 89% | 65% | 78% | 60%, in the posts 49% |

| Where the struts stand, three storeys | Lean | Strut | Struts |
|---|---|---|---|
| Outermost band of each line, four side by side | 11.9 mm | 82% | 240 |
| Two outer bands, two side by side: **chosen** | 9.5 | 90% | 216 |
| Three outer bands, two side by side | 6.7 | 75% | 272 |

| Other buildings, struts in two outer bands | Lean, limit 20 | Strut | |
|---|---|---|---|
| Two storeys, 16 rooms below and 4 above, 36 winds | 5.4 mm | 59% | |
| The same, each strut or floor taken out in turn, weather without safety | 5.0 | 64% | all 72 stand |
| Three storeys, each strut or floor taken out, struts in three bands | 6.3 | 84% | all 192 stand |
| Four storeys | 13.5 | **125%** | with struts in three bands 98% |
| Five storeys | 18.0 | **160%** | with struts in three bands **125%** |
| Shape "bay" of the banyan, 36 winds | 11.8 | **116%** | one stick of a post gone: **113%** |
| Shape "court", 36 winds | 19.3 | 96% | |
| One room | 3.1 | 16% | 36 kg/m² of wood |
| One room on another | **falls** in storms that lift | 52% | with pegged posts and held feet 4.9 mm. 35 kg/m² |

- A row of posts without rooms on it falls over: every knot needs struts both ways.
- Small houses gain little. Reed is for hills.

## How it was calculated
- The quick look ties every stick to every other stick at the same place, and lets each of them pull. So Reed has a small model of its own, `jumps/one/frame.js`: one point for each knot, one spring for each bundle, strut or bundle of beams.
- It uses the loads and the solver of the quick look, unchanged: the same storms, snow, safety and crookedness, and the push of a leaning building. Joints touch with 1 mm of play.
- Limits, set before: 20 mm a storey, 9 N/mm² pressed, 14 bent, buckling as in the quick look, 6 kN a peg.
- Checked: one strut of a small room gets 7.6 kN by hand and in the model. The push of a leaning building: 23.5 mm by hand, 24.1 in the model. The feet carry exactly what the loads bring.
- In the third column of the table the trunk is one point: that beams and struts push on single walls of it, and not on all four alike, is not counted.
- The trunks of candidate 1 were calculated with the quick look itself, `jumps/one/form.js` and `test.mjs`.

**Corrected on the way:**
- The first runs counted buckling and pressing of a strut apart. The quick look adds them. Then one strut was too weak, so there are two.
- One peg a beam was too weak, 108%. Now there are two.
- Beams counted all people and all snow in a storm. The quick look counts 0.7 and half. Now the same.

## Not checked
- **The knot is not drawn.** Beams, struts and the next post all meet at one head. The end of a beam presses 2.1 N/mm² across its grain, close to what spruce allows. This is the most likely place to fail.
- **Building it.** Before the soil is on, only pegs hold it down. Whether it stands at every step is open.
- The model has no bending of posts. Outer walls must stand from floor to floor and not lean on the posts. The same is assumed for the banyan.
- Floors are taken as stiff plates of 10 kN a mm. In a hill they carry little, 4 kN from corner to corner of a room, in the shape "court" 20 kN.
- The feet must be held sideways: they push up to 0.7 of their weight, more than friction holds.
- Glued hollow struts and beams need a workshop. Struts that slip out when they are loose need a small shoe.
- The banyan's bands also close off rooms. In Reed the space between beams and struts is open, and what fills it is not counted.
- With struts in three bands the runs still had one peg in each beam end, not two. It was over its limit there, up to 137%.
- With struts in two bands the test of one strut gone was run for two storeys only. A whole post gone, fire, creep, and a finer model of the bundle.
- The floors' joists are inside the 60 kg/m² of both sets. The frame alone is compared.

## What could be carried over
1. **Let the banyan's bands go, keep its trunks.** Two thirds of its wood is in the bands, because they carry the soil and the storm at once through keys. Beams that only lie carry the soil with 6 kg/m². A few slanted struts, pushed between the trunks, carry the storm with 2.4. The look of the trunks stays, and level seams of a trunk only press. This is the third column above, and the first thing to test in the quick look.
2. **Split the two jobs.** Soil goes straight down through things that lie on each other. Only the storm needs something slanted.
3. **Let struts lean toward the middle, and only push.** Then nothing has to pull at a strut, a gap matters little, and on a calm day a strut carries almost nothing, so it should come out by hand.
