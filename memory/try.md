# Things to try

A draft for the plan, from reading done on 27 December 2026. Best first. "Measured" means that we opened the source and saw the number there. "Our sum" means that we worked it out by hand from such a number. "Guess" means guess. Nothing here has been put through our programs.

## Put thick wood around every pin
Our boxes have sheets of 8 mm, and we count 3 kN for each cut of an oak pin. The pin itself is stronger than that: white oak pegs of 25 mm, cut close to the joint, gave way at [16.3 N/mm² on average, 11.6 for the weakest 5%](https://www.tfguild.org/timber-frame-engineering-council/research-reports/view/94/download). By our sum that is about 8 and 6 kN. But the same oak is crushed from the side at only 18.5 and 11.0 N/mm². Our sum for a pin of 24 mm in a single 8 mm sheet: 3.6 kN on average, 2.1 kN for the weakest, before any safety. With 18 mm of wood around the pin it is 8.0 and 4.8 kN. So a pad glued inside the box, at each hole, is worth more than a thicker pin.

We drop it if: a room still passes with only 2.1 kN for each pin, for then the thin sheet is enough.

For us only: barnacle and coral, boxes and the head of the wall strip. `sets/barnacle/form.js`, second number of `pin` (7.5 for each meter is 3 kN a pin; try 5.2) and of `head` (15; try 10.5). In coral, second number of `tie`. These are strengths before safety, so also decide how much safety to take off. Answers [[Q04]] in part. Small to test, medium to draw.

## Make the pins slightly pointed, and drive them again
A pin that gets thicker along its length takes up its own play when it is knocked in further. It needs this, because the pin itself shrinks: from wet to fully dry, white oak loses [5.6% one way and 10.5% the other](https://logbuilding.org/__static/jdj5jdewjhlnq3g3rjrjtm55mzzgdzqx/WoodHandbookMoisture.pdf), while birch plywood changes by only [0.017% for each 1% of moisture](https://jfs.agriculturejournals.cz/pdfs/jfs/2004/02/04.pdf) along the sheet. Our sum: a round pin of 24 mm that dries by 6% gets 0.3 to 0.5 mm thinner, and its hole does not. With a slope of 1 in 10, 5 mm of driving closes half a millimeter. In a Japanese test of house joints, wedges of [5 and 10 degrees held steady, and those of 15 degrees tended to turn](https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/a4be07d9-73ab-449b-96ec-57db48d00b3c/content). 1 in 10 is about 6 degrees. That such a pin still comes out by hand is a guess.

We drop it if: with the lid joints at 0.1 mm of play and all others at 1 mm, snow still moves the room more than 15 mm.

For us only: barnacle, pins between the boxes and into the wall heads. `lock.play` 0.1 for box to box, and add `play` to the entries for `head`. Holes have to be cut with the same slope, in two boxes at once: that is the hard part. Small to test, medium to draw.

## Lift each row of the lid as one beam
A half-laid lid falls because single boxes hang in the air. Lay one row, five long boxes and a short one, on the floor, tie it along its lower edge, and lift it onto two walls. By our sum it weighs 51 kg, so four people carry about 13 kg each, and the tie needs only about 0.8 kN to hold the row's own weight. After that the next row is pinned to a beam that already stands, and nothing hangs. No scaffold is needed, only something to stand on at both ends. We found no test of this. It is our own idea, prompted by [reciprocal roofs](https://en.wikipedia.org/wiki/Reciprocal_frame), which need a prop in the middle until the last beam is in.

We drop it if: a single row on two walls sinks more than 10 mm under its own weight and one person of 100 kg.

For us only: barnacle. `tools/build.mjs barnacle#room row`: add the boxes of a row together instead of one by one, and in `apart` let the lower edges between boxes of one row hold when pulled. Rows are offset, so check that each row ends on a wall at both ends. Getting 51 kg to 2.4 m by hand needs an order of its own: one end first, then the other. Small to test, medium to draw.

## A wooden tie under each row, pulled tight with a wedge
When snow presses on the lid, the boxes are pulled apart at the bottom, just where a plain pin does not hold. A flat strip of wood, running through the lower corner of all boxes in a row, could carry that pull. A wedge at its end presses the row together. In a test, floors of loose boards sagged [almost 50% less](https://figshare.utas.edu.au/articles/journal_contribution/Behaviour_of_locally_post-tensioned_nail_laminated_high_mass_floor_panels_under_serviceability_loads/22978601/1) under everyday load once straps pulled them together. We only read the summary of that one. Wood is better than a strap for us, because our [necklace](#set/necklace) showed that a band stretches more than the wedges can take up. Our sum for full snow, with safety: about 7 kN in each row of a small room, about 14 kN at 6 m.

We drop it if: the room 6 m wide still moves more than 20 mm with the lower seams held.

For us only: barnacle `wide`, and coral `wide`. In `apart` (function `straight` in `sets/coral/form.js`) let the lower edges hold when pulled along the row, or add the tie as a stick 24 × 60 mm. This also answers how two boxes hold when they are pulled apart. The catch: a box can only leave after its tie is out ([[F07]]), so run `change.mjs gone` with a whole tie missing. Medium.

## Press the walls down between lid and foot
In a test of walls 5.4 m long made of loose plywood boxes, a load of [8.3 kN on each meter](https://uploads-ssl.webflow.com/612569c3243035968aaf61f1/63bd2241fcfa44e1789937c6_BRE_WikiHouse%20Structural%20Testing%20Report.pdf) on top made the plain wall [45% stiffer and the wall with windows 110% stiffer](https://engrxiv.org/preprint/download/2266/4446/3381). Pressed joints have no play. We can press without weight: a wooden tie inside some wall strips, from the box above to the foot, with a pair of wedges that a hand can reach. It also holds the lid down, which the plain pins cannot do. This aims at the storm, where tight lid joints alone still leave 23 mm.

We drop it if: with tight wall heads and feet, the worst storm still moves the room more than 20 mm.

For us only: barnacle, all other joints loose. Set `play` 0.05 for `head` and `foot`, and let `head` hold when pulled. If that works, find how few strips need a tie: corners and door sides first. Pressing with 8.3 kN a meter would mean about 3.3 kN in every strip, and more at first, because wood gives way over time. Medium.

## Slanted bow ties across the seams
A bow tie holds two pieces when they are pulled straight apart, and comes out with a few taps. The builders of WikiHouse changed from pegs to bow ties and found the joint [23% stiffer and 61% stronger](https://wikihouse.substack.com/p/weeknotes-29). One tie of 18 mm plywood held [6.2 to 8.2 kN when pulled](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12566597/). But it first moved 2 to 3 mm until it sat. That is worse than our loose joints. So ours should get narrower from one face to the other, like a cork, and be driven until both sides press. That a slanted tie removes the 2 to 3 mm is a guess. We found no test of one.

We drop it if: with 1.5 kN for each millimeter, as measured for a straight tie, and hardly any play, snow still moves the loose room more than 15 mm.

For us only: barnacle, lower seam between boxes, one tie for each 40 cm, set in the thick pads of the first idea. For box to box: `pull` [3.75, 15], `play` 0.1, and nothing in `apart` for that way. The 1.5 kN a mm is from [the builders' own guide](https://www.wikihouse.cc/engineering/bow-ties). It is the rival of the wooden tie: test both, draw one. Medium.

## Use very dry pins
This costs almost nothing. The approved German block system Triqbriq asks for [beech dowels with at most 8% moisture in timber of 12 to 20%](https://triqbriq.de/wp-content/uploads/2022/07/Allgemeine-bauaufsichtliche-Zulassung.pdf). The dowels take up moisture from the wood around them and swell tight. By our sum, an oak pin of 24 mm that goes from 6 to 10% gets 0.2 to 0.3 mm thicker. The same thing happens backwards in a heated winter, so it helps a slanted pin but does not replace it.

We drop it if: a pin that has swollen can no longer be pushed out by hand. Only a real pin can show that.

For us only: all sets with oak pins. A rule for making them, no value in a form. The first thing worth trying with real wood: ten pins, one board, one dry winter. Small.

## Expect the grip to fade, and tighten twice
Tight joints relax quickly. Tenons pressed into tight holes lost [31 to 51% of their pressure within three hours](https://bioresources.cnr.ncsu.edu/wp-content/uploads/2018/06/BioRes_13_3_5608_Hu_Guan_Study_Contact_Force_Relax_Behav_Mortise_Tenon_Joints_13349.pdf). The tighter they were, the smaller the share they lost. Bridge decks of planks pressed together by steel rods are designed for [60% loss over their life](https://www.dot.state.mn.us/bridge/pdf/insp/USFS-TimberBridgeManual/em7700_8_chapter09.pdf). So a wedge should be driven again the next day, once more after the first dry winter, and then once a year. And no test of ours should count on the pressure itself, only on the play being gone.

We drop it if: a room with every joint at 0.3 mm of play still passes, for then one tightening is enough.

For us only: barnacle, cuttlebone, hive lever. Two cases for each set: just tightened (`play` 0.05) and forgotten for a year (`play` 0.3 to 0.5, a guess). Only the second one counts as a pass. Small.

## Turn every second box, so that the lid carries both ways
In the lid all long boxes lie the same way, and across them only the pins carry. If boxes lie crosswise in turn, like a woven mat, each seam ends against the side of another box. A thesis from Eindhoven designed floors from plywood modules of 60 cm that rest on each other in this way, aiming at less than 10 kg for each. For [5.4 m it calculates a sag of 19.7 mm where 21.6 are allowed](https://pure.tue.nl/ws/files/350868549/EMBARGO_Pieloor_0904769_ABP_Moonen_MSc_thesis.pdf), with a floor only 26 cm deep. It was calculated, not built, and the author warns that play in every joint adds up as the floor grows.

We drop it if: the lid of the small room moves less than 10% less than today.

For us only: barnacle `room` and `wide`. A second pattern in `boxes` (`sets/coral/form.js`, the part for `roof`), boxes in pairs, turned like a parquet floor. Then `tools/leave.mjs`: every box must still come out upward. In the thesis the modules slide in sideways like a puzzle, and the last one is a special piece, so copy the pattern and not the joint. Medium.

## Give each box a ledge to rest on
If a box has a strip of wood along its lower side, and the next box has one along its upper side, the new box lies on the old one before any pin is in. It cannot fall through, and both hands are free for the pins. This does not hold a row up by itself: something still has to carry the first box. So it goes together with rows that are lifted as beams. Our own idea, nothing measured.

We drop it if: a box can no longer leave upward on its own, or more than 4 of the boxes in a lid have to go first.

For us only: barnacle. Draw the ledge 2 cm deep, then `tools/leave.mjs barnacle#room` with the ledge in the outline. A ledge on two sides of each box fixes the order of building and of taking apart. That may cost too much of [[F15]]. Medium.

## One light prop that moves along
The plainest answer for the lid: a beam on two legs under the row being laid, moved on when the row is closed. Round roofs of poles are built with a single prop in the middle. Our rule is to do without a scaffold, but a prop that two people carry is a shared tool, and [[N10]] allows one. It is also the fair rival for every cleverer idea above.

We drop it if: the lid stands at every step without it.

For us only: barnacle and coral. `tools/build.mjs`: a stick under the middle of the row in work, gone after the next row is pinned. Record the most it carries, and how many rows need it. Small.

## Offset the holes a little, so that the pin pulls
Carpenters drill the hole in the tongue a few millimeters off, so that the pin draws the joint shut. In the one test we could open, [two joints with 3 mm of offset were stiffer at the start and just as strong](https://www.tfguild.org/timber-frame-engineering-council/research-reports/view/94/download), but one of them split before it was loaded. Plywood splits less easily than a plank, so 1 mm may be safe. That is a guess. It suits places that are opened seldom: feet and wall heads.

We drop it if: the pin does not come out by hand after a winter, or more than 1 of 10 real samples splits.

For us only: cuttlebone pegs in the long tongues, barnacle feet. `play` 0.05 for `foot`. A slanted pin does the same with less force, so try that first. Small.

## Test with softer pins
We worried about how strong an oak pin is. Its stiffness may matter more. Oak pegs of 25 and 32 mm in thick boards, each cut once, gave [1.0 to 2.1 kN for each millimeter](https://vtechworks.lib.vt.edu/bitstreams/e2ac9201-5299-4cb8-aa24-bad31982292a/download), and the author calls the values extremely variable. The same pegs held 6.5 to 13 kN. Our barnacle counts 1.6 kN a millimeter for each pin, which is in the middle. Thin sheets are likely softer.

We drop it if: with 1.0 instead of 1.6 the room moves less than 2 mm more.

For us only: barnacle `pin` first number 2.5 in place of 4, `head` first number 5 in place of 8. Coral `tie` in the same way. For the frame sets, `JOINT.hold` in `engine/look.js` is 5 for two cuts; the pegs above suggest 2 to 4. Do this before drawing any new joint. Small.

## Screws in the ground, tested by pulling
Steel in the ground is allowed, and ground screws need no concrete and come out again. One maker lists [42 kN upward for a screw of 76 mm](https://solarearthscrew.com/technical-guide/load-calculation/how-much-weight-can-ground-screw-hold/) in medium dense soil, as quoted by another seller. These are sellers' numbers, and the same page says that loose sand or soft clay gives less, sometimes by a lot. So the useful idea is the test: pull each kind of screw on the spot with a lever, to twice what it must hold, before building on it. Gravel boxes are no answer: our [filled feet](#research/dropped) would need 13 tonnes for a small house.

We drop it if: the pull at one foot is more than half of what a screw holds in a test on the spot.

For us only: all sets, foot. Read the largest upward pull at a corner and beside the door from the runs, and compare it with `foot.up` (30 kN a mm and 54 kN for each meter in the barnacle). Answers [[Q02]] in part. Medium.

## Lapped cover outside, air between wet planks
For walls and roofs: in a test with a fan and spray, a cover with open joints let through [bucket after bucket, where most covers tested that way do not fill one](https://www.buildingenclosureonline.com/articles/85914-how-much-rain-does-a-rainscreen-screen-part-2). So every sheet should lie over the one below, and no pin should go through the cover. For the balcony: where two pieces of maple lay flat on each other outside in the shade, [rot could be seen after 68 weeks](https://research.fs.usda.gov/download/treesearch/26008.pdf). The three planks of a post in the mangrove lie just like that. Rings between them would let the air through.

We drop it if: rings of 1 cm between the planks bring a front post above 100% of its strength.

For us only: mangrove, front post, `sets/mangrove/sums.js`: the post needs its planks to work as one ([[F19]]), and gaps bend the pins. The 1 cm is a guess, we found no measured gap. Cover: all sets, only to draw. Medium.

# What was of little use

- **Swelling dowels of pressed wood.** Papers say they tighten themselves when wet. We could not open the one with the numbers, and pressing wood needs heat and machines.
- **Wooden cams, wooden screws, quarter-turn pins.** We found patents and steel fittings, no measured wooden one.
- **Interlocking flat vaults.** Clever, but the blocks push outward and need a strong rim. The paper we opened tested small printed models.
- **Nets of short planks (Zollinger).** They need little scaffolding, but make a curved roof, not a floor.
- **Brikawood and Gablok.** Only advertising and news, no tests.
- **U-Build.** Boxes with bolts that are lent out and come back. A good example of reuse, but steel bolts, and no measurements.
- **Beetles with wing cases like a jigsaw.** Nice pictures. We did not open the paper, and nothing in it seemed to help against play.

# What we could not find

- How much a wooden wedge loosens in a year indoors.
- At which slope a wedge creeps out when the wood swells and shrinks.
- Friction of oak on birch plywood. The general figure for smooth dry wood is [0.3 to 0.5](https://logbuilding.org/__static/jdj5jdewjhlnq3g3rjrjtm55mzzgdzqx/WoodHandbookMoisture.pdf).
- Oak pins in thin birch plywood. A thesis from Stockholm on birch plywood exists, but was closed to us. The nearest: 16 mm oak pegs through 18 mm plywood between thick timber, [5.5 to 5.8 kN for each peg, cut twice](https://eprints.whiterose.ac.uk/124978/1/Advances%20in%20Structural%20Engineering%20Paper%20No%2009-1044.pdf), if the peg is far enough from the end.
- Oak pins of 4 cm. The thickest we found measured is 32 mm.
- Any system of small boxes that was taken apart and measured again when rebuilt.
- A floor of small boxes laid without a prop, with a report of how it went.
