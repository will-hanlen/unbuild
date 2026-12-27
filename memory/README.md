# Memory

Everything the project knows, in plain text. The site shows most of these files, so a fact is written once and both people and agents read the same words.

| File | What | Shown on the site |
|---|---|---|
| `now.md` | what is being worked on, and what comes next. Read this first, rewrite it at the end of a session | no |
| `overview.md` | the text of the front page, a long abstract | Overview |
| `goals.md` | what people should be able to do | no |
| `constraints.md` | what every set must meet, C.. | Constraints |
| `organism.md` | the long aim: a building that is renewed like a body. A line `drawing: set/view` puts that drawing there, a line `picture: site/dream.jpg \| what it shows, for people who cannot see it \| caption` an image of 2000 × 1250 points | Organismic architecture |
| `decisions.md` | choices already made, N.. Do not reopen without a new reason | no |
| `findings.md` | what we learned, F.. | Findings |
| `plan.md` | what we try next and when it is done, W.. | What we try next |
| `try.md` | ideas from reading, with sources and what to change in which file. The best ones go into `plan.md` | no |
| `questions.md` | what we do not know, Q.. | What we try next |
| `log.md` | steps, dead ends, mistakes, by day | Log |
| `ideas.md`, `dropped.md` | ideas tried once, I.. and sets given up, D.. | Ideas we tried, Sets we dropped |
| `sources.md` | what others built, L.. and P-.. | What others built |
| `numbers.md` | every number the engine uses, and where it comes from, E.. | How we test |
| `trust.md` | experiments by others that we calculated, T.. | How we test |

## An entry

```
## F11 One short sentence that can be true or false
status: holds
how: calculated
day: 2026-12-27
see: [[C06]], sets/hive

One to three sentences. What it means and where it stops being true.
```

- **Ids are never used twice.** Link with `[[F11]]`.
- **Nothing is quietly rewritten.** If a fact turns out wrong, set `status: replaced by F12`, and F12 says why. The site shows only what holds.
- **how** is one of `calculated`, `seen` (in real buildings), `read`, `judgment`, `guess`.
- **Numbers from a test are not typed.** Write `{hive/into over}`: the run `into` of `sets/hive/runs.json`. Words: `share`, `over`, `mm`, `extra`.
- **Plain words.** Somebody who has never heard of the project must understand it.
- **No names of people in the project, no email addresses, no private notes.** `node tools/check.mjs` looks for them.
