# B04 · Fragmentation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Simulate first-fit allocation and render free blocks without touching real process memory.

## Design exercise

Start with **C, Python**. Trace the case below before designing the interface.

- **Input** — Allocate 4, 2 and 4 units in 10, then free the outer blocks
- **Observable behavior** — A contiguous request for 5 fails despite 8 free units.
- **Boundary condition** — Reject freeing an already free block.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When can adjacent free blocks merge?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
