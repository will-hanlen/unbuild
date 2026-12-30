# Memory

Everything the project knows, in plain text. The site shows most of these files, so a fact is written once and both people and agents read the same words.

| File | What | Shown on the site |
|---|---|---|
| `now.md` | what is being worked on, and what comes next. Read this first, rewrite it at the end of a session | no |
| `overview.md` | the text of the front page, a long abstract | Overview |
| `goals.md` | what people should be able to do | no |
| `kelvin.md` | how close a design is to never changing again | Prior art |
| `constraints.md` | what every set must do, C.. | Overview, How we test |
| `organism.md` | the long aim: a building that is renewed like a body. A line `drawing: set/view` puts that drawing there, a line `picture: site/dream.jpg \| what it shows, for people who cannot see it \| caption` an image of 2000 × 1250 points | Vision |
| `decisions.md` | choices already made, N.. Do not reopen without a new reason | no |
| `findings.md` | what we learned, F.. | Findings |
| `plan.md` | what we try next and when it is done, W.. | Roadmap |
| `simulator-plan.md` | how the simulator gets faster and simpler, in ten steps | no |
| `try.md` | ideas from reading, with sources and what to change in which file. The best ones go into `plan.md` | no |
| `questions.md` | what we do not know, Q.. | Roadmap |
| `log.md` | steps, dead ends, mistakes, by day | Log |
| `ideas.md`, `dropped.md` | ideas tried once, I.. and sets given up, D.. | Ideas we tried, Sets we dropped |
| `prior-art.md` | animals, buildings, people and toys that shaped our pieces, and mistakes of others that we do not copy, A.., L.. and P-.. | Prior art |
| `moodboard.md` | the pictures of the moodboard, in the order in which they hang: where each comes from, that it is free to use, and what it shows, for people who cannot see it. The files are in `site/moodboard/` | Moodboard |
| `numbers.md` | every number the simulator uses, and where it comes from, E.. | How we test |
| `method.md` | what kind of calculation the simulator does, in plain words and for engineers. Change it together with `engine/look.js` | How we test |
| `trust.md` | experiments by others that we calculated, T.. | How we test |

## An entry

```
## F11 One short sentence that can be true or false
status: holds
how: calculated
day: 2026-12-27
see: [[C06]], sets/hive

What it means and where it stops being true: a small table, or one to three short sentences.
```

- **Ids are never used twice.** Link with `[[F11]]`.
- **Front and archive.** We work on few things at a time. A finding that shapes the main set gets `front: yes`, a plan or question that waits gets `status: rests`, a set that waits gets a line `learned:` in its `set.md`. The rest stands on the page Archive and is still true.
- **Nothing is quietly rewritten.** If a fact turns out wrong, set `status: replaced by F12`, and F12 says why. The site shows only what holds.
- **how** is one of `calculated`, `by hand` (sums on paper), `seen` (in real buildings), `read`, `judgment`, `guess`.
- **Numbers from a test are not typed.** Write `{hive/into over}`: the run `into` of `sets/hive/runs.json`. Words: `share`, `over`, `mm`, `extra`.
- **Few words, much structure** ([[N32]]). A label with a value, a list, a small table: `| label | value |`, with `|---|---|` under a first line that is a head. No introductions, nothing said twice.
- **Each line is clear alone.** Not a riddle, not a telegram. Where a sentence is needed, it is short and normal. The measure stands in the label or the head, below it only numbers. A failure is bold.
- **Nothing true is left out to sound better:** failures, limits, guesses, sources.
- **Plain words.** Somebody who has never heard of the project must understand it.
- **No names of people in the project, no email addresses, no private notes.** `node tools/check.mjs` looks for them.

## An entry in `prior-art.md`

```
## A02 The plain name of the thing
picture: site/prior-art/cuttlebone.webp 1000 × 750
shows: What is to be seen, for people who cannot see it
by: Who made the picture
license: CC BY 2.0 https://creativecommons.org/licenses/by/2.0
from: https://commons.wikimedia.org/wiki/File:...
cropped: yes

What it is and what is interesting about it, one or two short sentences.

We took: What we learned, in a few words, with a link to the set where it can be seen.

We do not copy: What we do differently, in a few words.

Comes apart again? Only where there is a drawing.

Read more: [links](https://...) that somebody has opened
```

As few words as possible, in short normal sentences: no riddles in headings, no punchlines. The structure does the work.

Every entry looks the same: picture left, words right. `drawing: yurt` shows a drawing from `research/prior.js`, beside a photograph it waits in a fold. Where no free picture exists, `no picture:` says why, and the page shows the words alone. `also: L02` is a second id for the same entry. Photographs come from Wikimedia Commons, at most 1000 points wide and 150 KB, only public domain, CC0, CC BY or CC BY-SA. The check looks at all of this.
