# Unbuild

Research on radically modular buildings. Designing a “lego” for off-grid mega-structures.

We search for sets of light wooden pieces that people can build with, live in, change, and take apart again. This folder is the whole project: the website, the drawings, the simulator and everything we have learned, including what did not work.

**Nothing has been built yet. Do not build from this.** The calculations are good enough to compare ideas, not to say that anything is safe.

## Run it

```sh
git clone https://github.com/will-hanlen/unbuild.git
cd unbuild
python3 -m http.server 8000
```

Then open <http://localhost:8000>. There is nothing to install and nothing to build. Any other plain web server works too. Opening `index.html` by double click does not work in every browser.

## Check it

You need [Node](https://nodejs.org), nothing else.

| Command | What it does | Time |
|---|---|---|
| `node tools/check.mjs` | tests the simulator, the texts, and that no piece moves through another | under a minute |
| `node tools/run.mjs` | simulates again what has changed | seconds to minutes |
| `node tools/leave.mjs coral#room` | shows which pieces can be taken out | seconds |

## Find your way

| | |
|---|---|
| `sets/` | the piece sets, one folder each |
| `memory/` | what we know: constraints, findings, roadmap, log |
| `engine/` | the simulator |
| `site/`, `draw/` | the pages and the drawings |

[AGENTS.md](AGENTS.md) explains how to work here, for people and for AI agents.

## Join in

Open an issue, or write to [@migrev_dolseg](https://x.com/migrev_dolseg) on X.

## License

[MIT](LICENSE), for everything we made. [three.js](https://threejs.org) has the MIT license (`lib/three.LICENSE`). Photographs belong to their makers: names and licenses are in `memory/prior-art.md` and `memory/moodboard.md`.
