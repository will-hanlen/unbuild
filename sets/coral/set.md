---
name: Coral
state: fails some tests
shape: Box
holds by: pin
top: up, inside, room
learned: One closed box can be wall, floor and roof, and slides out alone. Plain pins leave the seams between boxes far too soft.
---
One closed box, laid like bricks, is wall, floor and roof.

## The idea
| Corals | many small, complete cups side by side |
| Box | light plywood, 80 × 40 × 40 cm |
| Joint | whole sides touch, so a simple pin through both is enough |
| Seams | none runs through two layers |

## Does it work?
No. Quick looks.

| Building | Strength used | Movement, limit 20 mm |
|---|---|---|
| One room | **{coral/room share}** | **{coral/room mm}** |
| Two storeys | **{coral/up share}** | |
| Room 6 m wide | | **{coral/wide mm}** |
| One room, joints 1 mm loose, not a third | | **{coral/loose mm}** |

The new joint of the [barnacle](#set/barnacle) may help here too. Not calculated yet.

### Our first numbers were wrong
They were much better, for two reasons.

- Plain pins held boxes that are pulled straight apart.
- The program counted each joint between two boxes four times.

### Taking boxes out
Once its pins are pulled, every box slides out alone, in one room and in two storeys.

### What we gave up
| Longer boxes from thinner sheets | looked fine until calculated more finely. The sheets bend too much |
| Open boxes as shelves, in the roof | do not work at all |
| Open boxes as shelves, in the walls | nearly work. The frame around the opening must be much stronger |

## Open questions
- Wood: about 1.8 tons for one room, almost twice a room of the [cuttlebone](#set/cuttlebone)
- About 1,300 pins for one room. Fewer not tried
- A roof for wide rooms
- A box with an open front and a strong frame, for walls that are shelves
- Rain, windows, insulation

## Pieces
Long box, short box, pin. Heaviest 9.1 kg.

## To lock
1. Lay the box so that it covers the seam below.
2. Reach through the hole and push the pins into the boxes beside, above and below it.

## To unlock
1. Pull the pins back, and those of the neighbors that reach into this box.
2. Slide the box in or out.

## Not decided yet
- The exact shape of the pin, and thicker wood around it
- The feet on the ground
