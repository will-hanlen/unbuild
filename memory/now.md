# Now

Rewrite this file at the end of every session. Keep it under a page.

## State, 1 January 2027
- This folder is the project. The old one is an archive: read it when something is missing here, do not work in it.
- **[Basalt](#set/basalt) is the main set ([[N40]]), and the aim is a real commune off the grid.** [Banyan](#set/banyan) has the only whole house. The table in [[W26]] says what 24 people need, what we have and what is missing. Start there.
- Three buildings are drawn piece by piece in `sets/banyan/house.js`: a house for eight, a common house, a storehouse. Drawing, count, weight and tests come from the same list.
- **They stand in our calculations:** wind, snow, soft joints, any one plate gone, one room burned out ([[F57]], [[F60]], [[F76]]). Keys carry up to 95% in the common house. Nothing has been built.
- Nothing may be drawn without size, weight, joint and place. `tools/check.mjs` tests it for all three: collisions, bare spots, floating pieces, a floor under every step, doors that open, furniture that rests on something.
- **New: [Limpet](#set/limpet)**, a round room under cloth, tightened with straps ([[F82]], [[F83]]). One room stands in our calculations. No answer yet for fire and doors ([[W30]]). Its list of pieces is `house.js`, tests: `count`, `storm proof`, `sums`.
- **Basalt** is a fork of Banyan for other shapes: trunks of three plates, rooms with six sides ([[F84]]). Only a frame, no floors yet. **The edge of a plate with its key is now the standard ([[F86]]).** Pieces come out after at most two others ([[F88]]). Its post may get twelve equal sides ([[F89]], tests `twelve` and `reach` in `jumps/six`), once its slots are stronger. Next: pieces that are not walls, by the same rule ([[W33]]), then floors and a hall ([[W31]]). Tests in `sets/basalt`: `count`, `storm`, `gone`, `five`.
- [Cuttlebone](#set/cuttlebone) and the [hive](#set/hive) rest.

## How to test Banyan
| Question | Program in `sets/banyan` |
|---|---|
| Do pieces collide, float, leave gaps? | `count`, `held`, `cover` |
| Can people walk, open doors, sit? | `walk`, `swing`, `rest` |
| What does each piece carry, by hand? | `hand` |
| What does a fire in a room reach? | `fire`, then `tools/hill.mjs` with those plates gone |
| Water, frost, heat, wood, power | `water`, `frost`, `summer`, `year` |
| Material and hours | `stuff` |

After any change of the frame, the clay or the ceilings: calculate all 19 kinds of weather again with the clay on its plates.

## Next
The plan everybody can read is `plan.md`. Change both.
0. **Basalt becomes a house:** floors, roof, skin, pieces that are not walls ([[W31]], [[W33]]).
1. **Walls without clay** ([[N41]], [[W34]]), and fire between two homes ([[W28]]).
2. **What still has no hold** ([[W29]]): tubs and barrels, the boards beside a front door.
3. **Living:** warm water, shade before the windows, a pond or well, where batteries stand.
4. **Look again at the hook of the skin.** Two of its sums were changed while it failed them ([[F78]]).
5. **The simulator** ([[W27]]): a second program, a finer net, creep.
6. The order of building with every hand at its place. The halls and the court on real ground.

## Do not
- Trust a quick look as proof. It is for finding out what is worth more work.
- Trust that a piece is held because it touches something. The tables touched, and would have fallen apart ([[F81]]).
- Leave a kind of piece out of a test without saying so. Slanted pieces were left out, and the stairs ran through a wall.
