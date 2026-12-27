# Constraints

What a set of pieces must get right before people can use what they build with it. `tested` says how far a program really checks it: change it only when one does.

# Building it and changing it

## C01 You can actually put it together
status: holds
tested: partly

Each piece needs a way into its place, past the pieces that are already there.

How: A program checks that each piece can slide out. It does not plan the whole order of building.

## C02 It never falls while you work on it
status: holds
tested: not yet

It has to stand after every step, when you build it and when you take it apart.

How: We only test finished buildings, some with one piece missing.

## C03 You can take out one piece without disturbing the rest
status: holds
tested: partly

Changing your wall should not mean asking the neighbors.

How: A program counts the pieces that are free to come out. It ignores weight and stuck joints.

## C04 One or two people can do it
status: holds
tested: not yet

A mallet and a ladder are enough for most changes. A new room or floor may take four people and one shared tool.

How: Nobody has built anything yet.

## C05 You can see when something is not locked
status: holds
tested: not yet

A loose wall can feel firm on a calm day, so an open lock must be obvious.

How: Only real people can test this.

# Staying up

## C06 It survives storms and heavy snow
status: holds
tested: partly

From any side, and also when snow piles up in one place.

How: Tested on a computer for a few sets.

## C07 It survives losing a piece
status: holds
tested: partly

If one piece breaks or is taken out, the rest still stands.

How: Tested for the pieces that seemed most important.

## C08 It works with real wood
status: holds
tested: partly

Wood shrinks, swells and bends, so the joints must hold even when they are a little loose.

How: Our detailed tests include loose joints and crooked wood.

## C09 It hardly moves
status: holds
tested: partly

In the worst storm, each floor may lean 2 cm at most.

How: Tested for a few sets.

## C10 It stays on the ground
status: holds
tested: partly

A light building must not lift off, slide or tip over in the wind.

How: We know how hard the wind pulls, but no set has a finished way to hold on to the ground.

# The pieces

## C11 You can carry every piece
status: holds
tested: yes

None weighs more than 10 kg.

How: A program works out the weight of every piece that has a size.

## C12 There are few kinds to learn
status: holds
tested: yes

40 at most, and fewer is better.

How: Counted by a program.

## C13 You never have to cut anything
status: holds
tested: partly

Pieces stay whole, so you can use them again.

How: A program checks the drawings of most sets.

## C14 The frame is all wood
status: holds
tested: yes

The joints too. Only the anchors in the ground may be steel.

How: Checked when we define a set.

# Living in it

## C15 It needs care only once a year
status: holds
tested: partly

You tighten the wedges and straps, and it is safe for another year.

How: Some tests include joints that have loosened for a year. How much they loosen is a guess.

## C16 You can replace one layer at a time
status: holds
tested: not yet

The outer cover, the insulation and the frame are separate. You can always see and reach the pipes and wires.

How: Drawn for one set only.
