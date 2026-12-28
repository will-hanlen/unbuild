# Numbers

Every number the simulator starts from. `value` is compared with `engine/look.js` by the check, so the two cannot drift apart.

## E01 Wood
status: holds
how: read and guessed
name: WOOD
value: {"E": 8500, "G": 620, "NU": 0.1, "ES": 11000, "GS": 690, "BEND": 14, "PRESS": 9, "SKIN": 12}

| E, G, NU | stiffness of birch plywood, half its layers each way |
| ES, GS | stiffness of spruce sticks, European standard EN 338, class C24 |
| BEND, PRESS, SKIN | stress allowed in bending, in pressing and in the thin faces. Guesses on the safe side of that standard |
| Unit | N/mm² |

## E02 One meter of seam between two plates
status: holds
how: guess
name: LOCK
value: {"play": 0.3, "pull": [15, 13.5], "push": [15, 33], "slide": [15, 9], "out": [10, 3.2], "both": true}

| play | mm it moves before it holds |
| pull, push, slide, out | stiffness in kN a mm, strength in kN |
| From | our sums for the dovetails and hidden cards of the hive |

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

| Q | a strong storm up to 3 m above open land. Higher up it grows with height to the power 0.3: 1.5 times at 12 m |
| SNOW | snow on the roof, from 1.5 kN/m² on the ground |
| OWN | insulation and skin on the frame |
| Unit | kN/m² |

The place itself is our choice.

## E06 Wind pressure around a round building
status: holds
how: guess
name: CP
value: [[0, 1], [20, 0.7], [40, -0.1], [75, -1.1], [100, -0.7], [120, -0.5], [180, -0.5]]

| First number | degrees away from the wind |
| Second number | share of its pressure. Below zero it pulls |

Rounded, from memory.
