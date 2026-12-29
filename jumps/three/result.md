# Jump three: a hill made of bookcases

All of this is calculated or guessed on a computer. Nothing was built.

## The answer
| Question | Answer |
|---|---|
| The idea | **Stacks.** Every wall is a bookcase, 25 cm deep. Its upright boards stand on the boards of the storey below, and every joist lies on two of them. So wet soil goes straight down through many thin boards, without large beams |
| What carries the storm | The backs of the bookcases, plywood cassettes held by wooden pegs |
| Does it stand? | Three storeys do, in every storm and snow, with 88% of the strength used and 17 mm of lean. **Only if the pegs sit tight** |
| What it saves | The frame weighs about half of the banyan's |
| Why it is not a pass | With 1 mm of play in every peg, our first guess, a storey leans 27 mm. With joints as soft as in a real wall 31 mm. 20 are allowed. And the place where floor and wall cross is not solved |

## Ten candidates
Hand sums: `node jumps/three/sums.mjs`. Loads with safety: a terrace 7.9 kN/m², a floor under a room 4.5. A room is 3.6 x 3.6 m.

| | Candidate | The sum | |
|---|---|---|---|
| 1 | **Bookcase walls that carry every joist** | A place every 60 cm gets 36 kN under a terrace and two rooms. Two boards of 9.6 kg hold 70, or 53 behind a cassette | **tested** |
| 2 | Lattice girders a storey high over two rooms, on every second line, as in old bridges | the last slanted stick gets 227 kN: 38 pegs | dead |
| 3 | Walls of crates full of earth | 14.5 t of earth for one room, 1,450 buckets. A crate at the bottom lies under 127 kN a meter | dead, nobody would change it |
| 4 | Posts of crossed sticks in a pile | when the wood dries a storey sinks 34 mm. And it presses 5.5 N/mm² across the grain, about 2 are allowed | dead |
| 5 | Earth hung low inside the trunks, to press their seams | the terrace already presses each trunk with 75 kN. The same earth lower down presses no more, and its ropes stretch 100 mm | no gain |
| 6 | Bow and string under every floor | the string pulls 13.7 kN: 3 pegs at each end. Two flat joists do it with none | no gain |
| 7 | Floor as a hanging ribbon | pulls 67 kN on each meter of the rim | dead |
| 8 | Long posts clamped into each other, no walls | four sticks of 8 cm move 170 mm a storey | dead |
| 9 | Mat of short sticks, each lying on the next | needs 5.7 kNm a meter, the notched sticks hold 3.0. One out, and its neighbors fall | dead |
| 10 | Beds of earth only over the walls | joists bend a third less, 4.8 in place of 6.9 kNm | a helper for every set |

## Stacks
| Piece | Size | Weight | Work |
|---|---|---|---|
| Upright | 26 x 245 mm, 3.34 m, spruce | 9.6 kg | one place every 60 cm, two boards side by side, three where much lies on them. The head has a tongue that carries the next board, and two shoulders for the joists |
| Upright behind a cassette | the same, 200 mm deep | 7.8 kg | a fork in the back of the cassette holds its edge |
| Cassette | 1.15 x 1.07 m, plywood 6.5 mm on a frame | 8.2 kg | the back of the shelf, three above each other. Pegged to the uprights at both edges, 9 pegs a storey |
| Rail | plywood 245 x 18 mm, 1.8 m | 5.4 kg | lies on the shoulders, the tongues stand in its slots |
| Lintel | 45 x 220 mm, 1.3 m | 5.8 kg | two over each door. Four if a door is not above a door |
| Peg, wedges | | | two pegs hold a board to the one below. Wedges with upright grain under each board, to set it and to let it down |

- **Walls:** the bearing ones stand 3.6 m apart, each with a door 1.2 m wide in every room. Across them every second wall stands, the others are left out: openings of the full 3.4 m.
- **Shelves are furniture.** They may all go: pegs and forks keep the boards from buckling, not the shelves.
- `side.svg`: the middle wall, the ground plan, the knot.

## Next to the banyan
Three storeys, 35 rooms, the same storms and snow, 350 kg/m² of wet soil on every terrace.

| | Banyan | Stacks | Limit |
|---|---|---|---|
| Lean of a storey | 9.5 mm | 16.8 mm | 20 |
| The same, joints 0.4 times as stiff | 14.7 mm | **31 mm** | 20 |
| Most strength used | 97%, edges | 88%, an upright | 100% |
| Wood of the frame for 1 m² of floor | 50 kg | 23.4 kg, with all shelves 26.7 | |
| The same floor area as the banyan, 726 m², 56 rooms | 50 kg | 21.7 kg | |
| Plates or boards for 1 m² | 5.5 | 2.9 | |
| Pegs or keys for 1 m² | not counted here | 6.5 pegs | |
| Rooms | 3.4 m wide | 3.35 m wide | |
| Height in a room | up to 3.3 m | 2.9 m | |
| Way from room to room | 3.4 m wide, 2.16 m high | door 1.15 m wide, 2.7 m high; every second cross wall fully open | |
| Floor lost | about 7% | about 11%, four fifths of it is shelf | |

- The models differ. A quick look with plates finds corners where forces gather, this one does not. So 88% and 97% are not as far apart as they look.
- The banyan's rooms measure 21 m² from middle to middle, those of Stacks 13. Stacks has 7 kinds of pieces, the banyan 2. Joists are counted in neither, in Stacks they weigh 7.7 kg/m².

## Trying to break it
Bold: over the limit, or falls. "Held": the two pegs that hold a board down to the one below.

| Three storeys, 35 rooms, all 19 storms and snows | Lean | Upright | Cassette pegs | Rail | Held |
|---|---|---|---|---|---|
| As designed, play 0.3 mm in each peg | 16.8 mm | 88% | 65% | 84% | 47% |
| Wind from 36 sides | 16.8 | 88% | 65% | 87% | 47% |
| No play | 12.1 | 84% | 61% | 80% | 51% |
| 0.6 mm of play | **21.0** | 91% | 69% | 90% | 51% |
| 1 mm of play, our first guess | **26.6** | 94% | 76% | 92% | 67% |
| Joints 0.4 times as stiff | **31.3** | 90% | 64% | 81% | 55% |
| Dry soil, 210 kg/m² | 17.6 | 80% | 63% | 84% | 70% |
| No soil | 19.0 | 70% | 61% | 87% | **113%** |
| Soil dug away on one half | 19.2 | 73% | 63% | 86% | **110%** |
| Boards not held down | **falls** in 2 of 19, storms that lift | | | | |
| The same without soil | **falls** in 10 of 19 | | | | |
| No soil, three pegs in place of two | 17.7 | 70% | 61% | 86% | 78% |
| 0.4 times as stiff, twice the pegs and three to hold a board | **26.3** | 88% | 34% | 80% | 39% |
| The same, and all cross walls, 29 kg/m² | **26.2** | 87% | 28% | 73% | 38% |
| 1 mm of play, twice the pegs, all cross walls | **24.4** | 94% | 38% | 79% | 31% |

| Other buildings | Lean | Upright | Weak place |
|---|---|---|---|
| One room | 7.8 mm | 67% | 48 kg/m² of wood |
| Three storeys, 56 rooms | 13.7 | 87% | rail 96% |
| Four storeys, 84 rooms | **22.0** | 94% | the single room on top, rail 99% |
| Bay of the banyan | **20.8** | **101%** | joist pegs **117%** |
| Court of the banyan | **25.0** | **110%** | joist pegs **175%** |
| Three storeys straight up, 2 x 2 rooms | **30** | **173%** | held **302%** |
| One room wide, three storeys | **51** | **203%** | held **413%** |

One piece gone, storms and snow without safety:

| Gone | Two storeys, all of them | | Three storeys, a part of them | |
|---|---|---|---|---|
| One upright board | 8.5 mm | 95% | 10.9 mm, every third | **102%**, beside the door of the top room |
| The three cassettes of one place | 13.8 | 57% | 13.0, every fourth | 60% |
| A board, and all cassettes pegged to it | 15.3 | 82% | 19.1, every second | 92% |

**What we see:**
- In a wide hill weight is not the problem, not even without a beam. Lean is, and more pegs or more walls do not cure it. The backs are 1.2 m wide and 3.4 m high: every tenth of a millimeter of play in the pegs adds 1.4 mm of lean.
- It does not hang on its soil, as Reed does, but it does hang on the pegs between storeys. Without soil three are needed, not two.
- It is a set for wide hills, not for towers, courts or bridges.

## What was changed on the way
The limits stayed. The design did not:
1. Cassettes 72 cm wide leaned 29 mm, so now they are 1.2 m wide.
2. The first floors were modeled too loosely, strip by strip. Now they are as stiff as in jump one: a guess of 10 kN a mm from corner to corner of a room.
3. Without pegs from storey to storey the top room tips over.
4. **The play of a peg went from 1 mm to 0.3 mm**, as in the seams of the quick look. That needs tapered pegs that are driven tight, and nobody has shown that they stay so. This change made the difference between fail and pass.

## How it was calculated
- `stacks.js`: one point for each place where boards stand on each other, springs that only push when touched, one spring for the back of each bookcase. Loads and solver of the quick look, unchanged, with the push of a leaning building. The fast solver (`engine/once.js`); the slow one gave the same in a storm that presses, 13.8 mm and 87%. In one that lifts the slow one did not settle, 70 N were left over. Its numbers then were nearly the same, 12.1 and 12.2 mm.
- Set before: 20 mm a storey, 9 N/mm² pressed, 14 bent, buckling both ways added to it, 3 kN for each cut of a peg. An upright also bends from a joist on one side only, and from wind on an outer wall.
- Checked by hand: in one room a cassette slides with 7.8 kN, in the model 8.7 and 6.8, the mean is the same. A heavy soft room moves 86 mm, with the push of its weight 130 by hand, 127 in the model. The feet carry what the loads bring.
- A result counts when less than 50 N are left over at a point. A point carries up to 60 kN.

## Not solved
- **Where floor and wall cross.** The joists end inside the wall, so for 40 cm a board is only 12 cm deep, and the lowest cassette must be notched around the joists. By hand the tongues between the notches are strong enough. The model does not have them.
- **One peg often holds two cassettes and a board.** Whoever drives it out loosens the neighbors too.
- **Taking out a board:** its wedges out, 4 cm down, then forward. Thought through, not checked. The joist stands in the way until its load hangs on the second board.
- **Moving a door** is work: boards out on every storey, or four lintels in place of two. A wide opening in a bearing wall is not possible under three storeys: 2.4 m would need beams for 44 kNm.
- Outer walls are closed by cassettes. Windows fit only where a door would be.
- Boards that twist at their free front edge. The joists' ends pressed across the grain: they need plywood cheeks. Fire: boards of 26 mm burn through quickly. Creep, ground that sinks, order of building.

## What could be carried over
1. **Put the joists of a floor straight onto something that stands.** With a place to stand every 60 cm the soil needs no band at all. In the banyan the floors could rest on boards that stand in the niches, beside the bands, and not on the bands.
2. **Then size the bands for the storm only.** Two thirds of the banyan's wood is in them. How much would go is not calculated.
3. **Narrow walls lean by play.** A wall for the storm should be as wide as it is high, or its joints must be tight. The banyan's back walls run 3.4 m from trunk to trunk: that is the right shape, keep them that wide.
4. Play and softness decide before strength does, as in [[F31]] and [[F39]].

The tests: `run.mjs`, its first line lists them. `picture.mjs` makes `side.svg`.
