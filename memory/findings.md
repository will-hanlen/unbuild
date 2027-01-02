# Findings

What we have learned so far. Newest knowledge wins: a finding that no longer holds gets `status: replaced by F..`, it is not deleted. They stand in groups, and a new one goes into the group it belongs to. Ids say nothing about the order.

# Joints

## F02 Small gaps matter more than strength
status: holds
front: yes
how: calculated
day: 2026-12-27

Wood shrinks and swells, so no joint stays tight. With a gap of one millimeter at each bolt, the roof of our first frame moved 13 to 18 mm. Many wooden joints we tried lost about three quarters of their grip.

## F33 A key should be a wedge, and made of plywood
status: holds
how: calculated
day: 2026-12-27

A key shaped like a bow tie, 1 mm thinner on every 12 mm of its depth, draws two plates together when it is driven in. By hand sums, friction keeps it there, and it can be driven out from the other side.

| Key of | Play in a dry winter |
|---|---|
| Solid oak | 0.9 mm |
| Birch plywood | 0.06 mm |

What a hill with such keys can do stands in [[F34]]. How stiff the key is, and how much it rubs, are guesses.

## F23 Each set has its own joint that must stay tight
status: holds
how: calculated
day: 2026-12-27
see: sets/barnacle, sets/cuttlebone

One kind of joint tightened at a time, in a room where all others were loose.

| Set | What has to be tight |
|---|---|
| Barnacle | joints between the boxes of the lid: 54 mm of movement down to 28. The others change little |
| Cuttlebone | feet, floors and wall tops, together |

Wedges and other joints that take work belong only there.

## F13 It matters where the loose joints are
status: holds
how: calculated
day: 2026-12-27
see: sets/cuttlebone, sets/coral, sets/barnacle

One room, joints with one millimeter of play.

| Loose joints | Movement |
|---|---|
| Cuttlebone, all | too much |
| Cuttlebone, only the upright seams | within the limit |
| Coral, all | too much |
| Barnacle, all | too much, because of the lid. The upright seams hardly matter |

So in the cuttlebone a wedge is only needed where a hand can reach it: at the feet, the floors and the wall tops.

## F12 In a wall of strips, a few joints do most of the work
status: holds
how: calculated
day: 2026-12-27
see: sets/cuttlebone

Cuttlebone, half of one kind of joint left out at a time.

| Left out | Effect |
|---|---|
| Keys in the floors | almost none |
| Pegs at the wall tops | almost none |
| Ears between tall wall strips | a house of two storeys is a third too weak |

Upright seams and feet need the strongest joints. The others can be quick to open.

## F07 One tight band holds many pieces
status: holds
how: calculated
day: 2026-12-27

Simple walls, but opening the band for one piece loosens all the others.

## F24 Our program can flatter a set, so count what one joint carries
status: holds
how: calculated
day: 2026-12-27
see: sets/barnacle, sets/coral

Where two boxes touch, two sheets of each box end on one line. The program tied every pair of sheets, so one wooden pin counted four times, and two sets looked good that are not. A check now adds up what stands on each line. Before we believe a good result, we ask whether the drawn joint could carry that much.

## F25 A soft lid cannot be saved from outside
status: holds
how: calculated
day: 2026-12-27
see: sets/barnacle

A barnacle room with plain pins.

| Change | Movement, limit 20 mm |
|---|---|
| None | 32 mm |
| Every second pair of boxes turned | 36 mm |
| Walls pressed down between lid and foot | 31 mm, in the worst storm 28 |

Turning the boxes used less of the lid's strength. Only tight joints between the boxes have helped so far.

# Shape

## F01 Rooms can stand without screws or steel
status: holds
how: calculated
day: 2026-12-27

Plates of the [hive](#set/hive) hold each other by the shape of their edges. One room, and three rooms joined into one, stay within our limits in most storms and snow. Wind blowing into an open side is {hive/into over} too much.

## F03 Plates forgive mistakes, sticks do not
status: holds
front: yes
how: calculated
day: 2026-12-27

With one joint in five left out, the plate buildings we tried had strength to spare, though the joints beside the gaps were pushed hard. Every stick frame we tried was loaded to more than three times its limit.

## F14 A light box is stiff only while it is closed
status: holds
how: calculated
day: 2026-12-27
see: sets/coral

| Boxes | Movement, limit 20 mm |
|---|---|
| One side of every box open | 92 mm |
| Only those in the walls open | 23 mm, with the narrow frame around each opening loaded far too much |

A roof must be closed. A shelf that also carries the house needs a strong frame.

The calculation made all joints between boxes too strong, so the real numbers are worse. What counts is the difference between open and closed.

## F11 A high wall needs a floor to hold it, or at least a balcony
status: holds
how: calculated
day: 2026-12-27
see: sets/cuttlebone

| Zigzag walls, two storeys high, in a storm | Movement |
|---|---|
| Without a floor between | about 20 cm |
| With a balcony all round halfway up, in a wider room | about 3 cm |

## F42 A wall strip bows where nothing stands across it
status: holds
how: calculated
day: 2026-12-28
see: sets/cuttlebone

We thought two storeys of [cuttlebone](#set/cuttlebone) lean too far. Mostly it was single wall strips that bowed, 15 mm more than the others: where two strips stand in one line, or where a wall ends at a door. There one more wall strip now stands across, into the room. No new kind of piece.

| Building, all storms and snows | Movement before | With strips across | Allowed | Strength used |
|---|---|---|---|---|
| One room | 18.6 mm | 9.5 mm | 20 | 38% |
| Two storeys | **42.1 mm** | 29.9 mm | 40 | 85% |
| Three rooms open to each other | 19.9 mm | 18.0 mm | 20 | 58% |

With all joints only 0.4 times as stiff, as in a real wall ([[F39]]):

| Building | Movement | Allowed |
|---|---|---|
| One room | 11.3 mm | 20 |
| Two storeys | 32.6 mm | 40 |
| Three rooms | **21.3 mm** | 20 |

- One room needs 7 more strips, 68 kg. Each stands 64 cm into the room, so it could be the side of a shelf.
- In the three rooms the roof sags. That needs something else.
- Look first at what moves, then make it stiff.

## F43 Three storeys of banyan stand, even with any one plate gone
status: holds
front: yes
how: calculated
day: 2026-12-28
see: sets/banyan, tools/hill.mjs

The [banyan](#set/banyan) changed until it stood and could be built. Keys only touch, and only as many are counted as a hand and a mallet can reach ([[F40]], [[F41]]).

| Change | Why |
|---|---|
| The sides of a band run through the corner of the trunk | more places for keys. One plate bridges the weakest corner |
| A third side in the middle of every band | carries on when an outer side loses a plate |
| Lids and bottoms are keyed to the trunks, but can turn there | held stiffly, those keys were bent until they broke |
| Skins of 8 mm at the foot of the tallest trunks, 7.5 elsewhere | the most loaded plywood |

| Test | Lean of a storey, limit 20 mm | Strength used |
|---|---|---|
| Three storeys, 35 rooms, every storm and snow | 9.5 mm | 97% |
| Two storeys, 10 rooms, each plate taken out in turn, three storms and snows without safety | 8.5 mm | 91% |

- Before, the loss of one side plate loaded the band to three times what it can carry.
- The hill is the same from all four sides, so 10 of our 19 kinds of weather stand for all.
- Three storeys with one plate gone: only a few plates tried. They passed.
- Four storeys need walls as well ([[F44]]).
- 97% is close. A finer net or another wind could turn it.
- The slots: one plate calculated finely with all of them (`tools/slotted.mjs`). At the foot of a trunk the wood left between the slots uses 99%, the simple rule of the test said 97%. Pulled, no more than 60%. At the sharp corners of a slot the wood is crushed a little: they should be round.

## F44 The back wall of a niche carries the storm: four storeys of banyan stand
status: holds
how: calculated
day: 2026-12-28
see: sets/banyan, tools/hill.mjs

Under every band of the [banyan](#set/banyan) there is a niche between two trunks, 1.12 m deep. Some niches get a back wall of the same plates, keyed from trunk to trunk. Furniture goes in front of it. The idea comes from the wall strips of [Cuttlebone](#set/cuttlebone) ([[F42]]).

| Four storeys, 84 rooms | Without walls | With 8 walls on each of the three lower storeys |
|---|---|---|
| Lean of a storey in the worst storm, limit 20 mm | 12.1 mm | 7.9 mm |
| Strength used, worst of all storms and snows | **122%** | 98% |
| Plates | 8880 | 9168 |

- The weak place was the foot of the tallest trunks: too much pressed on the edges of the plates. Walls take the storm away from there.
- Eight walls in pairs leave the middle of the hill open. Four around the middle room hold as well, but close it.
- Other shapes, wind from all sides:

| Shape | Without walls | With walls |
|---|---|---|
| Two hills and a bridge, 29 rooms | stands, 96% | |
| Around a court, 17 rooms | **105%** | stands, 89% |
| A bay open to the sun, 37 rooms | not tried | stands, 100% |

- We looked for a simple rule: how many trunks for how much wind. It fits closed hills, but not a court. So every shape needs its own test.
- Not tested: one wall or plate gone at four storeys.

## F48 What the hill gives: a home for 50, not a farm for 50
status: replaced by F58
how: by hand
day: 2026-12-28

Areas from the drawing of the village on the [banyan](#set/banyan): 84 rooms, 49 terraces. 35 m² of floor for each person make 50 people. A mild, wet climate is assumed.

| | The hill gives | Enough for |
|---|---|---|
| Rain from all terraces, half of it kept by the soil | 408 m³ a year | 22 people at 50 liters a day, with dry toilets |
| Power from 10 terraces with panels, mean of the year | 18 MWh a year | 33 people at 1.5 kWh a day, no heating |
| The same on a winter day | a quarter | 8 people |
| Vegetables, terraces as drawn | 120 m² of beds | 2 people |
| Vegetables, beds on all terraces without panels | 390 m² of beds | 8 people |

Around the hill, for 50 people:

- all food without meat: about 6.5 hectares of fields
- wood for worn plates, if one lasts 40 years: 1.2 hectares

So the terraces are for herbs, berries, shade and joy. The food comes from the land around. Water and power can come close with twice the panels, and with water used twice.

## F58 One house for eight, ten real years of weather
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F57]], sets/banyan/year.mjs, tests/weather.json

The weather of every day from 2015 to 2024 in five places, from open-meteo.com. The house is measured from its own list of pieces: 112 m² of roof for rain, 8.5 kW of solar panels, 28 barrels.

| | West Wales | East of Germany | North of Missouri | Oregon | South of Portugal |
|---|---|---|---|---|---|
| Firewood a year, stacked | 12 m³ | 13 m³ | 14 m³ | 10 m³ | 3 m³ |
| Dry days a year at 40 liters each, with the barrels | 54 | 193 | 118 | 138 | 235 |
| Tank that never runs dry | 61 m³ | none | 163 m³ | 107 m³ | none |
| Days a year with too little power, 1.2 kWh each, battery of 40 kWh | 43 | 55 | 0 | 8 | 0 |
| The same, if all use half as much in dark weeks | 0 | 0 | 0 | 0 | 0 |

- **Water:** rain from the roof is not enough. A commune needs a well, a spring or a pond that it shares
- **Power:** enough for light, tools and a small fridge. Not for heating or cooking in winter
- **Heat:** wool in the plates of the ground floor saves about 6 m³ of wood a year, a third. Real houses with straw walls need about 5 m³ for eight people ([Sieben Linden](https://siebenlinden.org/wp-content/uploads/2018/04/StudieUniTurinFinal.pdf)), so ours could still be better
- **Rough:** the sun on a slope, and how much air leaks through the seams

## F57 A whole house for eight, piece by piece
status: holds
front: yes
how: calculated
day: 2026-12-30
see: sets/banyan/house.js, sets/banyan/kit.js, tools/hill.mjs, [[F56]]

Until now [Banyan](#set/banyan) was a frame with things drawn on it. Now there is one list with every piece of a house at its place. The drawing, the count and the weights come from it.

| | |
|---|---|
| Rooms | 8 on two storeys, two homes side by side |
| Pieces | about 12,000, 3,600 of them boards of clay, without 8,400 keys |
| Weight | 65 tons, 28 of them clay ([[F68]]). None of the pieces over 10 kg |
| Kinds of pieces | 40 with the round hall, limit 40 |
| Free floor | about 130 m², 16 for each person. The hollows in the closed walls are not counted |
| In each home | kitchen, table for eight, stove of bricks bedded in clay, bath with a dry toilet, two rooms with a bed for two |

| Frame, 19 kinds of weather | Limit | Result | Joints 0.4 times as stiff |
|---|---|---|---|
| Strength used | 100% | 84% | 90% |
| Lean of a storey | 20 mm | 10.3 mm | 16.5 mm |

- **One room deep:** every room has windows on two sides. In a hill the rooms in the middle have none
- **A closed wall between the two homes** and at both ends. Without them the feet are pulled out of the ground when joints are soft, 110%
- **One plate gone:** 783 plates of the frame, half of the house, the other half is its mirror. Each one taken out alone, in two storms and in snow, without safety. All stand, 90% at worst, and nothing moves more than 18 mm, limit 40. Tested without clay and ceilings
- **Three storeys** in this shape fail, 175%
- **Floors, roof, stairs, railings:** by hand sums. The weakest is the floor of a kitchen, 90%
- **What the count found:** joists that ran into jambs, shelves inside walls, plates that needed a step where they stand on a lid
- **The flue** goes up inside a trunk. Two plates of the frame make way for it, and are left out in the test
- **Not done:** rain around the windows. How the house is held to the ground: [[F62]]. Fire: [[F76]]

## F82 Straps are bad braces and good holders
status: holds
front: yes
how: calculated
day: 2026-12-31
see: sets/limpet/storm.mjs, sets/limpet/sums.mjs, [[N37]]

A strap may stretch by [7% at the load it is made for](https://products.tatasteelnederland.com/ts/sites/default/files/TIS-0003%20Webbing%20Straps%20and%20Ratchets.pdf). In [Limpet](#set/limpet) wood only presses and straps only pull.

| Job of the strap | Result |
|---|---|
| Diagonal in a wall, one of 4.5 m | the wall leans about 10 cm in a storm, by a rough sum |
| Pulled over the frame to the ground | the round room leans 8 mm, soft joints 17 mm, limit 20 |

- **Why it holds well:** wood that shrinks by some millimeters hardly loosens a strap that is stretched by 10 cm
- **Pull it needs:** 500 kg on each line of the roof. With a fifth less and soft joints it leans 23 mm, too much
- **Two thin straps in place of one:** without the second, 5 of 24 straps could not be missed. Now any piece can go, 14 mm at most, limit 40
- **The ground** feels only wind and weight, because the posts press down as hard as the straps pull up. Three screws at a foot are enough, 69%
- **Our guesses:** stiffness of the places where boards meet, and how much pull is lost in a year. We found no measurement for straps around a frame like this
- **Not calculated:** fire, an open door in a storm, building it

## F84 Trunks of three plates give six-sided rooms, and carry five storeys
status: holds
front: yes
how: calculated
day: 2026-12-31
see: [[F47]], [[F55]], [[F85]], sets/basalt

[Banyan](#set/banyan) has square rooms because its trunks have four sides. With three sides, bands leave a trunk in three ways, 120 degrees apart. Rooms get six corners, and a building can bend. Same plate, same key ([Basalt](#set/basalt)).

| Bare frame with deep gardens | Strength used | Weather |
|---|---|---|
| 27 rooms, three storeys | 77% | all 19 |
| 64 rooms, four storeys | 80% | 7 |
| 125 rooms, five storeys | 83% | 3 |
| A house that winds, 28 rooms | 90% | all 19 |
| Around a court, 61 rooms | 98% | all 19 |
| Rooms 6.1 m wide, full garden | **141%** | 2 |

- **Taller costs little.** The weak place is the seam in the middle of a band. It carries its own terrace, no matter how many storeys stand below
- **A post is needed.** Four plates of 8 cm meet at a corner, two of them at 60 degrees. Without a post they run into each other. Each plate is counted with 3.3 keys on a meter into the post
- **A ring one room thick is weak** at the top: a court with such a third storey failed in a storm that lifts, 105%. High at the back and low toward the sun it stands
- **Thin limbs need walls.** The house that winds and the court each failed in one storm that lifts, 111% and 113%. Closing two of three outer niches with plates holds them. A few storms had not shown it, all 19 did
- **It costs wood:** a trunk for every 13 m² of ground, in Banyan 21
- **Not calculated:** if the post holds its keys, floors, building it

## F86 One grid and one key join square and six-sided rooms
status: holds
front: yes
how: calculated
day: 2026-12-31
see: [[F84]], [[F85]], [[F87]], jumps/six

The standard is the edge of a plate, not the plate. Walls run in twelve directions and meet at posts. From post to post it is a whole number of steps of 8 cm, and the plate between is two steps shorter.

| | Result |
|---|---|
| 400 plans by chance, 4,800 rooms with 3, 4, 6 and 12 sides | every joint closes, no collision, 27 kinds of posts |
| 8 square and 8 six-sided rooms in one building | stands in all 19 kinds of weather, 70%, with soft joints 73% |
| Kinds of pieces in it | 5 and the key |

- **Two rules make it work,** and a third lets every key out ([[F89]]): walls at a post stand at least 60 degrees apart, and two posts are never nearly in the same place. Without them four of five plans had walls that ran into each other
- **A program can name every piece from its shape:** Plate 14 × 7, Post 120-90-60-90 × 7
- **Taking apart, and the strength of a post:** [[F88]]
- The fit was tested in plan only

## F90 With its layers standing, the post with twelve equal sides is the stronger one
status: holds
front: yes
how: calculated
day: 2027-01-01
see: [[F89]], [[F88]], [[F86]], jumps/six

Three changes, and the post with twelve equal sides beats the old one. Basalt has it now. Plates and keys stay as they are.

1. **Layers stand.** They ran level, and keys pulled them apart like pages of a book. Now they run upright
2. **Only slots that are needed.** Five kinds of post instead of four, each with three to five slots
3. **Each kind has its own best direction** for its layers

| Worst of all mixes, N/mm² | Limit | New, five kinds | Old, six-sided rooms | Old, square rooms |
|---|---|---|---|---|
| Layers slide on each other | 1.7 | **0.9 to 1.3** | 1.6 | 1.6 |
| Layers pulled apart | 2.1 | **0.9 to 1.9** | **3.1 to 3.4** | **2.7** |

- **All mixes:** any keys at a post pull, any plates press on it, each from nothing to 7.2 kN in 28 cm. The most that presses in our buildings is about two thirds of that
- **Our earlier tests were too kind.** [[F88]] and [[F89]] looked at a few cases, and only at pulling. A plate that presses beside a key that pulls makes it much worse. So the old post was over the limit, and we had not seen it
- **All 16 corners** where every key comes out have a post among the five
- **Not known:** how much pull across its layers plywood really takes. We searched and found no number. The limit of 2.1 is only what we had thought the old post carries
- **Not calculated:** one post on top of another, and the glue between the boards it is made of

## F89 A post with twelve equal sides takes every wall, but is a little weaker
status: holds
front: yes
how: calculated
day: 2027-01-01
see: [[F86]], [[F88]], jumps/six

The post of Basalt has an odd outline, because it only follows its four walls. Walls leave in twelve directions, so we tried a post with twelve equal sides. Its sides are 4.3 cm wide and stand where the old ones stood: plates and keys stay as they are.

| | Post of today | Twelve sides |
|---|---|---|
| Kinds for all 16 corners where every key comes out | one for each corner | **4** |
| Weight, 56 cm high, before its slots | 8.3 to 8.5 kg | 7.8 kg |
| Layers slide on each other, N/mm², a key pulls with all it has | 1.40 to 1.54 | 1.47 to 1.86 |
| Layers pulled apart, N/mm² | 1.8 to 2.1 | 1.0 to 2.7 |
| A key gives way | 0.6 mm | 0.7 to 1.5 mm |

- **The limit for sliding** is 1.7 to 2.2 with safety ([[F88]]). So the new post is used with 67 to 109%, the old one with 64 to 91%
- **Pressing is no problem:** plates touch only the middle of their edge, so we allow 43 kN on a meter. The most in three buildings, in their worst storms, is 18
- **A rule was missing.** Where a wall has neighbors at 60 degrees on both sides, its key cannot come out, with any post. Eight of 24 corners are like this. With one side free for 90 degrees all 400 plans by chance still work
- **Not known:** how much pull apart plywood takes. This matters for both posts now
- **Not tested:** whole buildings with the softer post. Joints 0.4 times as stiff stand, which should cover it
- **Corrected by [[F90]]:** these numbers are not the worst. With every mix of pulling and pressing both posts are weaker. With standing layers the new one is the stronger

## F88 Every piece comes out after at most two others, and the building stands meanwhile
status: holds
front: yes
how: calculated
day: 2026-12-31
see: [[F86]], [[F15]], jumps/six

A program pushes every piece out in every way it could go and notes what is in its way. We had thought that 324 posts were stuck for good. They are not: they leave between two walls once a plate or two are off.

| Eight six-sided rooms, 1,992 pieces | |
|---|---|
| Come out alone, once their own keys are out | 1,404 |
| One other piece first | 414 |
| Two others first | 174 |

- **It stands meanwhile:** 134 times something is out, three kinds of weather without safety, none fails. Worst 76%, it moves 9.5 mm, limit 40
- **Joined with square rooms:** the same, but four plates at the strip between both parts need four lids off first
- **The post is just strong enough.** With a key pulling with all it has, 7.2 kN, its layers slide on each other with 1.74 N/mm². Birch plywood holds [2.2 to 2.9](https://www.metsagroup.com/contentassets/139c3bf415c04a2e981d33add1e8dc36/metsa_wood_plywood_for_concrete_formwork_technical_data.pdf), with safety in wind 1.7 to 2.2. So it is used with 79 to 105%
- **A post is softer than a plate:** by about half for each key. Buildings with joints 0.4 times as stiff stand, so that is covered
- **Corrected by [[F89]]:** calculated in three dimensions, sliding is a little less, 1.4 to 1.5, but the pull across the layers is about 2 N/mm², not 0.9
- **Not known:** how much of that pull plywood takes. How a hand reaches the keys

## F87 A lock in the face or a cell as the standard: both break a rule
status: holds
how: calculated
day: 2026-12-31
see: [[F86]], [[F36]], jumps/six

- **Holes in the face:** straight boards always meet, turned ones hardly ever: 12 of 406 places fit. Tight pegs could carry eight rooms. With 0.3 mm of play they use 99%, and wood never stays that tight
- **Equal bodies:** they always fit, but one cube of 56 cm is a box of 12 kg even from thin plywood. So a group of them is too heavy to carry

Holes in the face stay useful for what hangs on a wall.

## F85 Trunks of three and four plates do not fit into one room
status: holds
how: calculated
day: 2026-12-31
see: [[F84]], sets/basalt/five.mjs

A room between both kinds of trunks would have five corners, three of 120 and two of 90 degrees. If all its sides are whole plates, it never closes: 15,552 rooms tried, sides of one to six plates, none fits. The best is open by 12 cm. So a building has one net or the other, or it needs one odd plate where they meet.

## F83 Where joints can only press, the frame must be made of triangles
status: holds
front: yes
how: calculated
day: 2026-12-31
see: [[F82]], sets/limpet/form.js

A field with four corners and one strut folds when the storm unloads that strut. Pull from straps does not help enough.

| Round room | Result |
|---|---|
| Rafters straight above each other, one strut in each field | falls in every storm and under snow |
| Each level turned by half a side, so the roof is triangles | stands |
| One strut in each side of the wall | soft joints 20.4 mm, limit 20 |
| The same wood as two crossed struts | soft joints 16.5 mm |
| Open crown 2 m wide, only a ring | buckles in every weather |
| The same with spokes to a hub 12 cm higher | stands. At 26 cm it falls with soft joints: the spokes then lie in line with the rafters |
| Stretched by 2 m, pulled to 800 kg | stood in an earlier form with other crown and struts |
| Stretched by 4 m | falls |

So this set grows by more round rooms, not by longer ones.

## F81 The tables would have fallen apart
status: holds
front: no
how: calculated
day: 2026-12-30
see: [[W29]], [[F72]], [[F78]], sets/banyan/rest.mjs

A program asks of every table, bed, bench, shelf and tub what lies under it. Limits: no edge reaches out more than 20 cm, no gap is wider than 1.12 m. A shelf may also hang between two upright plates, with two keys at each end, like the shelves of the frame.

| What it found | Now |
|---|---|
| The top of every table: four plates side by side on three supports. The inner ones reached 52 cm into the air | turned by 90 degrees they rest at both ends. The same number of plates |
| The top of the workbenches lay on one plate in the middle, and reached out 24 cm | the ends stand under it, the long plate behind |
| The seat of the dry toilet was too high for its keys | 8 cm lower |

- **Now all 259 pieces** in the three buildings rest or hang. The check of the project runs this test from now on
- **By hand:** a person who stands on a table uses 11% of a plate, 100 kg on a shelf 13% of its keys
- **Why nobody saw it:** each piece touched another one, and that was all we had asked ([[F72]])

## F80 Summer: clay and open windows keep the house cool in three of five places
status: holds
front: no
how: calculated
day: 2026-12-30
see: [[F58]], [[F68]], sets/banyan/summer.mjs

Hour by hour, ten real years. Limit, set before the first run: at most 3% of all hours over 26 °C.

| Hours over 26 °C | West Wales | East of Germany | North of Missouri | Oregon | South of Portugal |
|---|---|---|---|---|---|
| As drawn, windows open when it is cooler outside | 0.1% | 1.5% | **15.5%** | 2.1% | **7.7%** |
| The same without clay on the walls | 0.4% | **4.0%** | **17.9%** | **6.2%** | **12.7%** |
| With shade before the glass, and twice the air | 0.0% | 0.2% | **6.5%** | 0.3% | 1.8% |

- **Clay does more than hold back fire:** 28 tons of it take up the heat of a day. In Oregon and Germany the house passes only because of it
- **In Portugal** it needs shade, and wind through the rooms. There is no piece for shade yet
- **In Missouri** it is too hot whatever we open. Another place, or another roof
- **Without a fire** the house loses a third of its warmth toward the outside in 20 hours
- **Assumed:** one temperature for the whole house, air changed 3 times an hour through open windows, half of the wood inside takes part. Damp air is not counted, and in Missouri it makes heat worse

## F79 Water in winter: the hose freezes long before the barrels do
status: holds
front: no
how: calculated
day: 2026-12-30
see: [[F75]], [[F61]], sets/banyan/frost.mjs

The barrels stand outside in the north. We let one freeze and thaw in ten real years of weather, day by day, without sun and without warmth from the house.

| | West Wales | East of Germany | North of Missouri | Oregon | South of Portugal |
|---|---|---|---|---|---|
| Hose frozen, days a year | 1 | 11 | 43 | 2 | 0 |
| Longest time in a row | 5 days | 10 | 16 | 5 | 0 |
| Barrel more than half ice, days a year | 0 | 7 | 42 | 0.1 | 0 |

- **Now in the drawing:** four barrels under the high end of each staircase, 880 liters for four people. At 20 liters a day each that is 11 days. Enough in four of the five places
- **In Missouri** ice must be melted for the last days: 0.02 m³ of wood a day for eight people. Little wood, much carrying
- **The floor** under them uses 27% of its strength
- **Assumed:** the hose is ice on every day colder than -1 °C on average. A full barrel can burst when it freezes: leave a hand of air in it. We have measured none of this
- **Not solved:** pipes of used water under the frost line, the bed of reeds in a long frost

## F78 Railings, stairs, gutters and corner boards: each has a joint now
status: holds
front: no
how: by hand
day: 2026-12-30
see: [[W29]], [[F77]], [[F63]], sets/banyan/hand.mjs, sets/banyan/house.js

No new kind of piece. All of it is pegs, rope and boards that were there already.

| Piece | Held by | Load | Strength used |
|---|---|---|---|
| Wall under the windows upstairs | is 1 m high now, and needs no railing | | |
| Railing at the stairs | pegs, below in the floor, above in a joist on its side: the handrail | 1 kN outward | 72% |
| Handrail | the short railing against the wall, and a strut across the stairs. It is 2.4 m above the step below it | 1 kN on its free end | 38%, clay under the strut 62% |
| Steps | a tenon at each end goes through the side. Every fifth has a peg outside | 100 kg | 28% |
| Gutter | a loop of rope at each rafter | full, with 80 kg of snow | 67% |
| Boards at the corners | a loop through both and through the ends of the strips behind the panels | storm | 6%, but see below |
| Boards at the slanted roof ends | two loops around the last rafter. One board of 40 cm in place of two of 20 | storm | 47% |
| Boards around windows and doors | two pegs into the skin | storm on their edge | 3% |

- **The corner boards pull on the skin.** With them its strips used 136%. They are 7 cm high now in place of 5: 97%. The most pulled hook holds 1.7 kN in place of 1.0, its head presses on the plate with 89%
- **We changed two sums for the hook while it failed them.** One left out the block of wood around each slot. The other took plywood as cut between its layers, but the head is cut across them, like our pegs. We think both are right now. Whoever checks this should begin here
- **Less glass upstairs,** 31 m² in place of 36 for the house. The wood for heating stays the same within 0.2 m³ a year
- **The way out upstairs** begins 1.04 m above the floor. The [rule we use](https://www.north-norfolk.gov.uk/media/1809/building-control-guidance-notes-means_of_escape.pdf) allows 1.1
- **Not covered:** somebody who pulls the railing into the room, children who climb, rope in rain for many years

## F77 Windows and doors turn on wooden pins, and we checked that they open
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[W29]], [[F64]], sets/banyan/swing.mjs, sets/banyan/hand.mjs

Until now they stood in their openings and nothing held them.

- **Held by:** round pins of birch, 2 cm thick, above and below at one side. On the other side a window has a bolt down, a door half two bolts into the wall. No new kind: they are sawn pegs
- **In a storm,** at the corner of a house: 0.4 kN on a pin of a window, 0.6 on one of a door. Pins 38%, frame around them 41%, glass 34%
- **A program turns each one on its pins,** 5 degrees at a time, until it touches something

| First | Now |
|---|---|
| Our text said windows open outward. The boards around them were in the way | they open inward |
| Pins beside a post: open 30 degrees, then the post | pins on the free side: 104 of 116 open fully |
| Doors on the ground: 30 degrees, too | the door sits 3 cm further out, its pins clear of the post. All open 90 degrees |
| The way out upstairs: a board across its upper edge | the board sits higher. Opens 90 degrees |

- **Still do not open far:** 4 beside the stoves, 35 to 40 degrees. Every room has others. 8 stood behind railings upstairs. There is a wall in their place now ([[F78]])
- **Not done:** seals, what sheds water at the lower edge, a lock. A pin sawn from plywood, whose layers can split: nobody has tried one

## F76 One room burns for half an hour, and the house stands
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[W28]], [[F68]], [[F73]], [[F74]], sets/banyan/fire.mjs, tools/hill.mjs

A program looks from 160 points of a room in all directions, a million times, and notes every plate of the frame whose thin face is bare. We take all of them away at once, with the clay on them, and calculate the rest. Limits as for one plate gone: 100%, 40 mm, a storm or snow without safety.

| Fire in | Plates lost | Strength used |
|---|---|---|
| the room with the stairs | 6 | 56% |
| the kitchen | 8 | 56% |
| upstairs, over the stairs | 10 | 69% |
| upstairs, over the kitchen | 10 | 67% |
| common house, any one of its eight squares | 4 to 8 | 64% |
| common house, the whole hall at once | 46 | 64% |

The other home is the mirror of this one.

- **What was wrong first:** with every plate lost that the fire could see, the house fell, 165%. The stairs stood so close to three walls that no clay fitted behind them. That room alone: 124%
- **The common house fell at first,** 234%. Its kitchen counters stood tight against the end walls, so there was no clay behind them. They stand 5 cm away from the wall now, in the house for eight, too
- **The stairs were wrong too.** Their slanted sides ran through the wall and through their own posts, and the joint in the middle of each side rested on nothing. Now they rest on a table of two posts and four shelves, 5 cm off the wall. The count of pieces in the same place looks at slanted ones, too
- **Without railings at the windows** ([[F78]]) there is room for clay behind them. Before that the rooms upstairs used 90%
- **Edges:** a plate whose edge of 8 cm is bare counts as whole. There is solid wood of 30 mm, 27 of them char. **That is close**
- **It rests on** the clay in the joints staying where it is ([[F73]]), and on the doors: a fire that passes a door is in two rooms
- **Not tested:** two rooms of the house, the time after 30 minutes, the wall between the homes for an hour, people getting out through smoke. No fire has been lit

## F75 Water: from the roof to the tap, and from the sink to a bed of reeds
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F72]], [[F61]], [[F69]], sets/banyan/water.mjs

Every pipe has its place in the drawing. The limits come from a [review of planted beds](https://www.susana.org/_resources/documents/default/2-930-giz2011-en-technology-review-constructed-wetlands.pdf), for places colder than 10 °C on average.

| Way | How | Sum |
|---|---|---|
| Roof to barrels | 40 m of pipe along both end walls, 28 barrels in the north | takes 114 mm of rain an hour |
| Barrels to the kitchen | a hand pump with 8 m of hose under the floor | lifts 1.4 m, possible are 7 |
| Water to drink | drips through a barrel of sand beside the counter | [such filters](https://en.wikipedia.org/wiki/Biosand_filter) took out 93% of E. coli in 55 homes, fewer viruses. **So it must be boiled too** |
| Sinks, shower, basin to the south | 32 m of pipe in the ground, 14 to 23 cm deep, 6 mm lower each meter | wanted 5 |
| Fat and mud | two barrels in the ground, one after the other | water stays 33 hours, wanted a day |
| Cleaning | a bed with 60 cm of sand and gravel, 8 × 3 m, reeds | 7.5 g of dirt (BOD) a m² and day, limit 10 |
| What leaves the bed | 320 liters a day | enough for [21 to 160 m²](https://susana.org/_resources/documents/default/2-408-esr-factsheet-8-greywater-en.pdf) of trees |

- **Our judgment:** water without the toilet carries half of the dirt of a person, 30 g of BOD a day. Nobody measured ours
- **Found on the way:** the rain pipes ended in the soil, 60 cm beside the barrels, and the rain of the south side went nowhere, although our sums counted it. Pipes inside the trunks led to no sink
- **One more kind, one fewer:** the pump is new, bought. A threshold is a sawn board now
- **Winter:** pipes with a fall run empty. A hose outside freezes, so there is water for 11 days under the stairs ([[F79]])
- **Not done:** warm water, water to the bath without carrying it, what keeps the bed tight below, permits. In the dry places the barrels are far too small ([[F61]])

## F74 A floor under every step: four open shafts found
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F72]], [[F68]], [[F59]], sets/banyan/walk.mjs

A program walks through every storey, square by square of 5 cm, wherever a person fits. Under each step there must be a floor or a stair.

| What it found in the house for eight | Now |
|---|---|
| Four trunks had no wall toward a passage, on both storeys, and no floor. Upstairs that was a fall of 3.4 m | 32 plates close them |
| Upstairs, from the seat at the window into the opening of the stairs: 3 m | one more railing in each home |

- **Within reach:** somebody must be able to stand at every sink, bed, bench and barrel. The kitchen of the second home stood in the closed hollow between the homes, where nobody could enter. Half the barrels in the storehouse stood behind others, with 4 cm between them. Both have new places
- **Why nobody saw it:** a rule left out one side of every trunk to save plates ([[F59]]). It is right where a double wall stands in front. At a passage it opened a shaft
- **All three buildings pass.** The check of the project runs this test from now on
- **The frame is stronger with these walls:** the house 84%, its plates pressed 79% in place of 87%
- **The smoke pipe** went through an opening of 56 × 112 cm in the trunk beside the stove. A fire would have climbed the trunk from there. Bricks of the stove close it now, 11.5 cm thick
- **Not tested:** children who climb. How the railing is fastened: [[F78]]

## F73 Ceilings of solid wood: half an hour from below, too
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F68]], [[W28]], [[Q06]], sets/banyan/hand.mjs

| Where | What hangs there |
|---|---|
| Under the joists | a board of spruce, 111 × 27 × 4 cm, 5.6 kg. Three tongues on it stand beside the joists, a peg through each lies on the lower edge of the joist |
| Under the bands | the same board with two wooden mushrooms, in the round holes of the plate |
| Joints | about 1 cm, damp clay. It grips in a groove all around the board |

- **All that holds a board is above it.** Our first design had wooden hooks below. They burn from three sides and let go after about 25 minutes, before the board does
- **After 30 minutes** 27 mm are charred and 7 more are weak ([rule](https://eurocodes.jrc.ec.europa.eu/sites/default/files/2022-06/08-FRANGI-EC-FireDesign-WS.pdf)). The last 6 mm carry their own weight four times
- **At a joint** the clay is 4 cm deep: 37 minutes by the rule for clay, if it stays in. **This is the weakest part of the claim.** Clay shrinks, and nobody has burned such a joint
- **How many:** 568 in the house, 600 in the common house. No ceiling of a room is bare
- **Weight:** 3 tons. Every board on its plate or joist, 19 kinds of weather: the house 87%, with soft joints 90%. The common house 95% and 91%. Both lean as before. With clay and ceilings a house weighs 63 tons
- **Taking one off:** under a band, slide it 12 mm. Under joists, the pegs are pulled from above, so a plate of the floor comes up first
- **Two kinds of pieces fewer:** the narrow skin panel is a sawn one, the step of a stair is a sawn board. So the ceiling fits within 40
- **Not covered:** stairs, doors, windows, the edges of plates beside a passage, 27 m² of narrow places on walls, and the hollows. A fire that gets into a trunk still climbs through the house. It is **not safe yet**

## F72 Nothing floats: every piece touches another, down to the ground
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F71]], [[F64]], sets/banyan/held.mjs

A program follows every touch from piece to piece, from the ground up. What it cannot reach floats. In the house for eight it found 450 of 9,700 pieces.

| What floated | Now |
|---|---|
| 382 bricks of the two stoves. The middle columns stood on nothing, no brick lay over the mouth of the fire, and the smoke had no way out | a stove of 19 courses in bond, on seven sills. Two bricks reach in over the hearth, the next lie across, a shaft leads to the flue |
| Sinks and basins | stand on a plate between their uprights |
| Waste pipes in the trunks | tied with a rope to the inner ends of the hooks |
| Rain pipes, 2 cm from the wall | lie on the wall, a rope into every second joint of the panels |
| The highest saddles, 13 mm over the roof | lie on it |

- **All three buildings pass.** The check of the project runs this test from now on
- **The frame** was tested again, because the smoke goes through another plate now: the same results as before ([[F68]])
- **To touch is not to hold.** What each touch carries is summed for the frame, floors, roof, skin and clay. Not for furniture, pipes and the stove
- **Not done:** a floor around the stove, a door for the fire. Water: [[F75]]

## F71 No bare spot from outside, down to one centimeter
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F64]], [[F63]], sets/banyan/cover.mjs

A program looks at each building from above and from all four sides, every centimeter. Nothing of the wall or the roof inside may show. It found five holes in drawings we had called finished.

| Hole | Now |
|---|---|
| The whole ridge, 15 cm wide | one more course on both sides, the southern one reaches 9 cm over the other, a folded strip of sheet below |
| The end walls stand out 20 cm further than the roof | a strip of shingle in every course, from the last rafter to the trim board |
| Both sides of every window and door, 2 cm | a trim board, just as thick |
| Above every door, 2 to 3 cm | a threshold on edge |
| The tip of each end wall | one short board |

- **All three buildings pass:** the house for eight, the common house, the storehouse. The check of the project runs this test from now on
- **Seen is not tight.** Wind drives rain sideways and upward. Behind the shingles lies the sheet, behind the boards the strips ([[F63]]). Nobody has sprayed water at it
- **Not done:** how the trim boards are held, what seals a door, how a window sheds water at its lower edge

## F70 A house for food and wood, from the same pieces
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F69]], [[F61]], sets/banyan/house.js

One storey, four rooms in a row, no windows, no stove. No new kind of piece.

| | |
|---|---|
| Strength used, 19 kinds of weather | 62%, with soft joints 60% |
| Lean | 7.5 mm, with soft joints 12.1 mm |
| Weight | about 21 tons empty |
| Potatoes and roots | 5 bins of plates, 8.5 m³ |
| Grain, beans, seeds | 46 barrels, 10 m³ |
| Firewood | two rooms, about 45 m³ with room to walk |

- **Why it is needed:** 12 tons of food would press five times harder on a floor than people do. Here every floor plate lies on sills along both edges, and these on gravel
- **Enough for one year:** a year of food, and nearly a year of wood. Wood that still dries needs a roof somewhere else
- **Not done:** how warm it gets in summer. Potatoes want 4 to 8 °C. Air for the potatoes, mice in the bins

## F69 Food for 24 people: 4 hectares, and only if everything goes back to the soil
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F61]], sets/banyan/land.mjs

Mostly plants, no bought fertilizer. Yields are our cautious guesses. A quarter of the harvest is lost to seed, mice, rot and bad years.

| For one person | A day | Field | To store for 24 |
|---|---|---|---|
| Grain | 300 g | 420 m² | 3.5 t, 5 m³ |
| Potatoes | 500 g | 120 m² | 5.8 t, 9 m³ |
| Beans and lentils | 80 g | 190 m² | 0.9 t, 1 m³ |
| Sunflowers for oil | 40 g of oil | 430 m² | 1.6 t, 4 m³ |
| Vegetables, fruit | the rest | 110 m² of garden | |
| Clover, so the soil can rest | | 390 m² | |
| **Together** | **2,300 kcal, 69 g protein** | **1,670 m²** | **12 t, 19 m³** |

- **Drawn to scale:** [the land of a commune](#view/banyan/land). The houses are its smallest part
- **Land for 24:** fields and garden 4 ha, forest 2 to 8 ha ([[F61]]). About 11 ha in Germany. Sieben Linden, a real one, has about 14 ha for as many people
- **The loop has to close.** A harvest takes 3.6 kg of nitrogen a year for each person. A person eats 4.1 kg and gives all of it back. In a [trial over 40 years](https://fibl.org/fileadmin/documents/shop/1741-dok-dossier-en.pdf) soil without enough manure lost its nitrogen year after year
- **So a dry toilet is not a makeshift.** It is what feeds the field. Solids rest [1.5 to 2 years](https://susana.org/_resources/documents/default/2-323-esr-factsheet-5-en.pdf), urine up to 6 months, the last of it a month before harvest. Never solids on what is eaten raw
- **Barrels to keep it:** 10 for urine and 12 for solids at each house for eight. The house has 28 for rain now
- **What is missing in the food:** vitamin B12. It needs a few animals or a pill
- **Where to store 12 tons:** in a house of its own ([[F70]])
- **Not done:** hours of work in the field, animals, tools, water for the field, a bad year after a bad year

## F68 Boards of clay on every wall: half an hour more, for 27 tons
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F66]], [[W28]], [[F57]], sets/banyan/clay.js

| One board | |
|---|---|
| Size | 55 × 27 cm, 3.5 cm thick, 8.7 kg |
| Made of | clay with sand and hemp fibers, cast, dried, not fired |
| Hangs by | a wooden mushroom in its back. The head goes into a round hole of the plate, the board drops 13 mm |
| Joints | 12 mm, filled with damp clay. Water opens them again |

- **Half an hour:** by the [rule from furnace tests](https://digikogu.taltech.ee/et/Download/dcb3d7ea-acf4-4420-a618-f8568cb3534e), wood behind 35 mm of clay begins to char after 32 minutes. Over the mushroom there are 26 mm: 22 minutes, then its disc of 9 mm has to burn
- **The rule is for plaster on a wall.** We use it for boards with filled joints. Nobody has burned ours
- **How many:** 3,435 for a house, 3,432 for the common house. More than half are sawn shorter, in corners and at the floor
- **Weight:** 27 tons. The house weighs 61 tons in place of 34
- **The frame carries it,** every board on its plate, 19 kinds of weather: the house 84%, with soft joints 87%. The common house 95% and 92%. The long screws are pulled 1.1 kN in place of 2.7
- **The new holes** make a plate 4% softer. No stress near a limit grows, in 54 plates calculated finely
- **By hand:** neck of the mushroom 18%, clay carried from one end 53%
- **Work:** 590 hours more, our guess
- **Where the clay comes from:** 16 m³ for a house. The trenches under it leave 35 m³ of soil. If that is clay, it is enough
- **What else it gives:** clay stores warmth and takes up damp. Not in our year yet
- **Taking one off:** four of five come off straight away. 611 need the board around the corner to go first, 174 stand behind a stair or furniture
- **Not covered:** stairs, doors, windows, the edges of plates beside a passage, about 27 m² of narrow places. The ceilings: [[F73]]

## F67 The house stands on tight keys: more than 0.1 mm of play is too much
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F33]], [[F40]], [[F57]], [[W27]]

The house for eight in its two worst storms, one from the side that presses and one that lifts. One guess changed at a time.

| What we changed | Most used | Lean of a storey |
|---|---|---|
| Nothing | 86% | 10.9 mm |
| Every key 0.1 mm loose | 97% | 13.7 mm |
| Every key 0.2 mm loose | **110%** | 16.9 mm |
| Every key 0.3 mm loose | **121%** | 19.9 mm |
| Every key 1 mm loose | **194%**, finds no rest | **40.7 mm** |
| Joints a quarter as stiff | 93% | **24.2 mm** |
| Joints twice as stiff | 93% | 8.4 mm |
| Ground a third as stiff, or three times stiffer | 88%, 85% | 13.0, 9.9 mm |
| Long screws a third as stiff, or three times stiffer | 87%, 92% | 12.4, 10.9 mm |
| Half the weight in the rooms | 95% | 11.0 mm |
| Roof lighter or heavier | 88%, 87% | 11.0, 10.9 mm |

- **Precision decides.** Ground, screws and weight change little. A sloppy key ruins the house
- **Why it can work:** a wedge of plywood pulls itself tight and gets 0.06 mm loose in a dry winter ([[F33]]). A wedge of solid oak gets 0.9 mm loose, too much
- **What people must do:** drive every key until it is tight, and again after the first dry winter
- **Where it breaks first:** with 0.3 mm, 3 of about 4,000 stretches of seam are overloaded. All are at narrow strips beside a door, under the band. Leaving strips out, more walls or more weight did not help: the load goes to the next strip
- **Not done:** only some keys loose, as in a real house. Each guess was changed alone, never two together

## F66 In a fire our plates do not last: nobody should live in this house yet
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F57]], [[Q06]], [[W12]]

| What burns | Thick | Burned through after |
|---|---|---|
| Skin of a plate | 6.5 mm | 5 minutes |
| Web of a joist | 8 mm | 6 minutes |
| Boards of the outer skin | 14 mm | 18 minutes |

- **By the rule of the European code** for wood in a fire: 1 mm of plywood a minute, faster when it is thin, slower when it is dense
- **A whole plate** has a second skin and rails of 30 mm. We guess 10 to 15 minutes until it carries nothing. Codes for houses often ask for 30, and for 60 between two homes
- **The hollows are the worst.** Trunks and bands are joined inside. A fire that gets in goes up and along like in a chimney
- **Clay helps a lot.** In [furnace tests](https://digikogu.taltech.ee/et/Download/dcb3d7ea-acf4-4420-a618-f8568cb3534e) wood behind 20 mm of clay plaster began to char after 15 to 19 minutes, behind 30 mm after 29 to 30
- **Clay is heavy.** 20 mm on one side of a plate weighs 21 kg, twice our limit. It would have to hang in smaller boards, from the slots of the wall
- **The frame can carry it.** 13 tons of clay in the rooms: 87% of its strength, 89% with soft joints, in six weathers. The weight even helps. A storm pulls 1.9 kN at a screw in place of 2.7, so the short screws would do in firm clay too ([[F62]])
- **What we have:** two ways out of every room upstairs, the stairs and a door above a railing, 3.5 m over the ground. 15 cm between the stove and all wood, 9 cm at the flue where it enters the trunk
- **Next:** [[W28]]. The walls have their clay now ([[F68]])

## F65 How much work: at least 1,800 hours for a house, most of it at a table
status: holds
front: yes
how: guess
day: 2026-12-30
see: [[F59]], [[F61]], sets/banyan/stuff.mjs

Every step is counted from the list of pieces. The minutes for each step are our guess, nobody has timed them.

| House for eight | How many | Minutes each | Hours |
|---|---|---|---|
| Saw the parts | 30,000 | 0.6 | 300 |
| Cut the slots | 19,500 | 0.4 | 130 |
| Glue and press | 3,100 pieces | 9 | 460 |
| Sand and oil | 3,500 pieces | 4 | 230 |
| Make keys, pegs, hooks, saddles | 9,600 | 1.3 | 200 |
| Dig trenches, pack gravel, turn in screws | 35 m³, 64 screws | | 170 |
| Carry, place, drive the keys | 6,200 pieces, 7,900 keys | 2.5 and 0.5 | 330 |
| **Together** | | | **1,800** |

- **With clay, ceilings and all the pegs** as drawn today: 2,800 for a house
- **Three houses and a common house, without clay:** 7,300 hours, 300 for each of 24 people
- **Expect double.** People who build their own house report 20 to 30 hours a square meter. That would be 3,300 to 5,000 hours for this one. Mistakes, learning, water, power, transport and weather are not in our count
- **Two thirds is making pieces.** That can be done under a roof in winter, by people of any strength, before there is any land
- **Putting it up is the small part.** Moving or changing a house costs about a quarter of the work, not all of it again
- **Where to save first:** the glued pieces. Fewer parts in a plate would save more than faster building

## F64 What holds the roof down in a storm: saddles, pegs and rope
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F57]], [[F63]], sets/banyan/kit.js, sets/banyan/hand.mjs

A storm lifts one shingle with up to 1.2 kN. It weighs 6 kg. Nothing held it, and nothing covered the joint to the next one.

- **Saddle:** a cap over every joint between two shingles. Two legs reach down beside the rafter, a peg goes through them from the attic. It also holds the edges of the sun panels
- **Rope:** two loops tie each rafter to the wall below it, through the slots of the plates. A peg twists them tight
- **Ridge:** the last course in the south reaches over the one in the north. The ridge cap is gone, so there are not more kinds of pieces than allowed

| In the worst storm | House for eight | Common house |
|---|---|---|
| Lifted at one saddle | 1.2 kN | 1.1 kN |
| Lifted at one rafter | 5.3 kN | 8.2 kN |
| Peg under the rafter, strength used | 31% | 28% |
| Peg in the slot of a plate | 75% | 69% |
| Rope, broken at four times that load | 53% | 49% |

- **Assumed:** hemp of 12 mm breaks at 10 kN. [One maker says 11.65](https://weinmann-schanz.de/de/en/Installation/WS-Outdoor-2023/Operating-equipment/Wanner/Ropes/GEWA-fibre-rope/GWEA-twisted-hemp-rope-%C3%98-12-mm-25-m-long-brown-beige-sid2033331.html)
- **Hemp gets slack and rots when it is wet.** It is under the roof, but somebody must twist it tight again from time to time
- **No steel:** screws would be quicker. Our rule is that only what stands in the ground may be steel
- **Not done:** pipes for fresh water. In the common house, how the low wall in the attic is tied to the joists below it. Where the legs pass the plastic sheet it has holes, 324 pairs in a house

## F63 The skin was held by nothing. Now one hook in every slot holds it in a storm
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F57]], sets/banyan/kit.js, sets/banyan/hand.mjs

The panels of the outer skin “hung on pegs”. No peg was in the drawing, and a peg that points outward cannot hold against wind that pulls outward.

- **Slots:** every plate has two, 4.8 by 2.2 cm, right through, halfway up. Whether a plate lies or stands, its slots are exactly behind the middle of a panel. That is true for all 798 panels of the house and the common house
- **The hook** is one piece. It goes through a slot upright and is turned a quarter. The panel hangs on its lip, so the hook cannot turn back
- **One panel comes off alone:** lift it by 16 mm, swing it out like a door. No tool
- **Rain:** a strip on the back of each panel reaches 2 cm behind the next one. What the wind drives into the joint runs down on it. Nobody has sprayed water at it
- **Inside** the same slots are free for shelves, lamps and tools

| In the worst storm at a corner of the house | Strength used |
|---|---|
| Strip on the back of a panel | 97% |
| Boards | 26% |
| Head of the hook, pressed on the plate | 89% |
| Head of the hook, cut | 39% |

- **The most pulled hook** holds 1.7 kN, since the boards at the corners hang on the skin ([[F78]])
- **More pieces:** 932 hooks for a house. With the roof its pieces are now about 6,200 ([[F64]])
- **In the frame** the slots do no harm. We calculated the 54 most loaded plates of both houses finely, in one storm, with and without them: their stress stays the same within about 1%. The wood between the slots of the keys uses 53% at most
- **The roof:** [[F64]]. Windows: [[F77]]

## F62 Our ground was too good. On real ground the house for eight failed, and what makes it stand
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F57]], [[F60]], sets/banyan/form.js, tools/hill.mjs

Until now our test let the ground hold as much as the house wanted. The house stood on 372 screws of one meter. [One maker's table](https://app.nextpim.de/Cloud/6118eacef55a4834b44c3623/a3ba70a2-990d-432c-fb8c-08d79e6bb09c/Produktdatenblatt_Schraubfundamente_EN.pdf) says what such a screw holds in firm clay: 1.4 kN when pulled, 2.3 kN when pressed. A storm pulled with 6 kN and pressed with 23.

| House for eight, worst weather | Limit | Strength used |
|---|---|---|
| Ground as before | 100% | 92% |
| Real ground, the house as it was | 100% | **111%** by the keys, more by the screws |
| Walls across the house closed on both sides, 64 long screws in compacted sand | 100% | 86% |
| The same with soft joints | 100% | 85% |
| The same in firm clay, screws of 1.6 m | 100% | **about 145%** by the screws |
| The same in firm clay, screws of 2.1 m | 100% | 93%, soft joints 97% |

- **Pressed:** the sills lie on trenches of packed gravel, 50 cm wide and 40 deep. No concrete. 35 m³ of gravel for a house: much digging
- **Pulled:** only when a storm on the long side also lifts the roof. 64 screws of 1.6 m at the outer corners of the trunks, six at each corner in the middle of the house, three at the ends, two between. In place of 372
- **The common house** stands by its weight alone
- **The other buildings of Banyan** on ground that gives and cannot pull at all, in three or four of the 19 weathers: a hill with three storeys stands (85%), the bay (92%), the bridge (87%). **The court fails**, 124% when a storm lifts it. The halls and soft joints are not checked yet
- **The ground decides which screw.** By the table one of 1.6 m holds 4.7 kN in compacted fine sand, and we allow 3.3. In firm clay it holds 2.7. There it must be 2.1 m long, and that one weighs about 11 kg, more than our limit of 10. We tried more of the short ones in clay, and doors in more walls: 107 to 118%
- **In soft clay** even the longest holds 0.9 kN. Do not build there like this
- **Our guesses:** 1 kN lifts a screw 1 mm. 15 kN press a meter of sill down 1 mm. In a storm each screw must also hold about 2 kN sideways, the table does not say if it can
- **Before building:** pull a few screws on the real ground. That is what the makers ask for too
- **Not done:** frost, ground that sinks unevenly, how the sill holds on to the plates above it

## F61 A commune for 24: what the weather gives, and what land and work it takes
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F57]], [[F58]], [[F60]], sets/banyan/year.mjs

Three houses for eight and a common house share water and power. Ten real years of weather, day by day.

| | West Wales | East of Germany | North of Missouri | Oregon | South of Portugal |
|---|---|---|---|---|---|
| Firewood a year, stacked | 46 m³ | 52 m³ | 54 m³ | 41 m³ | 12 m³ |
| Forest that grows it | 7 ha | 7 ha | 8 ha | 6 ha | 2 ha |
| Tank, so that 40 liters a day for each person never run dry | 45 m³ | none is enough | 80 m³ | 145 m³ | none is enough |
| Water the garden wants in a summer | 980 m³ | 1,160 m³ | 1,090 m³ | 1,240 m³ | 1,330 m³ |
| Dark days a year, battery of 60 kWh | 12 | 17 | 0 | 3 | 0 |

- **Sharing helps.** In Wales a house alone has 43 dark days a year with a battery of 40 kWh. The four buildings together have 12 with 60. If everyone uses half in dark weeks: none, in all five places
- **A roof cannot water a garden.** All roofs together catch 260 to 700 m³ in a year. A commune needs a stream, a pond or a well
- **Land:** garden 0.3 ha, forest 2 to 8 ha. Sieben Linden in Germany has [0.6 ha for each person](https://siebenlinden.org/wp-content/uploads/2018/04/StudieUniTurinFinal.pdf), forest and fields together. For 24 that is 14 ha
- **Work:** a garden takes about [2.8 hours a square meter and year](https://pmc.ncbi.nlm.nih.gov/articles/PMC7156066/). With 110 m² each, that is 6 hours a week for every person
- **Money:** wood and plywood alone come to about €13,000 a person, from a few prices we found in shops. Screws in the ground, glass, sun panels and batteries are not in it
- **The low sun:** the house in the south stands far enough away that its shadow at noon on 21 December, 32 m long at 52 degrees north, misses the windows behind it
- **Assumed:** 1.2 kWh a day for each person, 19 °C, 7 stacked m³ of wood a hectare and year, 3 mm of water for the garden on every dry summer day
- **Food and compost:** [[F69]]
- **Not done:** animals, dirty water, paths, permits. The failures of real communes we read about came from money, permits, overwork and fire, not from beams

## F60 A common house for 24, two rooms deep, from the same pieces
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F57]], [[F59]], sets/banyan/house.js, sets/banyan/hand.mjs, tools/hill.mjs

One storey, four bays long and two deep. A kitchen, three tables, two stoves, a bath, a workshop. No new kind of piece.

| | Limit | Ordinary joints | Soft joints |
|---|---|---|---|
| Strength used, worst of 19 weathers | 100% | 96% | 92% |
| Lean of the storey | 20 mm | 8.8 mm | 13.8 mm |

- **Roof:** a rafter is too short for half of this roof. Two pass each other over a low wall in the attic. By hand: rafters 44%, the three joists under that wall 68%
- **At the ridge** the two sides lean on each other and push 6 kN outward a rafter. Where two rafters pass, that needs three oak pegs. What a peg holds is still our guess
- **Pieces:** about 6,600, 35 tons. As much as the house for eight, for one storey
- **On the ground:** its weight alone holds it in every storm we tried. It has 28 long screws all the same ([[F62]])
- **Not done:** one plate gone. Beside the low wall 28 cm of the attic floor have no wool, whole mats do not fit

## F59 A house needs fewer plates than a hill, and money decides more than strength
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F57]], sets/banyan/stuff.mjs, tools/hill.mjs

One house takes 2,300 m² of thin birch plywood, 18 m³ of spruce and 11 m³ of larch. At the [one bulk price we found](https://buildersmerchant.com/products/bulk-buy-birch-plywood-6-5mm), £18 to £20 a square meter, the plywood alone costs more than £40,000. So we left out plates, group by group, and looked at what still stands.

| Left out | Plates | Strength used, limit 100% |
|---|---|---|
| nothing | 0 | 89% |
| the third side inside every band | 78 | 89% |
| the trunk walls that look into a band across the house | 80 | 90% |
| the shelves too | 198 with both above | 88%, but with soft joints it leans 19.9 mm, limit 20 |
| lower sides of the upper bands | | **170%** |
| lids of the bands across the house | | **203%** |
| jambs on the inside | | **128%** |
| rings on the trunks | | **124%** |

- **Kept:** the first two are gone now, and the skins are 6.5 mm in place of 7.5. That is 1 m³ in 5 of the plywood in the frame. The shelves stay
- **Given back:** 54 plates. On real ground the walls across the house need plates on both sides ([[F62]]). The table above was made before, on ground that was too good
- **Taken back:** four trunks open toward a passage were to be cupboards. They had no floor, so they were shafts. 32 plates close them again ([[F74]])
- **Gained:** the lighter plate has room for wool, so all of them can be warm
- **Only for a house one room deep.** The hills are not tested this way
- **Hours:** 2,400 pieces must be glued, 22,000 parts sawn. Nobody has timed it. Making the pieces is surely more work than putting them up

## F51 A round hall of 14 m under a garden
status: holds
front: yes
how: calculated
day: 2026-12-28
see: [[N15]], [[F50]], [[F47]], jumps/four, sets/banyan

A fourth far search, for large halls. 16 hollow walls stand around the hall like the spokes of a wheel, with rooms between them. Higher up each one reaches further in, until all press against each other around a skylight. The roof pushes them outward, the rooms that lean inward push back.

| | Round | In the grid ([[F50]]) |
|---|---|---|
| Hall | 14 m wide | 12.6 by 12.6 m |
| Height | 8.4 m in the middle | 6.7 m under the great walls, 10 m between |
| Roof | garden on all of it | glass over the middle, gardens around it |
| Strength used, worst storm or snow | 92% | **128%** |
| Lean of a storey, limit 20 mm | 8.6 mm | 8.3 mm |
| Wood on a square meter of floor | 51 kg | 61 kg |
| Sizes of plate | 19 | 2 |
| Floor in a hill | a building of its own in a hole of 26 m | grows out of the hill |

- **Pieces:** 83% of the plates are those of the [banyan](#set/banyan) or their halves. The rings between the walls need a length for each radius
- **One plate gone:** each of 210 in snow, weaker weather. All stand
- **At the foot** a wall pushes outward with 8% of its weight. Friction holds that, no pulled ring is needed
- **Wider:** 16.3 m fails under a full garden, 115%. With no soil on the inner 11.8 m it stands, 95%
- **Weak spot:** with joints 0.4 times as stiff it fails, 105%, and the roof sinks 42 mm, limit 39 ([[F55]])
- **Not solved:** only 48 cm inside a wall for a hand with a key; how two plates side by side share weight; the last plates are set 9 m above the hall
- The round hall is the only large hall that stands now. One in the grid would need no new pieces, but it fails ([[F50]])

## F50 A hall of 12.6 m in the grid does not stand yet
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[N15]], [[F44]], [[F47]], [[F53]], sets/banyan, tools/hill.mjs

Until 30 December this said that the hall stands, with 89%. That was wrong. Our program held short seams in one point only ([[F53]]). With the mistake mended the hall fails.

Four trunks in the middle of a [banyan](#set/banyan) with three storeys begin only above the second storey. Below them is one room of 12.6 by 12.6 m. Two things carry what lies above:

- **Great walls.** Both sides of every band above the hall are closed from trunk to trunk. So each line is a hollow beam as high as a storey
- **Steps.** Under them courses of plates reach out from the edge, each one further than the one below. The weight is pressed to the sides, as in an arch

| Hall of 12.6 m, three storeys, glass over the middle, gardens around it | Limit | Result |
|---|---|---|
| Strength used, worst of ten storms and snows | 100% | **128%** |
| Strength used, snow alone | 100% | **121%** |
| Lean of a storey | 20 mm | 8.3 mm |
| Kinds of weather it stands | 10 | **3** |

- **Weak place:** the top corners of the trunks that hang above the hall. The keys there are pulled too hard. The wood itself is not the problem: plywood 81%, pressed edges 92%
- **Next:** more keys or another plate at these corners
- A smaller hall of 8 m, and halls with one plate gone, are not calculated again yet
- With a fourth storey or gardens over all of it the hall failed even in the old, kinder numbers
- The round hall has a program of its own that never had the mistake. It stands ([[F51]])

## F49 A hill made of bookcases: half the wood, but it hangs on tight pegs
status: holds
how: calculated
day: 2026-12-28
see: jumps/three

A third search far away. Every wall is a bookcase 25 cm deep. Its upright boards stand on the boards of the storey below and carry the joists, so soil goes straight down. The backs of the bookcases carry the storm.

| Three storeys, 35 rooms | Limit | Bookcases |
|---|---|---|
| Lean of a storey, pegs with 0.3 mm of play | 20 mm | 16.8 mm |
| Pegs with 1 mm of play, the first guess | 20 mm | **26.6 mm** |
| Joints 0.4 times as stiff | 20 mm | **31 mm** |
| Strength used | 100% | 88% |
| Wood on a square meter of floor, without joists | | 23 kg |

- four storeys, the bay and the court fail
- the place where floor and wall cross is not solved
- calculated with points and springs, which is kinder than the look at the [banyan](#set/banyan)

What we keep: weight goes down through many things that stand. A wall for the storm must be as wide as it is high.

## F56 A turned square carries a roof over 8 m with the pieces we have
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[P-lantern]], [[F50]], [[F55]], jumps/five, sets/banyan

A fifth far search, this time in sacred geometry. Houses in the Pamir mountains have roofs of squares inside squares. We built one from the [banyan](#set/banyan): two rings of hollow beams, one on the other, each turned by an eighth of a turn. The corners of a ring stand on the middles of the beams below.

| Hall | Strength used | With soft joints ([[F55]]) | Roof sinks, soft joints |
|---|---|---|---|
| 8 m, glass | 51% | 61% | 15 mm, limit 27 |
| 8 m, garden around it, glass in the middle | 52% | 61% | 16 mm |
| 8 m, garden on all of it | **121%** | **146%** | **37 mm** |
| 12.6 m, glass | **119%** | **130%** | **44 mm**, limit 42 |
| 17 m, glass | **179%** | | **46 mm**, without soft joints |

- **No new piece.** The rings only lie on each other, so no corner of 45 degrees must be cut
- **Any one plate gone:** it stands, with 55% in weaker weather
- **The seat matters as much as the span.** At 8 m a trunk stands under every corner of the first ring. At 12.6 m there is none, all the weight lands on a few points of the wall, and deeper beams help little: 113%. At 17 m there are trunks again, but the beams are too weak
- 59 kg of wood on a square meter of hall, 3.4 m high. Half as high it still stands, 75%, with soft joints 89%
- **Not solved:** where two rings cross, up to 19 kN press on a spot of 8 by 11 cm. By hand it holds about 18. It needs a board between them
- **Not looked at:** the hall below the roof. Its walls are taken as stiff

## F55 With joints as soft as in real walls, four storeys of the banyan still stand
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F39]], [[F47]], [[F51]], [[F54]], tools/hill.mjs

In real walls of plywood boxes the joints worked only 0.4 times as stiff as when they were tested one by one ([[F39]]). So we made every joint of the [banyan](#set/banyan) that much softer, just as strong as before, and sent the same storms and snows.

| | Strength used | With soft joints | Lean, limit 20 mm |
|---|---|---|---|
| Three storeys | 85% | 92% | 10.6 mm |
| Four storeys | 89% | 96% | 12.2 mm |
| Bay | 83% | 86% | 13.0 mm |
| Two hills and a bridge | 77% | 84% | 12.6 mm |
| Around a court | 90% | **105%** | **21.3 mm** |
| Round hall of 14 m | 92% | **105%** | 15.3 mm |

- Buildings lean almost twice as far, but most stay inside the limits
- The court fails in 3 of 19 storms. In the round hall the plywood goes over its limit, and the roof sinks 42 mm, limit 39
- 96% leaves no room for anything else we have not counted
- **Not looked at:** gaps in the seams, wood that gives way over years, softer feet

## F54 The plate of the banyan needs a rib inside, or its skins buckle
status: holds
front: yes
how: by hand
day: 2026-12-30
see: [[F47]], sets/banyan/skins.mjs

The plate of the [banyan](#set/banyan) is two skins of plywood, 7.5 mm thick, on a rim of spruce. Between the rims 50 cm of skin are free. The program took ribs between the skins for granted. The plate we described had none. Now it has one, in the drawing and in the calculation.

| Pressed along its length | The skins buckle at |
|---|---|
| Rim only | 6 to 11 N/mm² |
| One rib in the middle, 18 mm thick | 27 to 48 N/mm² |
| What the test allows for the wood | 12 N/mm² |

- The skins of the worst plates carry about 8 N/mm². With the rim alone some could buckle before the wood gives way
- One rib solves it. It weighs 0.6 kg, so the plate grows from 9.4 to 9.9 kg. Our limit for one person is 10 kg
- Two plates go over that limit: the lowest ones of tall trunks, 10.3 kg, and the wide wedge plate of the round hall ([[F51]]), 10.4 kg
- The first number is for skins that can turn at the rim, the second for skins held firmly. The truth lies between

## F53 Short seams were held in one point: Banyan uses more of its strength than we said
status: holds
how: calculated
day: 2026-12-30
see: [[F47]], [[F50]], engine/look.js

Our program holds two plates together at points along their seam. A seam of 56 cm got only one point in the middle. So a plate could turn around it like a pinwheel, which no real plate with keys can do. Now every seam has two points or more, at places where they resist a turn exactly as the whole seam would. The plates also got a rib ([[F54]]).

| [Banyan](#set/banyan) | Before | Now | Lean of a storey, now |
|---|---|---|---|
| Three storeys | 74% | 85% | 6.1 mm |
| Four storeys | 80% | 89% | 7.0 mm |
| Bay | 92% | 83% | 7.8 mm |
| Two hills and a bridge | 71% | 77% | 7.9 mm |
| Around a court | 78% | 90% | 13.0 mm |
| Hall of 12.6 m | 89% | **128%** | 8.3 mm |

- The buildings are stiffer than we said. Stiff corners draw more force to themselves, so most of them use more of their strength
- 89% is close to the limit. Forces gather at corners, and a finer net may see more
- Two new tests against sums on paper would have caught it: a narrow plate on a seam, and on its feet, pushed along its edge
- Found by building a hill plate by plate ([[F52]]): a single plate fell over in the direction in which it is strongest
- Older results with this set, [[F43]], [[F44]], [[F45]] and [[F46]], were made the old way
- [Cuttlebone](#set/cuttlebone) and the hive changed by a few points. Only the high room of Cuttlebone with a balcony crosses the limit now, from 98% to 103%
- Barnacle uses less than we said, one room 108% in place of 129%. It still fails, and so does Coral

## F52 A hill of 10 rooms can be put up plate by plate
status: holds
front: yes
how: calculated
day: 2026-12-30
see: [[F47]], sets/banyan, tools/order.mjs

A program adds the 1492 plates of a small [banyan](#set/banyan) one by one. After each plate somebody leans on it with 25 kg, from four sides, on a day without wind. The half-built hill must not tip over, not move more than 20 mm and not break.

| | Plates |
|---|---|
| Stand at once | 1372 |
| Must be held until the next ones are in | 120 |

- **The first six plates of every trunk** must be held, 96 together. Then the ring is wide enough
- **One or two plates in the middle side** of 16 of the 28 bands must be held, 24 together, until the next one joins them. These are the bands at the edge of a storey
- **The order matters.** The lowest plates of the jambs come right after the lowest ring of a trunk. They give it a wide foot. In our first order trunks could tip over until the second ring was closed
- No props are needed, only hands. The worst plate moves 10 mm
- Every plate has a free way in
- **Not looked at:** wind while building, floors, how a hand reaches the keys, how plates get up to the second storey

## F47 Jambs: the band stands on something, and four storeys need no walls
status: holds
front: yes
how: calculated
day: 2026-12-28
see: [[F44]], [[F45]], [[F46]], sets/banyan, tools/hill.mjs, jumps/three

Snow alone used 85% of the strength of the four-storey [banyan](#set/banyan). So the weight was the problem, not the storm. Now an upright plate stands under each end of a band, at both sides, like the jamb of a door. It only has to press. The band can be half as deep.

| | Deep bands | Bands on jambs |
|---|---|---|
| Four storeys, 84 rooms, no walls | **122%** | 89% |
| Three storeys, 35 rooms | 97% | 85% |
| Two hills and a bridge | 96% | 77% |
| Around a court | 89%, with 6 walls | 90%, no walls |
| Bay | 100%, with 10 walls | 83%, with 6 walls |
| Any one plate gone, two storeys | 91% | 86% |
| Door between two rooms | 3.36 m wide, 2.16 m high | 2.24 m wide, 2.72 m high |
| Wood on a square meter of floor, four storeys | 48 kg, with 8 walls 50 | 52 kg |
| Pieces | plate, key | plate, half plate, key |

- **Outside** the wind turns the jambs like open doors. A shelf between each pair stops that
- **Inside** the top plate of a jamb lies along the band and reaches 56 cm further. Without it 9 of 761 plates could not be missed. Outside the wind catches that plate, so there it is short
- More walls do not always help. A wall on a thin band pries at it
- The numbers on the right are new since 30 December ([[F53]]). The deep bands are not calculated again. One plate gone was calculated just before the plate got its rib ([[F54]])
- Not tested: one plate gone at four storeys, slots in a jamb

The idea joins two others: hinges that only press ([[F45]]) and thin bands ([[F46]]). A third far search came to the same place by itself: set boards into the niches and take the soil off the bands.

## F46 Leaning plates under thin bands: more headroom, not enough strength yet
status: holds
how: calculated
day: 2026-12-28
see: [[F45]]

The two far searches said: weight and storm should not share one joint. So we gave the [banyan](#set/banyan) limbs: plates that lean from a trunk up to a thinner band and only push. Walls behind some niches take the storm.

| | Deep bands | Thin bands on limbs |
|---|---|---|
| Room to walk under a band | 2.16 m | 2.72 m |
| Wood on a square meter of floor, three storeys | 50 kg | 52 kg |
| Hill of three storeys, 10 kinds of weather | all pass | 2 fail, keys at 102% |
| Any one plate gone, small hill | all 678 pass | 632 of 633 pass, the worst at 111% |
| Bay, court and bridge, 19 kinds of weather each | all pass | all three shapes fail, up to 139% |

- without limbs, thin bands fail by far
- limbs alone do not hold a storm: the bridge has no walls and fails in it
- not solved: the seat. A limb pushes about 18 kN down along the wall of the trunk, as much as three keys can hold

So the deep bands stay. Limbs are worth another look once there is a seat for them.

## F45 Two searches far away: weight and storm should not share one joint
status: holds
front: yes
how: calculated
day: 2026-12-28
see: jumps

Two searches for something quite different from the [banyan](#set/banyan), one without any joint that is bent, one with a shape that is stiff by itself. Same soil, same storms, three storeys, 35 rooms.

| | Banyan | Hinges that only press | Leaning legs between the rooms |
|---|---|---|---|
| Lean of a storey, limit 20 mm | 9.5 mm | 9.5 mm | 12.5 mm |
| Strength used | 97% | 90% | **106%** |
| Wood on a square meter of floor | 50 kg | 16 kg | 43 kg |
| Weak side | much wood | falls in a storm if the soil is gone. The knot is not drawn | legs stand in the passages |

- Both came to the same advice: keep the wide trunks, let the weight go straight down, and let something slanted that only pushes carry the storm.
- Tried and dead, with a sum for each: arches, houses of cards, floors hung from masts, ropes as stays, a honeycomb standing on edge, a spiral floor. They are in `jumps/one/result.md` and `jumps/two/result.md`.

## F06 Round shapes waste floor
status: holds
how: calculated
day: 2026-12-27

| Room of similar size | Floor on which you can stand up |
|---|---|
| Dome | 4 m² |
| Square | 14 m² |

Domes side by side also leave gaps.

## F31 A big building is short of tight joints, not of wood
status: holds
how: calculated
day: 2026-12-27

A stepped hill on hollow trunks, 1.3 m wide and 4.8 m apart, made of one light plate. Storm from the side, joints counted once. 20 mm a storey are allowed.

| Hill of three storeys, trunks with an opening | Movement a storey |
|---|---|
| Perfect joints | 3.4 mm |
| Tight wooden keys | 12.1 mm |
| 0.3 mm loose | 17.1 mm |
| 1 mm loose | 27.5 mm, too much |

Thicker plywood, 9 mm in place of 6.5, saved only 1 mm. The key has to pull itself tight. These are quick looks with guessed joints, so nothing is proved yet. The plates of this first hill did not quite fit together ([[F32]]). The better one shows the same.

## F32 Trunks should be closed, and walls should rest on walls
status: holds
front: yes
how: calculated
day: 2026-12-27

When posts lay between the plates of a wall, the wood was crushed across its grain, and four storeys failed at 115% of the strength. With the posts inside the corners a wall rests on the wall below, and that weakness was gone.

Our first numbers for this were too good: the model still left 16 cm for the posts between the plates. The numbers in [[F34]] come from plates that touch.

## F34 The floor bands between the trunks should be as deep as a plate is long
status: holds
how: calculated
day: 2026-12-27

Trunks 1.1 m wide, 3.4 m from one to the next, storeys of 3.36 m, gardens on every terrace. Hollow bands join the trunks. Rooms lie between the bands and are 3.2 m high. One walks through under a band at 2.16 m. Keys as in [[F33]], 0.1 mm loose.

Two storeys of rooms, 16 rooms below and 4 above, in the worst of two storms and one snow:

| Bands | Most movement | Strength used |
|---|---|---|
| 56 cm deep | 42 mm | **136%** |
| 112 cm deep | 25 mm | 89% |

Larger hills with deep bands stand on the page of the [banyan](#set/banyan): three storeys and four stand only with double plates at the foot of the tallest trunks. We had written that four and five storeys stand. When we drew the hill we saw that its top storey was a single trunk without a room, so it had been one storey too many.

A few storms and snows, not all. Plates that buckle and the order of building were not looked at.

## F35 A finer net changes the strength used, but hardly the movement
status: holds
front: yes
how: calculated
day: 2026-12-27
see: engine/textbook.js

| Building, one storm or snow | Triangles | Movement | Strength used |
|---|---|---|---|
| Cuttlebone, one room | 200 mm | 17.6 mm | 48% |
| | 67 mm | 17.7 mm | 45% |
| Cuttlebone, two storeys | 200 mm | 28.1 mm | 75% |
| | 67 mm | 27.9 mm | 88% |
| A box of plates | 200 mm | 15.8 mm | 82% |
| | 67 mm | 16.4 mm | **104%** |
| Small banyan, two storeys | 400 mm | 11.7 mm | 80% |
| | 190 mm | 10.2 mm | 68% |

Forces gather at the corners, and a finer net sees more of it. So a result just below 100% is not a pass. The table was made before the mistake with short seams was mended ([[F53]]).

## F36 Wooden joints loosen with use, and a calculation without gaps is too stiff
status: holds
how: read
day: 2026-12-27
see: [Wang and others, 2025](https://doi.org/10.1038/s40494-025-02030-0)

A wooden frame without metal, 2.75 m high, was pushed to and fro in a laboratory, and calculated with a professional program.

| | Compared with the real frame |
|---|---|
| Strength in the calculation | 4 to 5% off |
| Stiffness in the calculation, first small push | 24 to 59% too high. It had no gaps between the pieces |
| The real frame in the second round of pushing | about a third softer than in the first, read from the curves |

So we are right to calculate with play, and we should also test how much a used building loosens.

## F37 Two faults of the simulator are repaired, and no older set changed sides
status: holds
how: calculated
day: 2026-12-27
see: engine/wood.js, engine/textbook.js

| | Before | Now |
|---|---|---|
| Plates on their edge, compared with the exact answer | 17 to 18% too stiff | 2%, short ones 8% |
| Weight of skin and insulation in the quick look | 30% of it | all of it |

What it changed:

| Set | Strength used |
|---|---|
| Hive, detailed test | at most 9 points more |
| Cuttlebone | at most 5 points up or down |
| Coral, Barnacle | up to 40 points up or down. They failed before and still do |
| Banyan | three storeys now need double plates at the foot |

## F38 A leaning building is pushed further by its own weight, but ours only a little
status: holds
how: calculated
day: 2026-12-27
see: engine/look.js, engine/textbook.js

| Building, one storm | Strength used without this push | With it |
|---|---|---|
| Cuttlebone, one room | 50% | 54% |
| Cuttlebone, one big room | 58% | 61% |
| Banyan, three storeys, double foot, coarser net | 85% | 87% |
| Banyan, four storeys, double foot, coarser net | 93% | 95% |
| A shed of crossed sticks, which leans 20 cm | 325% | 341% |

Light buildings that lean little hardly feel it. Heavy ones on loose columns do.

One result changed sides: two storeys of Cuttlebone move 42 mm where 40 are allowed, before 38. A finer net says the same. Strips across its walls have repaired that ([[F42]]).

In Coral and Barnacle, single thin plates twisted away under snow while the building stood. That came from the coarse net: in Coral's small room, calculated with a finer one, no plate did. Whether thin plates really bulge between their joints is not answered yet.

## F39 In a whole wall, joints give way more than one joint alone
status: holds
how: calculated
day: 2026-12-27
see: tools/wall.mjs, sets/cuttlebone, sets/banyan

In a [real wall of plywood boxes](https://engrxiv.org/preprint/view/2266), the joints acted 0.4 times as stiff as when tested alone. Ours are guesses.

| One meter of seam that slides | Stiffness, kN/mm |
|---|---|
| Real wall, joints tested alone | 7.5 |
| Real wall, as a whole | 3 |
| Cuttlebone, between wall strips | 2.5 to 4 |
| Cuttlebone, floors | 8 |
| Banyan | **31** |

So Cuttlebone's walls are already guessed as soft as the real one. Banyan's keys are guessed ten times stiffer.

One bad storm each, with joints 0.4 times as stiff as we guessed:

| Building | Movement now | With softer joints | Allowed | Strength used |
|---|---|---|---|---|
| Cuttlebone, one room | 18.6 mm | **20.5 mm** | 20 | 54 → 56% |
| Cuttlebone, three rooms | 19.1 mm | **25.4 mm** | 20 | 64 → 71% |
| Cuttlebone, two storeys | **42 mm** | **52 mm** | 40 | 76 → 77% |
| Banyan, three storeys, worst storey | 16.5 mm | 19.9 mm | 20 | 87 → 90% |
| Banyan, four storeys, worst storey | 19.6 mm | **26 mm** | 20 | 95 → **101%** |

- Strength hardly changes. The buildings stand, but lean too far.
- For Cuttlebone this is the pessimistic side, for Banyan still the hopeful one.
- With seams as soft as in the real wall, 3 kN/mm, three storeys of Banyan lean 40 mm a storey.
- So the open question is stiffness: a joint that is tight, and stays tight.

Banyan on a coarser net, with double plates at the foot.

## F40 A wedge that only touches is stiff when pulled and soft when it slides
status: holds
how: calculated
day: 2026-12-28
see: tools/joint.mjs, sets/banyan

One bow tie between two plates, calculated finely, with friction and soft surfaces. First two joints that others measured:

| Joint | Real, kN/mm | Ours, kN/mm |
|---|---|---|
| Bow tie of a [real plywood wall](https://engrxiv.org/preprint/view/2266), sizes read from a photo | 2.7 to 3.2 | 1.8 to 4.6 |
| [X-fix](https://cdn.shopify.com/s/files/1/0770/3373/4490/files/ETA-18-0254_ElectCopy_en.pdf), a sold wedge much like ours, its neck guessed | rated 20 | 14 to 30 |

Then the key of the [banyan](#set/banyan). We had guessed 5 for both ways:

| Key | Pulled, kN/mm | Slides, kN/mm |
|---|---|---|
| Clamped with 2 kN | 45 | 23 to 28 |
| Only touching | 19 to 25 | 3 to 4 |
| 0.05 mm loose at each side | | moves 0.25 mm before it carries |

- When it slides, the key turns in its slot.
- The slanted sides make every gap about five times larger.
- Clamping can fade with the years, so we count on touching, not on clamping.
- In the direction in which the key is driven, only friction holds.

## F41 The keys of the banyan are stiff enough, but too few fit at the ends of its bands
status: holds
front: yes
how: calculated
day: 2026-12-28
see: tools/joint.mjs, sets/banyan

We checked where a hand and a mallet reach, and where two slots would meet. The banyan as drawn cannot be built:

- Many keys at the band ends have no way in. A band side there gets one key or two, not the seven that we calculated with.
- The double plates at the foot do not fit inside a trunk.

A changed banyan, only calculated, not drawn. Sides of the bands run through the corners of the trunks, two keys hold each side at its end, lids and bottoms only touch the trunk. Skins of 9 mm at the foot in place of double plates. Keys that only touch, and only as many as fit:

| Three storeys, 35 rooms | Lean of a storey, limit 20 mm | Strength used |
|---|---|---|
| Six storms and snows | 14.2 mm | 96% |
| One key at each end, not two, coarser net | 15.2 mm | **108%** |
| 0.1 mm of play, coarser net | 18.3 mm | 98% |
| A plate of a trunk gone, full storm, coarser net | 15.2 mm | **109%** |
| A side plate of a band gone, full storm, coarser net | 19.8 mm | **339%** |

So the joint is good enough. What is missing is a band that survives the loss of one side. [[F43]] has it.

# Building and changing

## F22 Walls stand while you build them, a lid of boxes does not
status: holds
how: calculated
day: 2026-12-27
see: sets/barnacle

We put up one barnacle room on the computer, piece by piece, on a calm day.

- **Walls:** begun at a corner, they stand by themselves nearly all the time. Only a strip that starts a new side may need a hand.
- **Lid:** before it is complete, single boxes drop and the rest sags too much. It sags less in rings from the walls inward than row by row.

So the lid needs props, or a joint that carries a box from one side.

## F15 A building can stand without a piece that you cannot get out
status: holds
how: calculated
day: 2026-12-27
see: sets/cuttlebone, sets/coral, sets/barnacle

| Set, one room | Pieces that come out without moving others |
|---|---|
| Cuttlebone | 68 of 158 plates |
| Coral, barnacle | all, because pieces touch only with flat sides |

The cuttlebone still stands when any one of its plates is missing. So every set has to answer two questions: does it stand without the piece, and can the piece get out?

## F08 Support first, then change
status: holds
how: calculated
day: 2026-12-27

Before a piece that carries weight comes out, something else has to hold the load. Some roof bars of the hive need a prop.

## F04 A dangerous building can feel firm
status: holds
how: calculated
day: 2026-12-27

Without its slanted braces, our first frame moved only 4 mm on a normal day. In a storm it would have carried six times too much. So an open lock has to be easy to see.

## F09 Homes only change if the neighbors are left alone
status: holds
how: seen
day: 2026-12-27

A [tower in Tokyo](https://docomomojournal.com/index.php/journal/article/download/5/40/40) had 140 homes that could be swapped. None ever was: the ones above had to come out first, and every owner had to agree.

# Wind and ground

## F05 A light house blows away before it breaks
status: holds
how: calculated
day: 2026-12-27

Without anchors, our first room had about half of what it needs to stay upright. The feet are pulled harder than any other part.

## F21 The wind can lift a light glass roof
status: holds
how: by hand
day: 2026-12-27
see: sets/mangrove

Lift of our storm on a glass roof over a balcony, as a share of the weight of the frame. A tenth of the weight is left out, to be careful.

| Troughs | Lift |
|---|---|
| Empty | 123%, too much |
| Full of dry earth | 97%, just enough |

Empty troughs need stones.

## F26 A flat lid needs a real roof above it
status: holds
how: by hand
day: 2026-12-27
see: sets/pinecone

A storm can hold water up about 7 cm. Between wooden scales:

| Slope | Overlap |
|---|---|
| 5 on 12 | 8 cm high, just enough |
| 4 on 12 | too low |

So a flat lid of boxes needs posts, rafters and a ridge above it. This roof and its insulation weigh about 35 kg/m², all that we counted for the rooms. A garden on the roof does not fit in as well.

## F27 Cloth can cover a house in small overlaps if its seams lie on raised ribs
status: holds
how: by hand
day: 2026-12-27
see: sets/batwing

The overlap lies on top of the rib, about 10 cm above the cloth. Rain runs down the middle of the sheet, away from the seam.

| Building | Cloth, times the outside it covers |
|---|---|
| One room | 1.37 |
| Rooms of different heights | up to 1.48 |
| An older tent of ours | 2.6 |

## F28 Stretched cloth pulls ribs together, so the ribs must hold each other apart
status: holds
how: by hand
day: 2026-12-27
see: sets/batwing

In our storm a sheet pulls with up to 2.6 kN at every loop, one loop every 40 cm. That is almost what one oak pin holds.

- Between two sheets the pulls cancel out.
- At a corner, boards between the ribs have to take them.

Then nothing has to be tied to the ground, and the house feels only the wind itself. The boards may come out only when the sheets beside them are loose.

## F29 Cloth suits the roof and wooden scales suit the walls
status: holds
how: judgment
day: 2026-12-27
see: sets/batwing, sets/pinecone

| | Cloth | Scales |
|---|---|---|
| Roof with insulation | about 19 kg/m² | about 35 kg/m² |
| Seams | far fewer | more |
| Changing one | 14 wedges, neighbors stay | nothing to loosen, but the scales above it come off first |
| Years, by most accounts | fewer | more |
| Material | from far away | grows nearby |
| Care | every autumn | none |

Not drawn: how the two meet at the eave. A light roof also needs a house that holds on to the ground more firmly.

## F30 Eight wind directions are not enough for a building that only just passes
status: holds
how: calculated
day: 2026-12-27
see: sets/cuttlebone

Three rooms of [cuttlebone](#set/cuttlebone) pieces.

| Wind | Movement, limit 20 mm |
|---|---|
| From 8 directions, our quick look | 19.8 mm |
| From 36 directions | up to 22.6 mm, too much in 16 of 109 kinds of weather |

They still stand, with at most 60% of their strength used. A result close to the limit is not a pass until the directions in between are calculated.

# Furniture and balconies

## F17 Furniture should not hang from a thin wall
status: holds
how: by hand
day: 2026-12-27
see: sets/fungus

In most of our sets a wall is two sheets of about 4 mm with a hollow between. When somebody steps on a shelf pinned into them, the wood around the holes is pressed about two and a half times too hard.

A frame of its own, one upright every 80 cm, carries the same shelf easily. It leaves the wall free: a wall piece that slides outward can be changed while the shelves are full.

## F18 A deep shelf needs a leg
status: holds
how: by hand
day: 2026-12-27
see: sets/fungus

Oak pins in a square of 8 cm.

| Furniture | Carries |
|---|---|
| Arm of 32 cm | books, even a person |
| Desk 80 cm deep, held only at the wall | not somebody who leans on its edge |
| The same desk with a leg in front | somebody who leans on it, far from the limit |

## F19 What hangs outside needs its own posts, and the front row should carry it
status: holds
how: by hand
day: 2026-12-27
see: sets/mangrove

A trough of wet soil 76 cm long weighs about 75 kg, a full balcony far more. Walls of thin sheets cannot hold that ([[F17]]). Two rows of posts can.

| Front post, about 450 kg | Strength used |
|---|---|
| Three planks pinned to work as one | about half |
| Planks sliding on each other | twice what it has |

The edge of the house's floor keeps the frame from tipping. With everything heavy on the front row, a wall piece can still come out between the posts.

## F20 An arm should lie on wood, not hang on pins
status: holds
how: by hand
day: 2026-12-27
see: sets/mangrove

If the arm lies on the end of a plank in the post, the wood carries the weight and the pins only stop it from tipping. Then plain sawn wood is strong enough: splitting uses 61% at most. Where the arm hangs on its pins, as in the furniture inside, the same wood is at its limit.

Not solved: the last holes are closer to the end than the building rule allows.

# Water, light and food

## F10 A village must grow wide as it grows tall
status: holds
how: judgment
day: 2026-12-27

Rain and light reach the ground and the terraces, not the floors in between.

## F16 Rain can supply careful people, but roof gardens cannot feed them
status: holds
how: by hand
day: 2026-12-25

A wide hill of four storeys, 30 people, one meter of rain a year, most of it in winter. Rough sums that nobody has checked.

| Water for each person | Tank |
|---|---|
| 98 liters a day | none is large enough |
| 40 liters a day, dry toilets | about 300 m³. It weighs 300 tons, so it stands on the ground |

330 m² of beds give about a quarter of the fruit and vegetables, but only 1 to 3% of all food energy. Wet soil for them weighs about 340 kg/m², more than a room full of people. No set has been tested with that yet.
