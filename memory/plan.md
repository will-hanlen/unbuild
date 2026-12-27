# Roadmap

The plan, W... The site shows it. An entry that is done gets `status: answered by F..` and goes from the page. `answers` names the open questions it works on.

# Now
What we are working on at the moment.

## W01 A joint for boxes that stays tight
status: open
day: 2026-12-27
answers: Q03

The lid of the [barnacle](#set/barnacle) is far too soft with plain pins. We have drawn a new joint: a pin with a cone at each end, tightened by one key. With it a room passes the three storms and snows we tried, but only while the joints are freshly tightened. A dry winter makes them loose again. We are looking for a joint that follows the wood when it shrinks, or for a room that passes with 0.3 mm of play.

Enough when: one room stays under 20 mm in every storm and snow, with joints that nobody has touched for a year.

## W02 Put a building up piece by piece, on the computer
status: open
day: 2026-12-27
answers: Q01

Until now we tested finished buildings. A new program adds one piece after the other and checks after each that everything still stands. The walls of the barnacle do well. Its lid does not, before it is complete.

Enough when: one room of each set we work on has an order in which it stands after every step, and we can say where a prop is needed.

## W03 Learn from people who solved parts of this
status: open
day: 2026-12-27
answers: Q03, Q04

Carpenters, furniture makers and engineers have long dealt with joints that get loose, with floors made of short pieces, and with houses that come apart. We are collecting what they measured, and turning it into changes we can test.

Enough when: every number we guessed for a joint has a measured one beside it, or we know that nobody has measured it.

## W10 A skin that keeps the rain out
status: open
day: 2026-12-27
answers: Q05

Every seam is a place where water can get in, and the skin of a building wears out first. We have drawn a first set for it, the [pine cone](#set/pinecone): wooden scales that overlap, each of which can be replaced alone. Its feet are not tied to the house yet, and we do not know how far wind drives water up between the scales. A second set, the [bat wing](#set/batwing), is a skin of stretched cloth. We think cloth belongs on the roof and scales on the walls ([[F29]]). Next: the eave where the two meet, the foot of the ribs, which is open in both sets, and the place where a low roof meets a higher wall.

Enough when: a roof and a wall are drawn with a way for the water at every seam.

## W14 Put thick wood around every pin
status: open
day: 2026-12-27
answers: Q04

An oak pin is stronger than we thought, and a thin sheet is weaker. In tests on [white oak pegs](https://www.tfguild.org/timber-frame-engineering-council/research-reports/view/94/download) the wood is crushed from the side long before it is cut. By our sum one sheet of 8 mm holds a pin with 2 to 3.6 kN, and 18 mm of wood holds it with 5 to 8. We count 3 kN everywhere. So a block glued around each hole may be worth more than a thicker pin.

Enough when: every pin in the sets we work on sits in wood that holds the 3 kN we count, with safety, and no piece weighs more than 10 kg.

# Next
What we take up as soon as something above is done.

## W04 A way out for every piece of the cuttlebone
status: open
day: 2026-12-27
answers: Q01

Only 61 of the 151 plates in one room of the [cuttlebone](#set/cuttlebone) can come out without moving others first. The short strips and the tiles over the walls are caught. They need a different joint.

Enough when: every plate can come out on its own, and the room is as stiff as before.

## W05 A lid for wide rooms
status: open
day: 2026-12-27

Shops, workshops and halls need wide rooms. A barnacle room 6 m wide moves {barnacle/wide mm}, and we allow 20. We want to try deeper boxes, ribs under the lid, and a band that pulls the boxes together.

Enough when: a room 6 m wide stays under 20 mm, and every box can still come out.

## W15 Lift each row of the lid as one beam
status: open
day: 2026-12-27
answers: Q01

Single boxes hang in the air while a lid is laid. On the floor they do not. One row of six boxes, tied together along its lower edge, weighs about 51 kg. Four people could lift it onto two walls, and the next row is fastened to it. The tie would also carry the pull that opens the seams under snow.

Enough when: a row on two walls sinks less than 10 mm under its own weight and one person, and the room stands after every row.

## W16 Press the walls down between lid and foot
status: answered by F25
day: 2026-12-27

A joint under pressure has no play. In a [test of walls](https://engrxiv.org/preprint/download/2266/4446/3381) made of loose plywood boxes, weight on top made a plain wall 45% stiffer and a wall with windows 110%. We could do the same without weight, with a wooden tie and wedges inside a few wall strips.

Enough when: the worst storm moves the room less than 20 mm, with ties in no more than every third strip.

## W17 Turn every second box
status: answered by F25
day: 2026-12-27

In our lids all long boxes lie the same way, so across them only the pins carry. If they lie in turn like a woven mat, each seam ends against the side of another box. A [thesis from Eindhoven](https://pure.tue.nl/ws/files/350868549/EMBARGO_Pieloor_0904769_ABP_Moonen_MSc_thesis.pdf) calculated such a floor for 5.4 m.

Enough when: the lid moves at least a tenth less than today. Otherwise we drop it.

## W18 Let the wind come from more directions
status: open
day: 2026-12-27

Rooms that only just pass our quick look can fail when the wind comes from a direction in between ([[F30]]). We calculate the single cuttlebone room and the two rooms side by side with wind from 36 directions, and add this to the test of every set that passes the first one. `tools/turns.mjs` does it.

Enough when: every building that we call passing has been calculated with wind every ten degrees.

## W06 Stronger hidden cards for the hive
status: open
day: 2026-12-27

When wind blows straight into an open side, the thin cards that lock the plates of the [hive](#set/hive) carry {hive/into over} too much. Stronger ones would be enough by our calculation. They still have to be drawn and weighed.

Enough when: the cards are drawn, no plate weighs more than 10 kg, and all rooms with one open side pass.

## W07 A foot that holds a light house down
status: open
day: 2026-12-27
answers: Q02

A light house can lift off in a storm. We know how hard the wind pulls, and the cuttlebone has a first drawing of a foot. We want one kind of foot that works for several sets.

Enough when: one foot holds the worst storm in ordinary ground, and two people can put it in and take it out.

## W08 One frame inside, one outside, on a real room
status: open
day: 2026-12-27

The [shelf fungus](#set/fungus) and the [mangrove](#set/mangrove) are drawn next to imagined walls. Now they have to meet a real set: holes in the ceiling for the furniture, slits in the edge of the floor for the balcony.

Enough when: one barnacle room carries both and still passes its tests.

## W09 Check our programs against real experiments again
status: open
day: 2026-12-27
answers: Q09

Our older program was compared with six published experiments. The programs we use today were not.

Enough when: all six are calculated again, and the page on how we test says how far off each one is.

# Later
What has to wait until a set is good enough.

## W11 Pipes and wires that move with the walls
status: open
day: 2026-12-27
answers: Q07

There is room for them in the deep floors, and behind the furniture. Nobody has drawn yet how a sink or a lamp moves from one wall to another.

Enough when: a sink moves to another wall in a drawing, and no wall has to be opened for it.

## W12 Fire, and the way out
status: open
day: 2026-12-27
answers: Q06

Thin plywood burns fast. This decides how tall and how close together such buildings may be.

Enough when: we know how long each piece lasts in a fire, and every drawing of a tall building shows two ways out.

## W13 A fair way to compare the sets
status: open
day: 2026-12-27
answers: Q08

A set can be strong and still be dull, or clever and impossible to take apart. We want to put the same few questions to every set and show the answers side by side.

Enough when: one table shows every set we have calculated, and the best set is not only a matter of taste.
