# Now

Rewrite this file at the end of every session. Keep it under a page.

## State, 27 December 2026
- This folder is the project. The old one is an archive: read it when something is missing here, do not work in it.
- Both programs run here: the quick look, and the detailed test of the hive with its cards, keys, lever and floors. Both give the same numbers as the Python programs they replace.
- The hive's 20 tests were calculated again with the lever as drawn.
- `tools/change.mjs` repeats the cuttlebone's tests with one plate gone and of changes step by step. The numbers are those of the old project. `edge` adds up single edges.

## Next
The plan that everybody can read is `plan.md`. Here are only the details for whoever does the work. Change both.

Two sets are always in work ([[N05]]): the hive goes deep, the cuttlebone is the new one.
1. **Cuttlebone.** Only quick looks so far. Upright seams and feet do the work ([[F12]]), every second key and peg went, the foot has a first drawing. Only 61 of 151 plates can leave alone ([[F15]]): the short strips and the tiles over walls are caught. Next: a joint that lets them go; draw keys and pegs that pull tight and can be driven in again (tongues with slanted sides); only the ears may stay loose ([[F13]]). Then the corner where four strips meet on a pin, now the most loaded joint, and the 6.2 m room, a millimeter too soft. After that a detailed test with holes in the tile, and somebody who tries to prove it wrong.
   **Coral** is a third set, tried once: simple, but heavy. Next only if somebody finds a lighter box, a wide roof, or a wall box with an open front ([[F14]]).
2. **Hive.** Draw and weigh stronger hidden cards: 3.24 kN a meter in place of 2.43 brought wind into an open side from 108% to 95% ([[Q01]], [[Q02]]). Two open walls side by side are a little too soft.
3. **Order of building.** A program that puts up a room piece by piece and checks that it stands after each ([[Q01]]). The quick look is fast enough for that.
4. **The other layers: skin, interior, gardening.** Sets for one layer of a building ([[N31]]), on one spacing of holes ([[N30]]). Shelf fungus, the inside, is drawn, with sums in `sets/fungus/sums.js`. Next: fewer pins, planks from plain sawn wood, a hole for the pins in the ceiling of a frame, a stair. Mangrove, the outside, is drawn too, with sums in `sets/mangrove/sums.js`: a frame on its own posts that is a balcony or a greenhouse ([[F19]], [[F20]], [[F21]]). Next there: swaying along the house, slits in the floor edge of a real frame, a rain cover for the wall behind, stairs. Pine cone, the skin, is drawn, with sums in `sets/pinecone/sums.js` ([[F26]]). Next there: a tie for the feet of the ribs, the joint between rafter and post, what holds corner boards and ridge caps, a collar where the ties of a balcony pass, and the longer ties of the mangrove. Bat wing, a skin of cloth, is drawn, with sums in `sets/batwing/sums.js` and the outline of its cloths in `sets/batwing/shape.js` ([[F27]], [[F28]], [[F29]]). Next there: the eave where cloth on the roof meets scales on the wall, the fold over a rib where a low roof meets a higher wall, a foot tie for both skins, the sleeve for the ties of the mangrove, and corners for the hive.
5. Calculate the six real experiments with the programs used now ([[Q09]]).

## Left in the old project
- Exact definitions of 16 sets, with rules for their buildings (`web/engine/rules.js`, `web/sets/define`). The check that a piece can slide out is now here, `tools/leave.mjs`, for the cuttlebone and the coral. The hive is still to come.
- The Tree kit with its interiors, water and power, and the sails ([[D09]], [[D08]]).
- The model of the Palm leaf, and the hive bar made of two flanges on a spine.
- Searches for loose pieces, prices, warmth, handling times.

## Do not
- Trust a quick look as proof. It is for finding out what is worth more work.
