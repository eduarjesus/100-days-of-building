# D58 · Synchronous state updates

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Edit neighbor rules and step a finite grid one generation at a time.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — Centered horizontal three-cell line on a 5×5 grid with B3/S23
- **Observable behavior** — It turns vertical after one step and returns after two.
- **Boundary condition** — Treat outside cells as dead and document the boundary.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What breaks when updates happen in place?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
