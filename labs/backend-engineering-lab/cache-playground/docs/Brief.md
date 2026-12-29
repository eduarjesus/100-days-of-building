# D34 · Cache eviction

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Measure hits, misses and elapsed time for a small least-recently-used cache.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — Capacity 2 with requests A, B, A, C
- **Observable behavior** — One hit and three misses leave A and C cached.
- **Boundary condition** — Capacity zero never stores an entry.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why should a hit change eviction order?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
