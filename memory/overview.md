# Overview

The text of the front page, a long abstract. {sets}, {tried}, {passed} and {tests} are counted by the page.

Most buildings are hard to change. Moving a wall means dust, waste and a contractor, so people usually live and work around the wall where it is. We want to know whether a building can be made of light wooden pieces that one or two people can carry, fasten by hand and take apart again without damage.

The goal is a small set of such pieces, at most 40 kinds and none heavier than 10 kg, that can become a house, a workshop, a school or a shop, and later something else. People could add a room or take one away, replace a worn piece without disturbing the others, and reach every pipe and wire. The building should also help them collect rain and grow food. Our [constraints](#constraints) say what a set has to get right before anybody could rely on it.

We divide a building into layers, much as a body has bones, skin and organs. Structure carries the load, weathering keeps the rain out, the interior is what people use every day, and gardening takes in sun and rain. These layers wear out at different speeds, so each gets its own [set of pieces](#sets) and should come apart without the others. Many of the ideas start from something in nature or from an old way of building, such as a bee hive, a coral or the brackets of a temple.

Every idea begins as a 3D drawing of the pieces and the joints between them. If it looks promising, we [simulate a construction](#engine): a room made of these pieces has to stand up to storms from every side and to heavy snow, also with loose joints and with single pieces missing. Another program checks whether each piece can be taken out past its neighbors. We set the limits before each test, and we publish [the mistakes and dead ends](#log) along with the results.

So far we have drawn {sets} sets and calculated {tried} of them. None meets all our constraints. The best tested one, [the hive](#set/hive), passes {passed} of {tests} tests. The hardest problem turned out to be the joints, because wood shrinks as it dries, and a gap of one millimeter in every joint is enough to make a sound room move too much. The [findings](#findings) explain this and what else we learned, and the [roadmap](#roadmap) says what we will try next. Nobody has built any of it yet.
