# Now

Rewrite this file at the end of every session. Keep it under a page.

## State, 28 December 2026
- This folder is the project. The old one is an archive: read it when something is missing here, do not work in it.
- **[Banyan](#set/banyan) is the main set.** It stands at four storeys with keys that a hand can reach ([[F43]], [[F44]]). Its bands stand on jambs now ([[F47]]): four storeys without any walls, 93% of the strength used. The hall in the grid fails since a mistake in `hill.mjs` was mended ([[F53]], [[F50]]). `jambs: false` in `form.js` is the version before. The overview shows the hill of four storeys as a village (`sets/banyan/village.js`): only the frame is calculated.
- Its tests: `tools/hill.mjs` (whole hills, pair by pair), `tools/joint.mjs` (one key), `tools/slotted.mjs` (one plate with its slots). `hill.mjs gone` takes out every plate in turn, half an hour on two threads.
- [Cuttlebone](#set/cuttlebone) rests. The [hive](#set/hive) is the only set with a detailed test.
- The storm grows with height in all tests ([[E05]]).

## Next
The plan that everybody can read is `plan.md`. Here are only the details for whoever does the work. Change both.
1. **Banyan.** A key with rounded sides for lids that turn. Slots in a jamb. Finer net, wind from 36 directions, one plate gone at four storeys. No trees on buildings (N35). Then floors between the bands, stairs, windows in a niche, rain.
2. **The village.** It gives water for 22 of 50 people and food for few ([[F48]]). Next: water used twice, more panels, the land around it. Soil is most of the load. The lightest frame we found falls in a storm once the soil is gone ([[F45]]).
3. **Order of building.** First the theory. Later: props are allowed, and a half-built state that only just balances must be found by pushing it a little.
4. **Hive.** Stronger hidden cards: 3.24 kN a meter in place of 2.43 brought wind into an open side from 108% to 95% ([[Q01]], [[Q02]]).
5. **The other layers.** Fungus, Mangrove, Pinecone and Batwing are drawn, with hand sums beside them ([[N31]]). They were made for rooms of the hive: which of them fit a banyan?

## Left in the old project
- Exact definitions of 16 sets, with rules for their buildings (`web/engine/rules.js`, `web/sets/define`).
- The Tree kit with its interiors, water and power, and the sails ([[D09]], [[D08]]).
- The model of Leaf, and the hive bar made of two flanges on a spine.
- Searches for loose pieces, prices, warmth, handling times.

## Do not
- Trust a quick look as proof. It is for finding out what is worth more work.
- Count a saving before every piece is counted. The limbs looked 18% lighter until their own plates were in the sum.
