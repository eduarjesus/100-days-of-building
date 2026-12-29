# D39 · Log aggregation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Group repeated failures in synthetic logs after removing timestamps.

## Design exercise

Start with **Python, re**. Trace the case below before designing the interface.

- **Input** — Two ERROR disk full lines and one INFO ready
- **Observable behavior** — One error group has count two.
- **Boundary condition** — Report malformed lines separately.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which fields should stay in the grouping key?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
