# D06 · Asymptotic analysis

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare linear and binary search with measured times and operation counts on sorted inputs.

## Design exercise

Start with **Python, Matplotlib**. Trace the case below before designing the interface.

- **Input** — Search for 9 in [1, 2, 3, 4, 5, 6, 7, 8]
- **Observable behavior** — Linear search examines eight elements and binary search at most four.
- **Boundary condition** — Separate array creation from search time.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why do timings fluctuate while comparison counts stay fixed?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
