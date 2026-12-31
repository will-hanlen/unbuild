# A better simulator for evolving a set

A plan, 27 December 2026. **Step 1 is done** (`engine/once.js`): better than the trial below, it reaches 1 N on every case tried, hills with loose joints too, in 5 to 19 s a storm. **Measured** means small trials in a throwaway copy, on a computer that was also doing other work: times are rough. **Guess** is marked.

**In short:** describe a set once, change one measure at a time, drop losers by cheap tests, and solve a whole building with one factorization. (Factorization: the slow part of solving the equations. After it, one *solve* is about 17 times cheaper.)

## 1. The smallest good description

One file for each set, `sets/<id>/form.js`:

| Part | Says | Example |
|---|---|---|
| `measures` | every number that may change, with its range | skin 6.5 mm, 4 to 9 |
| `pieces` | outline, layers, wood | plate 56 × 112 cm |
| `joints` | the drawn key: sizes, wood, play, the way it opens | bow tie, one every 16 cm |
| `build(measures, plan)` | which piece lies where, and the rooms | hill 5 × 5, three storeys |

| Follows | From |
|---|---|
| weight, price, kinds, piece list, drawing | pieces and their places |
| loads | rooms: use, soil, snow, outside walls |
| strength and stiffness of joints, a low and a high value | the drawn key |
| order of building | shapes, and the way each joint opens |

**A joint belongs to a line, not to a pair of plates.** Today, where four plates meet, six joints are counted. In a small Banyan block this happens on 8 lines. It flatters the set ([[F24]]).

## 2. One step of evolution

A variant is its parent and one change: `{ skin: 7.5 }`. It passes these gates in order, and stops at the first that it fails.

| Gate | What | Time | Dropped when |
|---|---|---|---|
| 1 Count | weight, kinds, joint sums | under 1 s, guess | over 10 kg, or a basic building needs more than 40 kinds |
| 2 Small block | 2 × 2 trunks, two storeys, 3 loads | about 2 s | better than its parent in nothing |
| 3 Hill | about 1500 plates, 2 storms | about 8 s | over a limit |
| 4 Hard cases | all weather, joints 1 mm loose, one piece of each kind gone, each step of building | some minutes, guess | over a limit |
| 5 Proof | finer net, wind from 36 sides, joint by joint | long, only for winners | over a limit |

- **Gate 2 compares only with the parent.** The small block moves 18 mm a storey, the hill 11.5, so the block says nothing about the limit.
- **Limits** stand in one file, written before the test. Every result keeps a mark of the limits, the engine and the set.
- **No rest** is "not known". It is never a pass.
- **Guessed joints:** a variant wins only if it wins with the low and the high value.
- **No single score** ([[N24]]). A variant stays if no other is at least as good in everything and better in something.

| Compared | For |
|---|---|
| strength used, lean of a storey | [[C06]] |
| the same with one piece gone | [[C07]] |
| pieces that come out alone, steps that need a prop | [[C03]], [[C02]] |
| heaviest piece, number of kinds | [[C11]], [[C12]] |
| wood and pieces for each m² of floor, widest room, most storeys | build big, carry by hand |

## 3. Where the time goes

Hill of 1566 plates, one storm, today: 12 s to set up and 54 s to solve.

| Part | Share |
|---|---|
| 95 factorizations | 41 of the 54 s |
| Finding the plate nearest to each bit of cover | 10 of the 12 s |

**Why it finds no rest:** when gaps open and close, the step is only halved until it helps, often to a thousandth. The help given to open gaps fades with the number of steps, not with progress.

| Trial, measured | Result |
|---|---|
| **One factorization, then only solves** (known as ADMM), stopped at 10 N left over | hill: 54 s down to 2.4 s, and 1.6 s once for all loads |
| The same, joints 1 mm loose | hill settles to 10 N in 7 and 9 s. Not tried to 1 N. An older form of it found no rest |
| The same, hill of 7 × 7 trunks | 6 s once, then 8 and 10 s. The lead's 7 × 7 hill, a slightly older form, took 450 s with setting up |
| The same, stopped at 1 N as today | hill 13.5 s. Cuttlebone, coral, barnacle: from 4 times faster to a little slower. One of 12 runs did not get there in 1000 solves |
| One plate gone, or looser joints, **with the old factorization** | right within 0.07 mm for a plate, 0.4 mm for 1 mm of play |
| Today's method with exact steps, gaps fade with progress | 95 steps down to 51. A loose block rests that did not in 60 steps |
| Nearest plate found with a grid | set up in 1.5 s, same answer for every cover |

| Tried, does not help | Result |
|---|---|
| Coarser net, 600 mm for 400 | 53 mm in place of 37: wrong, not only rough |
| Old factorization as a helper for each new step | 1.5 times slower |
| Starting one storm from the answer of another | 38 steps in place of 25 |
| Repeated parts solved once | not tried. Only 670 of 3520 nodes touch no joint: little to win, guess |

Starting a variant from its parent's answer: 5 steps in place of 17 for a thicker skin, but 29 in place of 22 for more play. WebAssembly is already used. Threads were not measured.

## 4. How we know that it is still right

- **Today's method stays as the judge.** `tests/python.json` holds it to the Python program within 0.000000001, the hive test does the same.
- **New test:** the fast way against the judge on Cuttlebone, Coral, Barnacle and a small Banyan block, tight and loose. Limits, set now: 0.01 of strength, 0.1 mm of the largest movement. Seen so far: 0.0015 and 0.04.
- **Close to a limit** (within 5%), or when the fast way does not settle: the judge decides.
- **10 N is not 1 N.** Today a building is at rest when no node has more than 1 N left over. The fast way, stopped at 10 N, may drop a loser. It never says that something passes: for that it goes on to 1 N, or the judge decides.
- **A missing piece:** the old factorization against a building made without it, same limits.

Speed does not make the model true. Still missing: plates that buckle, real joints ([[Q04]]), real experiments ([[Q09]]).

## 5. What gets smaller

| Today | Then |
|---|---|
| `run`, `turns`, `change`, `build`, `hive`, and a throwaway runner for each set | one tool, `try.mjs`: a set, changes, gates |
| joints turned into equations twice, a calm day written twice | once |
| `form.js`, `pieces.json`, `sums.js` say the same sizes | `form.js` |
| very long lines in `engine/` | one thought a line |

To look at: one page with the family tree of a set. Each variant is a small live drawing with its one change and its numbers. Losers stay, in grey.

## 6. Steps

Each can be merged alone. After every change of `engine/` the stored results are calculated again.

| | Step | Gain | Risk | Done when |
|---|---|---|---|---|
| **1** | **One factorization, then solves**, beside today's method | about 20 times faster on hills, at 10 N, loose joints settle | stops a little early | the new test of part 4 passes, the loose hill settles |
| 2 | Nearest plate with a grid | 10 s for each hill | none seen | every bit of cover on the same plate as before |
| 3 | Judge with exact steps | fewer "no rest" | other path, same end | Python marks pass, the loose block rests |
| 4 | Weight of covers and rooms counts; wind grows with height | no weights hung by hand | old results change. The shed has Python marks: its covers get weight 0 | the load on the ground is the sum of all weights |
| 5 | `try.mjs` with gates 1 to 3 and a file of limits | no more throwaway runners | too many options | it repeats the lead's Banyan results from one line |
| 6 | One joint for each line | honest strength | sets get worse | four plates on a line carry what one drawn joint carries |
| 7 | Joints from their drawing, low and high | guesses can be seen | sums can be wrong too | the bow tie gives the numbers of its sums by hand |
| 8 | Piece gone and order of building, with the old factorization | both in one tool | a loose piece may drift | same answers as `change.mjs` and `build.mjs`, then both go |
| 9 | Banyan in the new description, drawn from it | one source | the format fits only Banyan | Cuttlebone fits too, and its result stays the same |
| 10 | Page with the family tree | choices can be seen | work on looks too early | ten variants of Banyan stand on it |

**First: step 1.** It makes every later step cheaper to test. Wind that grows with height makes our three-storey hill only a little worse (strength 87 to 90%, movement 34.4 to 36.0 mm), so it can wait for step 4. For taller hills it cannot.

## 7. Not now

- **A program that searches by itself.** It would find the holes in our model first. After step 7, perhaps.
- **Coarse nets as a first look**, and one number that ranks the sets.
- **Graphics card, a library, threads inside one solve.** Two loads side by side are simpler.
- **Dropping the slow judge.**
