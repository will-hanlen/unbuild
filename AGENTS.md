# Unbuild: how to work here

We search for sets of light wooden pieces that people can build with, live in, change, and take apart again. Nothing has been built. We draw sets and calculate whether they would stand.

This folder is everything: the site, the memory, the simulator and the tools. Nothing needs to be installed and nothing is built. The files you edit are the files the browser reads. Only the published copy gets something more: a page with its words already in it for each address, so that search engines find them.

## Start
1. Read `memory/now.md`, then `memory/decisions.md`. `memory/README.md` explains the other files.
2. `python3 -m http.server 8000`, then open `http://localhost:8000`. Any plain web server will do. Opening `index.html` by double click does not work in every browser.
3. `node tools/check.mjs` must pass before you commit to `main`.

## Where things are
| | |
|---|---|
| `memory/` | what we know: goals, constraints, decisions, findings, plan, questions, log, ideas, prior art, numbers |
| `sets/<id>/` | one folder for each set. `set.md` its text: under "Does it work?" first one table, then each `### part` is folded, `draw.js` its buildings, `locks.js` how it locks, `pieces.json` describes its pieces. Which pieces there are comes from the drawings: `node tools/pieces.mjs` counts them into `sets/drawn.json`, the page shows what nobody described as "only sketched", with a shape taken out of a building (`shapes.json`), `sets/things.json` names what is no piece. `sets/order.json` is the order on the page Piece sets |
| `forms/`, `sets/*/room.json` | buildings the simulator can calculate. The site draws the same file |
| `engine/` | the strength test. `look.js` is the quick look, `detail.js` is the detailed test, joint by joint, `rest.js` finds where a building with loose joints comes to rest, `plan.js` and `chol.js` solve the equations, `textbook.js` gives it problems with exact answers, `numbers.c` is the small fast part, built twice: `numbers.wasm` for every browser, `numbers-fused.wasm` for the tools |
| `draw/` | how drawings are made and put on the screen. `tour.js`: ways of the camera, only drawings with one can become a GIF. `assembly.js`: a building that puts itself together, for the slider "Build it" |
| `site/` | the pages. `pages.js` says what stands where. Words come from `memory/` and `sets/`, not from here |
| `research/` | drawings of what others built, for the page Prior art. Its photographs are in `site/prior-art/` |
| `tests/` | `python.json`: answers of the older Python program, the simulator must match them. `python-hive.json`: the same for the detailed test. `runs.json`: results shown on the site |
| `jumps/` | searches for very different paths, each with its scripts and a `result.md`. The short version stands in `memory/findings.md` |
| `tools/` | `check.mjs`, `run.mjs` (makes `tests/runs.json`), `hive.mjs` (makes `sets/hive/runs.json`), `change.mjs` (pieces that go or come), `leave.mjs` (can a piece slide out), `through.mjs` (does a slider move a piece through another), `pack.mjs` (one file to send, opens with a double click), `publish.sh`, `addresses.mjs` (gives every page its own address in the published copy), `mark.mjs`, `frame.mjs`, `wall.mjs` (two real experiments, calculated), `joint.mjs` (one key, calculated finely), `hill.mjs` (hills of the banyan), `slotted.mjs` (one plate with all its slots), `dream.mjs` (makes the imagined picture `site/dream.jpg` from `tools/dream/`, and the calculated shapes of the moodboard from `tools/tension/`) |

## Common jobs
- **A new set:** copy a small folder such as `sets/hang`, change `set.md` first, add the id to `sets/order.json`, one sentence for search engines to `site/about.json`, and make its picture for shared links with `node tools/share.mjs <id>`. State: `only sketched`, until a calculation says more. A set for one part of a building, not for the frame, gets a line `part: weathering`, `part: interior` or `part: gardening`: the site sorts the sets by these layers. A set we do not work on has a line `learned: …`, one or two sentences, and stands in the archive.
- **Is an idea any good?** Write a form like `forms/shed.json` and look at it: `new Look(form, { wasm }).run('presses 0')`. The head of `engine/look.js` lists what is counted and what is not. Add the form to `tools/mark.mjs` and `site/test.js` when it is worth keeping.
- **Many variants, or a very large building?** `look.sys.rest = once(look.sys)` (`engine/once.js`) gives the same answers 2 to 10 times faster, and settles where today's way does not. `node tools/check-once.mjs` compares the two, run it after every change of either. Published results still come from `engine/rest.js`.
- **A detailed test:** `sets/hive/strength.js` turns a building into plates, joints and loads, `engine/detail.js` calculates it. What is tested stands in `sets/hive/runs.json`. Try one: `node tools/hive.mjs into`. For another set, copy the pattern.
- **Many buildings from one set?** Describe them in code, like `sets/cuttlebone/form.js`: the same description is tested and drawn. In `tools/mark.mjs` such a form is called `sets/cuttlebone/form.js#room`. Try a finer net too (`fine`): thin sheets can look too good.
- **You changed the simulator or a form:** `node tools/run.mjs` (only what is out of date; it saves each building when it is done, so it can be stopped and started again). `AT_ONCE=4` in front uses four threads instead of two: only when nobody else calculates and the computer stays cool. `engine/` or the hive's test: also `node tools/hive.mjs` (three minutes). Then the check. It fails while results are older than what made them.
- **You changed `engine/numbers.c`:** `sh tools/numbers.sh`, needs zig. Without zig, the simulator also runs on `numbers.js`, three times slower.
- **What if a piece goes?** `node tools/change.mjs gone room` takes out each plate alone, `node tools/change.mjs edge cuttlebone#up` adds up what single edges carry: the quick look counts a joint twice where many plates meet. `add` and `open` add a room and open a wall step by step, for the cuttlebone only.
- **Can a piece get out?** `node tools/leave.mjs coral#room` moves each piece straight away past the others and names what is in the way. It takes a second.
- **Is a movement possible?** `node tools/through.mjs mangrove/seasons` follows every piece of a slider and names what runs through what, and where. `check.mjs` does it for all drawings. Never loosen its limit, repair the drawing. A slider that ends in a finished building says so with `built: [0, 1]`.
- **You learned something:** one entry in `memory/findings.md`, one line in `memory/log.md`. Dead ends too. Nothing is quietly rewritten: mark the old entry `replaced by`.
- **Publish:** where `git config unbuild.to` is set, every commit on `main` is checked and published by itself (`tools/hooks`). Look for "published". If the check fails, the old site stays. Work on a branch as long as something is half done.
- **On GitHub:** where `git config unbuild.github` is set, publishing also runs `tools/github.sh`. It puts a public name on every commit, so never push `main` there by hand.
- **Several at once:** each session works in its own worktree and branch, `git worktree add ../unbuild-name -b name`, and merges into `main` in small steps.
- **End of a session:** rewrite `memory/now.md`.

## Rules
- Each fact stands in one place. Numbers from a run are never typed into a text: `{hive/into over}`.
- Words: normal prose on the front page and in the essay. Everywhere else few words and much structure, see `memory/README.md`. Always understood by somebody who has never heard of this. No slogans, no jargon.
- Drawings: only pieces, each kind in one color. No scenery. The one exception is `site/dream.jpg`, a picture of the whole aim, imagined and not calculated.
- No names, email addresses, private notes or paths of your computer in any file. The folder is made to be public.
- Say what is calculated, read or guessed. A quick look never shows that a building is safe.
- Set limits before a test, not after it.
- Keep it small. Before adding a file, a tool or a library, see if something can go. Old versions live in git.
- One heavy calculation at a time, two at most.
