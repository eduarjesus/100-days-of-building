# D07 · Depth-first traversal

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Carve a maze with seeded depth-first search and overlay a valid solution.

## Design exercise

Start with **Python, Pygame**. Trace the case below before designing the interface.

- **Input** — 5×5 maze, seed 42
- **Observable behavior** — Two runs with the same settings produce identical walls and a connected route.
- **Boundary condition** — A 1×1 maze needs zero moves.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would you verify that every cell is reachable?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
