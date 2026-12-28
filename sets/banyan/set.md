---
name: Banyan
state: passes some tests
shape: Plate
holds by: key
top: hill, room, leave
---
Hollow trunks, joined by deep hollow bands. One plate and one key, for very large buildings.

## The idea
| Banyan | a fig tree that grows many trunks and becomes a wood |
| Trunk | a closed tube, 1.2 m wide, four walls around like a pinwheel |
| Band | a hollow beam from trunk to trunk, as deep as a plate is long |
| Rooms | 3.4 m wide between the bands, up to 3.3 m high |
| Plugged in | floors, outer walls, gardens. They carry nothing but themselves |
| Pipes | inside trunks and bands |

## Does it work?
Three storeys, in first looks, if the tallest trunks have double plates in their lowest storey. Joints are guesses, and only a few storms and snows were tried. The lean of the worst storey counts, not the average.

| Stepped hill, gardens on all terraces, keys 0.1 mm loose | Lean of a storey, limit 20 mm | Strength used |
|---|---|---|
| Three storeys, 35 rooms, all plates single | 13.7 mm | **111%** |
| Double plates in the lowest storey of the tallest trunks | 13.7 mm | 93% |
| The same, a plate of a middle trunk gone | 11.3 mm, not all storms | 93% |
| The same, a side plate of a band gone | 11.4 mm, not all storms | **104%** |
| The same, 0.3 mm loose | **21.5 mm** | 63%, not all storms |
| Four storeys, 84 rooms, all plates single, coarser net | 19.6 mm | **129%** |
| Four, double plates in the two lowest storeys, coarser net | 19.4 mm | 93% |

We had written that single plates are enough for three storeys. That came from two faults of the simulator, now repaired ([[F37]]).

The push of the leaning hill's own weight is not in this table. It adds about 2 points ([[F38]]). Our keys are also guessed four times stiffer than joints tested for a real plywood wall, and ten times stiffer than they acted in it. As soft as that, three storeys lean 40 mm each, twice what is allowed ([[F39]]).

### What the hill taught us
- Tight joints matter more than thick wood ([[F31]]).
- Walls stand on walls, not on posts ([[F32]]).
- The bands must be deep ([[F34]]).
- Closing some openings with plates helps little: 0.5 mm.

### The key
| It holds, pulled | about 8.5 kN |
| Driven in with | about 3 kN, a mallet or a lever |
| Driven out with | 1.2 to 2 kN, from the other side |
| Wood | plywood. Solid oak would shrink and come loose ([[F33]]) |

By hand sums, `sets/banyan/key.js`.

## Open questions
- A band that still holds when one of its sides is missing
- Corners where a wall, a band and a floor meet: keys must take turns. Is enough wood left?
- More wood around the slots makes the plate heavier. It must stay under 10 kg
- Driving a key out from inside a trunk or a band
- A band is walked under at 2.16 m on the ground, but at 2.08 m further up
- All directions of the wind, plates that buckle, the order of building
- Stairs, windows, rain. The floors between the bands

## Pieces
One plate, one key. A foot is not drawn yet.

## To lock
1. Set plates around a trunk, each one ending at the side of the next.
2. Drive a key into every slot from outside.
3. Join trunks with bands: two sides, a lid and a bottom.

## To unlock
1. Drive out the keys of a plate from behind.
2. Pull the plate straight out.
