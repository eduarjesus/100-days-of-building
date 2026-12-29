# D03 · Breadth-first search

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Animate the queue and reconstruct a shortest path on a four-neighbor grid.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — 3×3 grid, opposite corners, center blocked
- **Observable behavior** — A route of four moves avoids the center.
- **Boundary condition** — Report unreachable if both exits from the start are blocked.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does a visited set prevent cycles?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
