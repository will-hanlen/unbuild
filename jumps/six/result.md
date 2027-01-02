# Jump six: one grid, one lock, endless pieces

All of this is calculated or guessed on a computer. Nothing was built. Questions and limits were set before: W32 in `memory/plan.md`.

## The answer
| | Edge | Face | Cell |
|---|---|---|---|
| The standard is | the edge of a plate and its key | holes in the face, at every step | a body, with a lock on each side |
| 1 Always fits | **yes**, 400 plans by chance, 4,800 rooms | only straight. Of 406 turned places 12 fit | yes, by itself |
| 2 Square and six-sided together | **yes**, side by side | no | no, one body fills the space |
| 3 Stands | **yes**, 70%, soft joints 73% | tight pegs yes, 0.3 mm loose 99% | not calculated |
| 4 Simple, light | **5 kinds and the key**, up to 9.7 kg | not drawn | **no**: one cube of 56 cm is a box of 12 kg, two together far over 10 |
| 5 Any piece comes out | **after at most two others**, see below | not tested | not tested |
| 6 A name from the shape | **yes** | not tested | not tested |

## The rule of the edge
1. A step is 8 cm. Every plate is 1 step thick
2. Walls run in twelve directions, 30 degrees apart. Where they meet stands a post
3. From post to post it is a whole number of steps. The plate between them is 2 steps shorter
4. At a post, walls stand at least 60 degrees apart
5. Two posts are the same post or a whole wall apart, never nearly the same
6. Every edge that meets another carries slots for one key

Any piece with such edges fits, whatever it is in the middle: a window, a door, a bookcase. Rules 4 and 5 came from the test: without them 319 of 400 plans had walls that ran into each other, with rule 4 alone 3, with both none.

## What does not work yet
- **Taking out.** Of 1,992 pieces of eight rooms 588 need one or two others off first. In the joined building four plates need four lids off. It stands meanwhile (`change`, `stands`)
- Slopes, and anything that is not upright or level
- The fit was tested in plan, not for storeys that differ

## Programs
`fit` buildings by chance, `out` taking out, `pegs` the face, `both` storms on the joined building, `names` its real pieces and their names, `change` what must come off first, `stands` storms while pieces are out, `post` the post alone. The run with pegs 1 mm loose did not come to an end and was stopped.

## The post Basalt has now
Twelve equal sides, layers standing. Five kinds do for all 16 corners. Angles in degrees, low and high slots in turn 14 cm apart:

| Post | Low slots | High slots | Layers face |
|---|---|---|---|
| A | 0 120 270 | 60 210 | 120 |
| B | 0 180 | 90 270 | 30 |
| C | 0 240 | 60 180 | 150 |
| D | 0 120 | 180 270 | 30 |
| E | 0 240 | 120 | 0 |

Six-sided rooms use A, square ones B. `mixed` calculates every mix of keys that pull and plates that press. Sliding at most 1.3, pulled apart at most 1.8 N/mm² in cubes of 5 mm, 1.9 in cubes of 3.3 mm.

## Before: layers lying, four kinds
Four kinds do for all corners. Slots at 0 60 120 210 270, at 0 90 180 270, at 0 60 120 180 240 and at 0 60 120 180 270 degrees. Neighbors at 60 degrees have them at different heights. `reach` finds them, and the corners where a key is shut in. `twelve` calculates both posts in three dimensions, in cubes of 5 mm. With cubes of 10 mm sliding comes out 4 to 17% higher, and the pull at the sharp corners of a slot up to a third: there the numbers depend on the cubes, so compare the two posts, do not trust one alone.
