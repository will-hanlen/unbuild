# Compared with real experiments

Eight published experiments, the first six calculated with our older program. The predictions were written down before the results were opened, except where it says otherwise. It treated pieces as stiff blocks and sticks with loose joints. The two programs here are newer. They have been compared with exact answers (`engine/textbook.js`) and with two experiments, the last two here: they missed the frame, and found the wall a fifth too weak and two to three times too stiff. See [[Q09]].

## T01 Seven dry stone walls, pushed sideways
verdict: fair
read: [Lourenço and others, 2005](https://repositorium.uminho.pt/handle/1822/4603)

| Strength | between 24% too low and 43% too high |
| Movement | the real walls were 13 to 27 times softer |
| Way it fails | right, but under heavy load the real stones cracked, which we did not see |

## T02 Four thick columns standing loose on stones
verdict: fair
read: [Maeno and others, 2004](https://www.iitk.ac.in/nicee/wcee/article/13_1184.pdf)

| Strength | 20 to 30% too high |
| Movement | the real columns leaned three to four times further |

## T03 Oak pegs, 25 mm thick
verdict: good
read: [Schmidt and Daniels, 1999](https://www.tfguild.org/timber-frame-engineering-council/research-reports/view/94/download)

| Strength | we assume 3 kN for each cut through a peg, the tests give 2.8 to 5.3 |
| Way it fails | the peg gives way first, as expected. In 8 of 12 pine joints the beam split in the end, which we did not see |

## T04 A beam pushed through a post
verdict: fair
read: [Huan and others, 2024](https://bioresources.cnr.ncsu.edu/resources/study-on-the-seismic-performance-of-through-tenon-joints-with-pullout-tenon-gaps-between-mortise-and-tenon-shoulder/)

| Strength | the real joint carries five times more than our limit |
| Movement | the effect of a small gap was right. A tight joint came out three times too stiff |

## T05 Two wooden frames with such joints
verdict: poor
read: [Yang and others, 2021](https://bioresources.cnr.ncsu.edu/wp-content/uploads/2021/07/BioRes_16_3_6135_Yang_XC_Seismic_Perform_Chinese_Traditional_Timber_Frames_19015-1.pdf)

| Movement | up to three times too soft |

A weaker check: we knew the real stiffness before we calculated.

## T06 A post on a short peg
verdict: poor
read: [Sakata and others, 2012](https://www.iitk.ac.in/nicee/wcee/article/WCEE2012_4101.pdf)

| Strength | about a third of the real one |
| Way it fails | the wrong piece broke first |

A weaker check: we knew how the real post failed before we calculated.

## T07 A wooden frame without metal, pushed to and fro
verdict: poor
read: [Wang and others, 2025](https://doi.org/10.1038/s40494-025-02030-0)

| Strength | about a quarter too high: ours falls between 4.5 and 5 kN, the real one carried about 3.7 |
| Movement | far too stiff: at 2.5 kN the real frame moved about 30 mm, ours less than 1 mm |
| Why | we calculated one column between two flat faces. The real one carries layers of brackets, which give way too |

Calculated with today's simulator (`tools/frame.mjs`). A weaker check: we knew the result before we calculated.

## T08 Four walls of plywood boxes, with pegs and keys
verdict: fair
read: [Granello and others, 2022](https://engrxiv.org/preprint/view/2266)

| Strength, nothing on top | ours breaks at 43 to 60 kN, the real one at 65 |
| Strength, weight on top | ours at 57 to 73 kN, the real one held 82 without breaking |
| Movement | the real walls were two to three times softer |
| Way it fails | right: the pegs that hold the wall down |
| Why | the joints were tested one by one. In a whole wall they acted only 0.4 times as stiff, the authors found |

The closest experiment to our sets: 5.4 m long, 3.1 m high, wood held by wood. We calculated the two walls without windows, only with what was measured on single parts (`tools/wall.mjs`). A weaker check: we knew the result before we calculated.
