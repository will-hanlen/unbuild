# Jump two: stiff by shape

Question: can the shape of a building carry the wind, so that its corners need not be stiff? All numbers are from a quick look or a hand sum, as said beside them. Nothing has been built.

## Candidates

Same bay for all sums: 20 m² of floor, storeys of 3.36 m, terraces with 350 kg/m². A terrace then weighs about 7.5 kN/m² with safety, an inner floor about 4.5.

| | Candidate | Sum or argument | |
|---|---|---|---|
| 1 | **Diamonds.** No posts: legs lean together (A) on one storey, apart (V) on the next | Every load goes down a straight line. But bands hang free over 2.7 m on every second storey: 11 to 16 kNm, 1.5 to 1.8 times what their keys hold (quick look, two storeys) | tested, fails |
| 2 | **Heron.** Slim posts, and an A of two leaning legs in every strip between two rooms | Free bands of only 1.6 m, three times less bending. The wind on one leg is a few kN | **tested, best** |
| 3 | **Pyramids.** From every crossing four legs to the middle of the next floor, each storey shifted by half a room | Legs stand in the rooms: 24% of the floor has less than 2 m of height. No upright wall stands on anything. At least 4 skew edges | dropped |
| 4 | **Honeycomb in section.** Rooms with six sides | A six-sided ring of hinges folds flat in three ways. So it needs stiff corners, as today. Half of the floor lies under leaning walls | dropped |
| 5 | **Chessboard.** Closed boxes, every second room, and the next storey shifted | Half of the wood. But boxes that touch only at corners all turn together. And every room carries parts of four others, so none can go ([[F09]]) | dropped |
| 6 | **Triangles in plan.** Trunks in a triangular net | Floors become stiff, but wind bends storeys, not floors. 73% more bands for the same distance, and rooms with corners of 60 degrees | dropped |
| 7 | **Six-sided cells with bearing walls** | Stiff, about 20 kg of wall for 1 m². But floors then span 4.5 m or more, and to open two rooms you take out the wall that carries them. Close to Hive and Cuttlebone | dropped |
| 8 | **All trunks lean inward**, like a pyramid | Trunks that lean the same way are still a frame of four hinges. Only legs that lean against each other help. That is 2 | dropped |
| 9 | **Spiral floor** around a trunk | 3.36 m up in one turn is a slope of 13% at 4 m from the middle. A floor that sticks out 4 m must hold 60 kNm on a meter, a seam holds about 3 | dropped |
| 10 | **Flat arches** under the terraces | A rise of 0.5 m gives a push of 70 kN at the edge of the hill. A lid with its 3 keys holds 22 | dropped |
| 11 | **Few stiff towers**, all else hangs on | The floors must bring the wind to the towers. Our floors are only plugged in and carry nothing sideways | dropped |

## The heron
| Post | a tube of plates, 56 cm wide, where bands cross. Banyan's trunk is 112 cm |
| Band | a tube 56 cm wide and 56 cm deep. Banyan's is 112 by 112 cm with a third side |
| Leg | two plates side by side in the lines of the band sides, a third plate on top. It leans 62 degrees |
| A | two legs. They push against each other at the top, and against the post at the foot |
| Rooms | 3.84 m wide between the bands, with upright walls. All leaning parts stand in the strips of 56 cm between rooms |
| Every storey is the same | so a room on top can come or go, as in Banyan |
| Pieces | plate, half plate, end of a leg, key |

`side.svg` shows one line, `hill.svg` the hill.

## Compared with Banyan

The same kind of hill: three storeys, 35 rooms, 350 kg/m² of soil on every terrace, the same key that only touches, triangles of 400 mm, the same loads. Limits as in `tools/hill.mjs`, set before.

| | Banyan | Heron | Limit |
|---|---|---|---|
| Lean of a storey, the point that moves most | 9.4 mm | 12.5 mm, a side of a band bows | 20 |
| The whole top, mean of all points of the roof | 24.6 mm | **10.5 mm** | |
| Keys | 84% | 84% | 100% |
| Wood pressed at the edges, Banyan's rule | 97% | **106%, too much** | 100% |
| The same, when an edge with fewer keys is cut away less | 97% | 65% | 100% |
| Plywood | 81% | 95% | 100% |
| Wood for 1 m² of floor | 51 kg | 42.5 kg | |
| Plates for 1 m² of floor, pieces that are smaller count too | 5.5 | 5.7 | |
| Kinds of pieces | 2 | 4 | 40 |
| Heaviest piece | 9.8 kg | 9.8 kg | 10 |
| Floor lost to trunks, posts and legs, below 1.9 m | about 7% | about 19% | |
| Way from room to room | 3.4 m wide, 2.16 m high | A-shaped: 1.2 m wide at 1.5 m, 0.7 m at 1.9 m | |

- Heron: ten storms and snows, one at a time. Banyan here: two storms and one snow.
- **The one place over the limit** is the wood under the four walls of the posts in the middle. A post has half the edge of a trunk. Banyan's rule: 80 kN on a meter, because five or six keys cut half of the edge away. Posts are always pressed, so one key an edge is enough: it uses 49% in the storm that lifts. Then about 130 kN on a meter should be left. That is a hand sum, not a test, and we made this second rule only during the work, so it is no limit set before. Until it is checked, **three storeys are not a pass**.

## Trying to break it

| Test | Lean | Keys | Edges, Banyan's rule / by keys | Plywood | |
|---|---|---|---|---|---|
| Keys 0.4 times as stiff. Banyan: 14.7 mm, whole top 37 | 18.9 mm, whole top 15.8 | 85% | 112 / 74% | 100% | lean just inside, edges over |
| Keys 0.1 times as stiff. Banyan: 35 mm, whole top 88 | 43 mm, whole top 40 | 137% | 120 / 95% | 128% | fails, both do |
| 0.1 mm of play | 15.4 mm | 98% | 108 / 66% | 101% | edges and plywood just over |
| Four storeys, 84 rooms. Banyan: 121% | 12.5 mm | 97% | 137 / 84% | 110% | fails, needs thicker posts |
| One whole A left out, for a wide opening | 12.7 mm | **150%** | 131 / 80% | 114% | fails: the band there must be deeper |
| No A inside, only around the outside | 51 mm | 321% | 214 / 150% | 204% | fails |
| No A at all | does not come to rest | | | | the legs do the work, not the corners |
| Wind from 10, 20, 30, 40, 200 degrees | 11.1 mm | 79% | 104 / 63% | 93% | not worse than the others |
| Three storeys straight up, 3 by 3 rooms | 14.8 mm | 105% | 122 / 75% | 98% | just fails |
| Three storeys straight up, 1 by 4 rooms | 27.5 mm | **217%** | 141 / 110% | 121% | fails. The wind lifts one side, and keys hold it. The feet too: 197% |
| Two storeys, triangles of 400 mm | 12.4 mm | 72% | 63 / 63% | 78% | |
| The same, triangles of 190 mm | 8.0 mm | **94%** | 65 / 61% | 67% | keys look worse on a finer net |
| Posts open on one side for a hand | 12.4 mm | 86% | 145 / 89% | 116% | fails |

One plate gone, two storeys, weather without safety, 40 mm allowed. One plate of every kind, near the middle, 74 kinds:

| Gone | Most movement | Strength used |
|---|---|---|
| Any plate of a post, any lid, any bottom | 14 mm | 54% |
| End of a leg at the top | 43 mm where a leg hangs loose, **a little too much** | 77% |
| Side of a band above the point of an A | 38 mm | 90% |
| One of the two plates that join the halves of a leg | **the leg folds** | |

The leg is the weak spot. Its two halves are joined by two plates, one behind the other on the upper side. If one goes, the rest twists away. Likely cure, **not calculated**: one of the two plates above and one below, or both sides full. The test is written: `node jumps/two/break.mjs leg`. It could be that the coarse net makes it look worse ([[F38]]).

So the heron is a set for hills that grow wide, not for towers.

## What is not checked
- **Hands.** Inside a post are 40 by 40 cm. No hand drives a key out there. An open side costs too much, see above. This is the biggest open question
- Keys were counted by Banyan's numbers for a meter of edge. No one has drawn where each key of a leg sits, or whether two slots meet at the point of an A
- The outer walls give their wind to the bands only. A leg that somebody leans on, or that wind hits, was not looked at
- Hills of other shapes, five storeys, ground that sinks, the order of building
- The finer net only on the small hill
- A leg as a whole that buckles, only by hand: it is pressed with about 40 kN, a single flat plate would fold at about 80, the leg of three plates is many times stiffer
- When a side of a band goes, its share of the floor was left out too. In truth the rest of the band must carry it. `break.mjs` does this now, but was not run again

## What could be carried over
1. **Two legs under the middle of a band do more than a deeper band.** The free length falls from 3.4 to 1.6 m, so the band can be half as deep and half as wide. Banyan could use an A in every strip where no wide opening is needed, and its deep band where one is.
2. **Lean legs in the strips between rooms, not in the rooms.** The strips are already there in Banyan. The rooms keep upright walls.
3. **The height of a storey has two leans.** Most of what moves in the heron is one plate that bows, the building behind it hardly moves. Look at both numbers before making anything stronger.


## Files
| | |
|---|---|
| `form.js` | the heron. Diamonds: `{ way: 'AV', upright: false, flange: 'full' }` |
| `judge.js` | counts keys and edges as `tools/hill.mjs` does, also where edges lean |
| `break.mjs` | the tests above. `a.mjs` one building with options, `weigh.mjs` wood, `picture.mjs` the two drawings |

The printed output of the runs was not kept. `break.mjs` makes it again: `all`, `soft`, `wind`, `high`, `tower`, `open`, `hand`, `fine`, `gone`, `banyan`. The diamonds were calculated with an earlier state of `form.js`, so their numbers will not come out exactly the same.
