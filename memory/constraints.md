# Constraints

What every set of pieces must do. The titles are the list on the front page, so each is one short sentence that is clear alone. `tested` says how far a program really checks it: change it only when one does. The page How we test shows that.

# Pieces

## C11 No piece weighs more than 10 kg
status: holds
tested: yes

How: A program works out the weight of every piece that has a size.

## C21 Every piece fits one grid and one lock, and there can be endless pieces
status: holds
tested: not yet

As with Lego: the stud and its spacing never change, the bricks do. Anybody can add a piece, and it fits all others.

## C12 A few basic buildings need at most 40 kinds of pieces
status: holds
tested: yes

It shows that the system is simple enough to start with. A set may have many more.

How: Counted by a program.

## C13 Pieces are never cut, so they can be used again
status: holds
tested: partly

How: A program checks the drawings of most sets.

## C14 The whole frame is wood, even the joints
status: holds
tested: yes

Only the anchors in the ground may be steel.

How: Checked when we define a set.

## C20 Pieces can be made almost anywhere, from common wood with common machines
status: holds
tested: not yet

The material is plentiful and grows back. A saw, a drill and a CNC router are enough: no special factory, and no part that only one maker sells.

How: Not checked set by set. Most sets need plywood, which comes from a mill and is glued. [Leaf](#set/leaf) needs a press.

# Building

## C04 One or two people can do most of the work by hand
status: holds
tested: not yet

A mallet and a ladder are enough for most changes. A new room or floor may take four people and one shared tool.

How: Nobody has built anything yet.

## C02 The building stands safely at every step of the work
status: holds
also: C01
tested: not yet

When you build it and when you take it apart. Each piece needs a way into its place, past the pieces that are already there.

How: A program checks that each piece can slide out. It does not plan the order of building, and we test only finished buildings, some with one piece missing.

## C05 You can see when a joint is not locked
status: holds
tested: not yet

A loose wall can feel firm on a calm day.

How: Only real people can test this.

# Changing

## C03 Any piece can be taken out without disturbing the rest
status: holds
tested: partly

Changing your wall should not mean asking the neighbors.

How: A program counts the pieces that are free to come out. It ignores weight and stuck joints.

## C16 The skin, the insulation and the frame can be replaced separately
status: holds
tested: not yet

You can always see and reach the pipes and wires.

How: Drawn for a few sets.

## C15 The building needs care only once a year
status: holds
tested: partly

You tighten the wedges and straps, and it is safe for another year.

How: Some tests include joints that have loosened for a year. How much they loosen is a guess.

# Standing

## C06 The building stands firm in storms and heavy snow
status: holds
also: C08, C09, C10
tested: partly

With wind from any side, and also when snow piles up in one place. Each floor may lean 2 cm at most. It must not lift off, slide or tip over. The joints must hold even when the wood has shrunk, swollen or bent and they are a little loose.

How: Tested on a computer for a few sets, some with loose joints and crooked wood. No set has a finished way to hold on to the ground.

## C07 The building still stands when one piece breaks
status: holds
tested: partly

How: Tested for the pieces that seemed most important.

# Whole system

## C17 Modular furniture fits the modular structure
status: holds
tested: not yet

Shelves, beds and tables share one spacing of holes with the building, so they can be hung, moved and swapped anywhere.

How: [Fungus](#set/fungus) is a first sketch. It still needs a frame of its own, because our walls are too thin to hold a shelf.

## C18 Water, power, food and waste are designed in from the start
status: holds
tested: not yet

Pipes, wires, solar panels, tanks and gardens are part of the set, and what one gives off the next can use.

How: Rough sums by hand, for thirty people. [Mangrove](#set/mangrove) is a first sketch.

## C19 The same thinking works from one room to a whole city
status: holds
tested: not yet

No part is made better at the cost of the whole.

How: We have drawn single buildings and small towns, but no city, and calculated only single rooms and small groups of rooms.
