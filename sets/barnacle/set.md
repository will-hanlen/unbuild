---
name: Barnacle
state: fails some tests
shape: Board on edge
holds by: pin
top: up, room, inside
---
Thin upright strips stand in a ring, and a lid of light boxes lies on them.

## The idea
A barnacle lives in a ring of upright plates and closes it with a lid. We took the best half of two other sets: thin walls like those of the [cuttlebone](#set/cuttlebone), and floors laid from boxes like the [coral](#set/coral).

Pieces touch only with flat sides. So nothing hooks into its neighbors, and nothing is caught.

## Does it work?
**These numbers are too good.** We found on 27 December 2026 that our program counted each joint between two boxes four times. Counted once, one room fails under snow. We are calculating everything on this page again.

Partly. These are quick looks. One room uses {barnacle/room share} of its strength and moves {barnacle/room mm}, and we allow 20. Two storeys use {barnacle/up share}, with twice as many ears between the strips. A room 6 m wide sags too much under snow, {barnacle/wide mm}.

Loose joints are its weak spot. When every joint is one millimeter loose, the room moves {barnacle/loose mm}. Even if only the upright seams are loose, it moves {barnacle/ears mm}, just over the limit.

We also took out each of the 107 pieces of one room, one at a time, in weaker weather. The room always stood, used at most 49% of its strength and moved at most 26 mm.

Which joints need to be tight? Mostly those between the boxes of the lid. If only they are tight and all others are loose, the room moves 25 mm in the wind that is worst for it, instead of 39. The other joints matter much less.

Once its pins and ears are out, every strip and every box can come out on its own, in one room and in two storeys.

## A joint that pulls tight
Plain pins cannot do this, so we drew three joints that can. The numbers are sums by hand (`sets/barnacle/sums.js`), many of them from guesses, and no room has been calculated with them yet.

- **Two cones and a key** is our choice. A pin with a head like a cone goes through both boxes. A loose ring on its other end, also a cone, is pushed in by a flat key. That centers the pin in both holes, so one key makes the joint tight in every direction. With five joints on each meter of seam it holds a pull of about 9 kN and gives 1 mm for every 11 kN, even when no tension is left in it.
- **A bow tie** driven in from the room below holds about twice as much. But only friction keeps it from falling out, it does not hold up and down, and it cannot reach the upper edge of a box.
- **A turning cam** needs only one hand in one box. But it presses on oak across the fibers, where wood is soft. It has to sit higher in the box, so the seam opens more easily. It holds about 7 kN and is half as stiff as the cones.

No joint stays tight by itself. In a dry winter the wood shrinks by more than the joint can spring back, and the cones become 0.2 to 0.3 mm loose until somebody taps the keys again. The blocks around the pin have their fibers along the pin, because wood hardly shrinks that way. They go through the sides of the boxes and touch each other. With the two sides squeezed between them the joint would become twice as loose, for plywood shrinks most through its thickness.

The same pin, ring and key also hold a box down on a wall strip, two for each strip. The head of the pin is in the box, and the key is driven from the room, through a small window near the top of the strip. One joint holds about 2.9 kN upward. When the key is out, the pin goes up into the box and the strip can leave. For this the strips have to stand 4 cm further in than we calculated, and the windows take away half of the inner sheet at that height. We have not calculated what that does.

What it costs: 330 joints for the lid of one room, only along the lower edges, and about half a kilo more for each long box, 9.6 kg in all. The wall tops need 82 more, and make each strip 8.7 kg.

## Open questions
- Will a key stay tight for a year? Our sum assumes that it keeps 40% of its tension. We found no test that lasted a year. In one test, tight wooden joints lost a third to a half in [three hours](https://bioresources.cnr.ncsu.edu/wp-content/uploads/2018/06/BioRes_13_3_5608_Hu_Guan_Study_Contact_Force_Relax_Behav_Mortise_Tenon_Joints_13349.pdf).
- Hitting a key inside a box. There are about 20 cm of room to swing. A clamp that squeezes may be better.
- What keeps the upright pins from dropping back down while a strip is changed.
- The upper edges of the boxes. A storm that lifts the lid pulls there, and joints there too would bring a long box to 9.8 kg.
- Joints that stay tight everywhere else. When every joint is one millimeter loose, the room moves too much.
- A lid for wide rooms.
- A box is 40 cm high. That is a lot of height for a floor, but there is room inside for wool, pipes and things you store.
- Two rooms side by side, and walls that turn a corner inward.
- Rain, windows and insulation.

## Pieces
Wall strip, long box, short box, pin, ear. Heaviest 9.1 kg. For the new joint also a cone pin, a cone ring and a key.

## To lock
1. Stand the strips in a ring and join them with ears.
2. Lay the boxes on top, so that no two seams meet.
3. Reach through the holes and push the pins down into the strips and sideways into the next boxes.

## To unlock
1. A strip: pull its pins up into the boxes and take out its ears. Then slide it into the room or out of it.
2. A box: pull its pins, and those of its neighbors that reach into it. Then lift it off.

## Not decided yet
- The ears. They could be those of the cuttlebone.
- The feet. We calculated with those of the cuttlebone.
