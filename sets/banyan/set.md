---
name: Banyan
state: passes some tests
shape: Plate
holds by: key
top: house, commune, common, store, land, living, eating, sleeping, open, clay, layers, turned, round, hill, bay, court, bridge, hall, room, arch, leave
---
Hollow trunks, joined by hollow bands. One plate and one key make walls, floors and beams.

## The idea
| Banyan | a fig tree that grows many trunks and becomes a wood |
| Trunk | a closed tube, 1.2 m wide, four walls around like a pinwheel |
| Band | a hollow beam from trunk to trunk, as deep as a plate is wide. Three sides, the outer ones run through the corners of the trunks |
| Jamb | upright plates under both ends of every band, at both sides. They carry it straight down by pressing. Inside, the top plate of a jamb reaches further under the band. Outside, a shelf ties two jambs together |
| Rooms | 3.4 m wide between the bands, up to 3.3 m high |
| Floors | the same plate, on joists from band to band |
| Outer skin | boards with wool behind, on pegs. Each panel comes off alone |
| Clay | boards on every wall of a room. A wooden mushroom in the back hangs in a hole of the plate |
| Roof | rafters are the joists again. The slope is 1 in 2, so a plate on edge fits under them |
| Niches | under every band, between two jambs, 1.1 m deep and 2.24 m long |
| Pipes | inside trunks and bands |

## Does it work?
Up to four storeys, on the computer ([[F47]]). Quick looks, rougher than the tests of the hive.

| Building | Lean of a storey, limit 20 mm | Strength used |
|---|---|---|
| **The house for eight, every storm and snow ([[F57]])** | 10.8 mm, soft joints 17.5 mm | 87% |
| Three storeys, 35 rooms, gardens on all terraces, every storm and snow | 6.1 mm | 85% |
| Two storeys, 10 rooms, each plate taken out in turn, weaker weather | 7.4 mm | 86% |
| Four storeys, 84 rooms, every storm and snow | 7.0 mm | 89% |
| Two hills and a bridge, 29 rooms | 7.9 mm | 77% |
| Around a court, 17 rooms | 13.0 mm | 90% |
| A hall of 12.6 m inside three storeys, glass over its middle ([[F50]]) | 8.3 mm | **128%** |
| A round hall of 14 m under a garden, extra sizes of plate ([[F51]]) | 8.6 mm | 92% |
| Only the roof of turned squares, over 8 m, glass and gardens ([[F56]]) | | 52% |
| A bay open to the sun, 37 rooms | 7.8 mm | 83% |

Calculated again on 30 December, after a mistake in our program ([[F53]]).

- **Joints as soft as in real walls:** three and four storeys, bay and bridge stand. The court and the round hall fail ([[F55]])

- **Keys:** only as many as a hand can reach, and only touching, not clamped ([[F40]])
- **Walls:** only the bay needs them, in six niches. Elsewhere every niche can stay open
- **Slots:** checked for the version before, with deep bands ([[F43]]). The jambs take load away from there
- **Not counted:** wind from more than 8 directions, ground that sinks

### What the hill taught us
- Tight joints matter more than thick wood ([[F31]]).
- Walls stand on walls, not on posts ([[F32]]).
- Bands must be deep ([[F34]]), or stand on something at their ends ([[F47]]).
- Weight goes down best by pressing. Jambs do that, and they leave a door.
- Walls in the right niches carry the storm ([[F44]]). With jambs only one shape still needs them.

### The key
| It holds, pulled | about 8.5 kN |
| Gives way, when it only touches | 1 mm for 19 kN pulled, for 3 kN sliding |
| Driven in with | about 3 kN, a mallet or a lever |
| Driven out with | 1.2 to 2 kN, from the other side |
| Wood | plywood. Solid oak would shrink and come loose ([[F33]]) |

By hand sums, `sets/banyan/key.js`. How it gives way: `tools/joint.mjs`.

## Open questions
- Round corners for the slots, or the wood is crushed there
- Lids turn about one degree at their keys. The key needs rounded sides there
- At a corner of a trunk three seams share one short edge with three places for keys
- Along the key only friction holds. Something small must lock it
- A key with less slant turns less and has less play, but pulls more softly
- More wood around the slots makes the plate heavier. It must stay under 10 kg
- Driving a key out from inside a trunk or a band
- Under a band there are 2.72 m on the ground and 2.64 m further up, 56 cm less at the sides of an inner door
- One plate gone at four storeys
- How a hall is put up without props. A small hill needs none ([[F52]])
- A hall of 12.6 m in the grid fails, 128% ([[F50]])
- Two plates are heavier than our 10 kg: the lowest ones of tall trunks, 10.3 kg, and the wide wedge plate of the round hall, 10.4 kg
- 16 of 390 plates of a small hill come out only after a neighbor. Some keys need a hollow beside the slot to go in
- The house: how rain is kept out around a window, how the skin meets the ground, how the sill holds on to the plates above it
- **Tight keys:** with 0.2 mm of play the house is overloaded ([[F67]])
- **Fire:** the walls have clay for half an hour ([[F68]]). Ceilings, stairs and the edges of passages have nothing yet ([[F66]])
- The court fails on real ground, 124%. The halls were tested only on ground that is too good ([[F62]])
- How windows and trim boards are held in a storm ([[F63]])

## Pieces
All of them come from one list with their solid parts (`sets/banyan/kit.js`). What is not in it cannot be drawn.

## To lock
1. Set plates around a trunk, each one ending at the side of the next.
2. Drive a key into every slot from outside.
3. Set the jambs, then the bands on them: bottom, three sides, lid.

## To unlock
1. Drive out the keys of a plate from behind.
2. Pull the plate straight out.
