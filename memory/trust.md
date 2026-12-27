# Compared with real experiments

Six published experiments, calculated with our older program. The predictions were written down before the results were opened, except where it says otherwise. It treated pieces as stiff blocks and sticks with loose joints. The two programs here are newer. They have been compared with exact answers (`engine/textbook.js`), but not with any experiment yet, see [[Q09]].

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
