---
name: Barnacle
state: fails some tests
shape: Board on edge
holds by: pin
top: up, room, inside
learned: Thin strips in a ring make good walls. The lid of loose boxes is the weak place, and a dry winter loosens its joint.
---
Thin upright strips in a ring, a lid of light boxes on top.

## The idea
| Barnacle | a ring of upright plates, closed with a lid |
| Walls | thin, like those of the [cuttlebone](#set/cuttlebone) |
| Floors | boxes, like the [coral](#set/coral) |
| Contact | flat sides only. Nothing hooks into its neighbors, nothing is caught |

## Does it work?
Not with plain pins. Quick looks.

| Building | Strength used | Movement, limit 20 mm |
|---|---|---|
| One room, in snow | **{barnacle/room share}** | **{barnacle/room mm}** |
| Two storeys | **{barnacle/up share}** | |
| Room 6 m wide | | **{barnacle/wide mm}** |
| One room, every joint 1 mm loose | | **{barnacle/loose mm}** |
| One room with the new joint, freshly tightened | 91% | 17.5 mm |
| One room with the new joint, after a dry winter | | **27 mm** |

The new joint was tried in three storms and snows only.

### The weak place: the lid
One room with every joint loose, in the worst of three storms and snows.

| Joints tightened | Movement |
|---|---|
| None | 54 mm |
| Those between the boxes of the lid | 28 mm |
| Any other kind | little change |

### Our first numbers were wrong
They were much better, because the program counted each joint between two boxes four times.

### One piece missing
Each of the 107 pieces taken out in turn, with plain pins, in weaker weather. The room always stood. In 10 cases a joint carried up to 10% too much.

### Taking pieces out
Once its pins and ears are out, every strip and every box comes out alone, in one room and in two storeys.

### A joint that pulls tight
Three are drawn. The numbers are sums by hand (`sets/barnacle/sums.js`), many of them from guesses.

| Joint | How | Holds | Against it |
|---|---|---|---|
| **Two cones and a key**, our choice | a pin with a cone as its head goes through both boxes. A flat key pushes a loose cone ring onto its other end | about 9 kN on each meter of seam with five joints, 1 mm for every 11 kN, even with no tension left. Tight in every direction | loose after a dry winter |
| Bow tie | driven in from the room below | about twice as much | only friction keeps it in, does not hold up and down, cannot reach the upper edge |
| Turning cam | one hand in one box | about 7 kN, half as stiff | presses oak across the fibers, where it is soft. Sits higher, so the seam opens more easily |

The new joint sits along the lower and the upper edges of the boxes.

### Why no joint stays tight by itself
In a dry winter wood shrinks by more than the joint can spring back. The cones get 0.2 to 0.3 mm loose until somebody taps the keys again.

The blocks around the pin have their fibers along it, because wood hardly shrinks that way. They go through the sides of the boxes and touch each other. With the sides squeezed between them the joint would get twice as loose.

### The new joint on a wall strip
| Joints on each strip | two |
| Hold of one, upward | about 2.9 kN |
| Key | driven from the room, through a small window near the top of the strip |
| Without the key | the pin goes up into the box, and the strip can leave |

Not calculated: the strips stand 4 cm further in than in our tests, and the windows take half of the inner sheet at that height.

### What the new joint costs
| Place, one room | Joints | Weight of a piece |
|---|---|---|
| Lid, lower edges only | 330 | long box 9.6 kg, half a kilo more |
| Wall tops | 82 | strip 8.7 kg |

## Open questions
- A key that stays tight for a year. We assume it keeps 40% of its tension and found no test that long. In one, tight wooden joints lost a third to a half in [three hours](https://bioresources.cnr.ncsu.edu/wp-content/uploads/2018/06/BioRes_13_3_5608_Hu_Guan_Study_Contact_Force_Relax_Behav_Mortise_Tenon_Joints_13349.pdf)
- Hitting a key inside a box, with about 20 cm to swing. A clamp may be better
- What keeps the upright pins from dropping while a strip is changed
- Upper edges of the boxes. A storm that lifts the lid pulls there. With joints there too a long box weighs 9.8 kg
- Joints that stay tight everywhere else. With every joint 1 mm loose the room moves too much
- A lid for wide rooms
- Boxes 40 cm high: a lot for a floor, but with room for wool, pipes and storage
- Two rooms side by side, and walls that turn a corner inward
- Rain, windows, insulation

## Pieces
Wall strip, long box, short box, pin, ear. Heaviest 9.1 kg. For the new joint: cone pin, cone ring, key.

## To lock
1. Stand the strips in a ring and join them with ears.
2. Lay the boxes on top, so that no two seams meet.
3. Reach through the holes. Push the pins down into the strips and sideways into the next boxes.

## To unlock
1. A strip: pull its pins up into the boxes, take out its ears, slide it in or out.
2. A box: pull its pins, and those of its neighbors that reach into it. Lift it off.

## Not decided yet
- Ears: perhaps those of the cuttlebone
- Feet: calculated with those of the cuttlebone
