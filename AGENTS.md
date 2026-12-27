# Unbuild: how to work here

We search for sets of light wooden pieces that people can build with, live in, change, and take apart again. Nothing has been built. We draw sets and calculate whether they would stand.

This folder is everything: the site, the memory, the engine and the tools. Nothing needs to be installed and nothing is built. The files you edit are the files the browser reads.

## Start
1. Read `memory/now.md`, then `memory/decisions.md`. `memory/README.md` explains the other files.
2. `python3 -m http.server 8000`, then open `http://localhost:8000`. Any plain web server will do. Opening `index.html` by double click does not work in every browser.
3. `node tools/check.mjs` must pass before you commit and before you publish.

## Where things are
| | |
|---|---|
| `memory/` | what we know: goals, constraints, decisions, findings, questions, log, ideas, sources, numbers |
| `sets/<id>/` | one folder for each set. `set.md` its text, `draw.js` its buildings, `locks.js` how it locks, `pieces.json` its pieces. `sets/order.json` is the order in the menu |
| `forms/`, `sets/*/room.json` | buildings the engine can calculate. The site draws the same file |
| `engine/` | the strength test. `look.js` is the quick look, `rest.js` finds where a building with loose joints comes to rest, `plan.js` and `chol.js` solve the equations, `numbers.c` is the small fast part |
| `draw/` | how drawings are made and put on the screen |
| `site/` | the pages. `pages.js` says what stands where. Words come from `memory/` and `sets/`, not from here |
| `research/` | drawings of what others built |
| `tests/` | `python.json`: answers of the older Python program, the engine must match them. `runs.json`: results shown on the site |
| `tools/` | `check.mjs`, `run.mjs` (makes `tests/runs.json`), `pack.mjs` (one file to send, opens with a double click), `publish.sh`, `mark.mjs` |

## Common jobs
- **A new set:** copy a small folder such as `sets/hang`, change `set.md` first, add the id to `sets/order.json`. State: `only sketched`, until a calculation says more.
- **Is an idea any good?** Write a form like `forms/shed.json` and look at it: `new Look(form, { wasm }).run('presses 0')`. The head of `engine/look.js` lists what is counted and what is not. Add the form to `tools/mark.mjs` and `site/test.js` when it is worth keeping.
- **You changed the engine or a form:** `node tools/run.mjs`, then the check. It fails while results are older than what made them.
- **You changed `engine/numbers.c`:** `sh tools/numbers.sh`, needs zig. Without zig, the engine also runs on `numbers.js`, three times slower.
- **You learned something:** one entry in `memory/findings.md`, one line in `memory/log.md`. Dead ends too. Nothing is quietly rewritten: mark the old entry `replaced by`.
- **Publish:** `sh tools/publish.sh host:path/unbuild`. It checks first and copies only what is committed. Ask the owner where.
- **End of a session:** rewrite `memory/now.md`.

## Rules
- Each fact stands in one place. Numbers from a run are never typed into a text: `{hive/into over}`.
- Words on the site: short, everyday, understood by somebody who has never heard of this. No slogans, no jargon.
- Drawings: only pieces, each kind in one color. No scenery.
- No names, email addresses, private notes or paths of your computer in any file. The folder is made to be public.
- Say what is calculated, read or guessed. A quick look never shows that a building is safe.
- Set limits before a test, not after it.
- Keep it small. Before adding a file, a tool or a library, see if something can go. Old versions live in git.
- One heavy calculation at a time, two at most.
