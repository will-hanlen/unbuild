# Decisions

Choices already made. To change one, add a new entry and set the old one to `status: replaced by N..`.

## N01 Search for sets, not for one design
status: holds
day: 2026-12-27

The project compares sets of pieces by what they can build. Any single design is only one candidate.

## N02 A set is the shapes of its pieces and what they are made of
status: holds
day: 2026-12-27

Everything else, such as weight, strength and price, is worked out from these two.

## N03 Each kind of building may use the set that suits it
status: holds
day: 2026-12-27

Sets may differ, but should be able to join through one shared lock.

## N04 Structure first
status: holds
day: 2026-12-27

First the frame that stands. Then insulation, water, power, and much later food.

## N05 Always two sets in work
status: holds
day: 2026-12-27

One goes deep, one is new and starts from an idea in nature. Quick looks first; trying an idea must take minutes.

## N06 Wood only, joined without steel
status: holds
day: 2026-12-27

Only the anchors in the ground may be steel. Parts cut by computer are fine if they are simple to make and can be used again.

## N07 No piece above 10 kg
status: holds
day: 2026-12-27

So that one person can carry any piece.

## N08 At most 40 kinds of piece
status: replaced by N38
day: 2026-12-27

Counted by outline and holes. Fewer is better, but do not drop a useful piece only to lower the count.

## N09 Nothing is cut on site
status: holds
day: 2026-12-27

Roofs and slopes come from whole pieces. Boards slide past each other, cloth folds.

## N10 Walls, floors and furniture are changed by hand, from inside
status: holds
day: 2026-12-27

The frame may take two to four people and one shared tool.

## N11 Judge a frame by how it changes
status: holds
day: 2026-12-27

The test is to add a room, open a wall or add a storey, not only to leave a piece out.

## N12 Looking after it once a year is fine
status: holds
day: 2026-12-27

Tightening wedges and straps once a year. A lean of 2 cm for each storey in the worst storm is fine too.

## N13 Skin, insulation and frame are separate
status: holds
day: 2026-12-27

The skin works like a good rain jacket, in parts that can be replaced one by one. It ties to the frame, not to the ground. Pipes and wires stay in sight.

## N14 Any angle is welcome
status: holds
day: 2026-12-27

Six-sided rooms, slopes and curves are fine if they are simpler or better. Large gaps between storeys are fine too.

## N15 Large, high rooms
status: holds
day: 2026-12-27

Indoor windows and balconies that look through several storeys.

## N16 Grow like a hill
status: holds
day: 2026-12-27

The long aim is a small town that grows wide as it grows tall. Start with single houses, a village, and buildings for fewer than 50 people.

## N17 Large sails are only for shade
status: holds
day: 2026-12-27

They stand between buildings and come down before a storm.

## N18 Calculate loads where they really act
status: holds
day: 2026-12-27

Before calling a frame promising: loads on the sticks themselves, the joint added up, the whole knot drawn, few ends in each knot.

## N19 Joints must work when loose
status: holds
day: 2026-12-27

Wood warps and shrinks. Prefer joints that are pushed in and wedged, or squeezed by a lever, over ones that need an exact fit.

## N20 Drawings are plain
status: holds
day: 2026-12-27

Pieces in fixed colors on a blue ground. The same piece has the same color everywhere. No trees, props or pretty light. The one exception is `site/dream.jpg`, the picture of the whole aim.

## N21 The site uses few and simple words
status: replaced by N32
day: 2026-12-27

An outsider must understand every sentence. No slogans, no jargon, no stories from our own work.

## N22 Everything that can be shown is a live drawing
status: holds
day: 2026-12-27

Drawn only when it is on the screen, so the first page loads fast.

## N23 Order of a set page
status: replaced by N33
day: 2026-12-27

Name, examples, how it locks, the pieces, closed sections, and at the end only the drawings that have not been shown above.

## N24 No page that ranks the sets
status: holds
day: 2026-12-27

Each set page says how far it is. There is no fair measure yet, see [[Q08]].

## N25 No build step
status: holds
day: 2026-12-27

The files in this folder are the site. `tools/pack.mjs` makes a single file for sending, nothing depends on it.

## N26 Our own solver, in plain JavaScript with a small part in WebAssembly
status: holds
day: 2026-12-27

It is as fast in the browser as the best library we tried, and 5.6 KB. The library would add 380 KB and a stricter license.

## N27 The project is called unbuild
status: holds
day: 2026-12-27

The folder, the site and the address use this name.

## N28 All work happens in this folder
status: holds
day: 2026-12-27

The older project stays as it is, as an archive with its full history. Nothing in it is deleted, nothing new is made there.

## N29 Some sets are only for one part
status: replaced by N31
day: 2026-12-27

Beside the sets that carry a building there are sets for the inside and the outside. They are worked on at the same time and joined to the best frame later.

## N30 Holes every 8 cm for everything that is attached
status: holds
day: 2026-12-27

Inside and outside share this spacing. It goes five times into 40 cm and thirty times into the 2.4 m of a wall. With 4 cm, only 14 mm of wood would stay between two holes for a pin of 24 mm. With 8 cm, the common heights still come out right.

## N31 Sets are sorted by the layers of a body
status: holds
day: 2026-12-27

Structure is the bones, weathering the skin, interior the organs, gardening the leaves. `part:` in a set.md names the layer, a set without it is structure. The layers are worked on at the same time and joined later.

## N32 Few words, much structure
status: holds
day: 2026-12-27

The front page and the essay on organismic architecture are written in normal prose. Everything else is said with headings, labels and values, lists, small tables and pictures with names. Each fact once. Simple words, no slogans, no riddles, no telegram style. Failures, limits, guesses and sources always stay.

## N33 A set page shows first what matters first
status: holds
day: 2026-12-27

1. Name, one sentence
2. Drawings, how it locks, the pieces
3. "Does it work?": one table, the worst result for each question, failures bold
4. Folded: the details, open questions, the idea
5. Drawings not shown above

## N34 Banyan is the main set
status: replaced by N40
day: 2026-12-28

It looks best and carries the largest buildings. Cuttlebone rests and stays on the site. New ideas are tried on a banyan first.

## N35 No trees on buildings
status: holds
day: 2026-12-28

A tree with its roots cannot be moved, so the pieces under it are too hard to change. Trees stand on the ground. On terraces only plants in beds and crates.

## N36 One building, complete
status: holds
day: 2026-12-30

Banyan is the project. Four sets stay in front: Banyan, Batwing, Fungus, Mangrove. The others rest in the archive, nothing is deleted. First one small building with every question answered, then larger ones. New far searches only when Banyan is stuck.

## N37 One set may use straps and a skin tied to the ground
status: holds
day: 2026-12-31

[Limpet](#set/limpet) tries what [[N06]] and [[N13]] do not allow: straps of polyester that carry load, and that hold the skin and the room to the ground. All wood and all joints between wood stay without steel. Banyan stays the main set.

## N38 The grid and the lock are the standard, not the number of pieces
status: holds
day: 2026-12-31

As with Lego: one standard shape and one way to lock, and nearly endless pieces that follow it. What a set must fix is where locks sit, at which angles pieces meet, and the lock itself. Some basic buildings must still work with at most 40 kinds of pieces, to prove that it is not too complicated.

## N39 A piece is named by its shape, in steps of the grid
status: holds
day: 2026-12-31

As with a 2 × 4 brick: first the family, then its size counted in steps. "Plate 14 × 7", not "lid" or "side". What a piece does in a building is not its name, because the same piece does many things. Two pieces with the same name can always take each other's place. A piece that has no whole numbers in its name does not fit the grid, so the name is also a test. New sets start with this, Banyan and Basalt follow when the grid is chosen ([[W32]]).

## N40 Basalt is the main set
status: holds
day: 2027-01-01

It keeps the plate and the key of Banyan, and makes square rooms, six-sided rooms and bends with them. The front page and its own page show it first. Banyan stays beside it: its whole house for eight is where floors, roof, skin and furniture come from, until Basalt has its own ([[W31]]).

## N41 No clay in walls
status: holds
day: 2027-01-01

Clay boards are a second layer hung on the wall, 28 of 65 tons of a house. Fire and summer heat need another answer ([[W34]]). Clay between the bricks of a stove may stay.
