# B14 · Procedural generation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Generate a terrain height map from seeded interpolated value noise.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — Seed 7 on a 32×32 grid
- **Observable behavior** — Two runs with the same seed and settings yield 1024 matching heights.
- **Boundary condition** — A constant map must render without a normalization error.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What changes when you add a finer noise layer?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
