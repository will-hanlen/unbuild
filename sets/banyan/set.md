---
name: Banyan
state: passes some tests
shape: Plate
holds by: key
top: bay, court, hill, room, leave
---
Hollow trunks, joined by deep hollow bands. One plate and one key, for very large buildings.

## The idea
| Banyan | a fig tree that grows many trunks and becomes a wood |
| Trunk | a closed tube, 1.2 m wide, four walls around like a pinwheel |
| Band | a hollow beam from trunk to trunk, as deep as a plate is long. Three sides, the outer ones run through the corners of the trunks |
| Rooms | 3.4 m wide between the bands, up to 3.3 m high |
| Plugged in | floors, outer walls, gardens. They carry nothing but themselves |
| Pipes | inside trunks and bands |

## Does it work?
Three storeys do, on the computer ([[F43]]). Quick looks, rougher than the tests of the hive.

| Building | Lean of a storey, limit 20 mm | Strength used |
|---|---|---|
| Three storeys, 35 rooms, gardens on all terraces, every storm and snow | 9.5 mm | 97% |
| Two storeys, 10 rooms, each plate taken out in turn, weaker weather | GONE_MM | GONE_SHARE |
| Four storeys, 84 rooms, one storm | 12 mm | **121%** |

- **Keys:** only as many as a hand can reach, and only touching, not clamped ([[F40]])
- **Not counted:** what the slots take away from a plate, wind from more than 8 directions, ground that sinks

### What the hill taught us
- Tight joints matter more than thick wood ([[F31]]).
- Walls stand on walls, not on posts ([[F32]]).
- The bands must be deep ([[F34]]).
- Closing some openings with plates helps little: 0.5 mm.

### The key
| It holds, pulled | about 8.5 kN |
| Gives way, when it only touches | 1 mm for 19 kN pulled, for 3 kN sliding |
| Driven in with | about 3 kN, a mallet or a lever |
| Driven out with | 1.2 to 2 kN, from the other side |
| Wood | plywood. Solid oak would shrink and come loose ([[F33]]) |

By hand sums, `sets/banyan/key.js`. How it gives way: `tools/joint.mjs`.

## Open questions
- Slots on both faces of a plate: is enough wood left?
- Lids turn about one degree at their keys. The key needs rounded sides there
- At a corner of a trunk three seams share one short edge with three places for keys
- Along the key only friction holds. Something small must lock it
- A key with less slant turns less and has less play, but pulls more softly
- More wood around the slots makes the plate heavier. It must stay under 10 kg
- Driving a key out from inside a trunk or a band
- A band is walked under at 2.16 m on the ground, but at 2.08 m further up
- Plates that buckle
- 16 of 390 plates of a small hill come out only after a neighbor. Some keys need a hollow beside the slot to go in
- Stairs, windows, rain. The floors between the bands

## Pieces
One plate, one key. A foot is not drawn yet.

## To lock
1. Set plates around a trunk, each one ending at the side of the next.
2. Drive a key into every slot from outside.
3. Join trunks with bands: bottom, three sides, lid.

## To unlock
1. Drive out the keys of a plate from behind.
2. Pull the plate straight out.
