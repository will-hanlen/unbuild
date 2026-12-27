# Numbers

Every number the engine starts from. `value` is compared with `engine/look.js` by the check, so the two cannot drift apart.

## E01 Wood
status: holds
how: read and guessed
name: WOOD
value: {"E": 8500, "G": 620, "NU": 0.1, "ES": 11000, "GS": 690, "BEND": 14, "PRESS": 9, "SKIN": 12}

E, G, NU: stiffness of birch plywood with half its layers each way. ES, GS: spruce sticks, from the European standard EN 338, class C24. BEND, PRESS and SKIN say how much stress bending, pressing and the thin faces may use. They are guesses on the safe side of that standard. N/mm².

## E02 One meter of seam between two plates
status: holds
how: guess
name: LOCK
value: {"play": 0.3, "pull": [15, 13.5], "push": [15, 33], "slide": [15, 9], "out": [10, 3.2], "both": true}

Taken from our sums for the dovetails and hidden cards of the hive. play: mm it moves before it holds. Then stiffness in kN a mm and strength in kN, in four directions.

## E03 One joint between two sticks
status: holds
how: guess
name: JOINT
value: {"play": 1, "hold": [5, 6], "turn": null}

Two cuts of an oak pin of 3 kN each. See [[Q04]].

## E04 One meter of foot, or the foot of one stick
status: holds
how: guess
name: FOOT
value: {"play": 0.3, "down": [100, 200], "up": [15, 10], "side": [20, 10]}

No set has finished feet, see [[Q02]].

## E05 Weather, before safety is added
status: holds
how: judgment
name: WEATHER
value: {"Q": 0.7, "OWN": 0.35, "SNOW": 1.2}

Q: a strong storm at 3 m above open land. SNOW: snow on the roof, from 1.5 kN/m² on the ground. OWN: insulation and skin on the frame. kN/m². The place itself is our choice.

## E06 Wind pressure around a round building
status: holds
how: guess
name: CP
value: [[0, 1], [20, 0.7], [40, -0.1], [75, -1.1], [100, -0.7], [120, -0.5], [180, -0.5]]

Degrees away from the wind, and the share of its pressure. Below zero it pulls. Rounded, from memory.
