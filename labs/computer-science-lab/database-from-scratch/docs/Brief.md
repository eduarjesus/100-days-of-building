# B06 · Append-only persistence

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Implement put and get with a local append-only log and a rebuilt in-memory index.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — Write key cup as 1, update to 2 and reopen
- **Observable behavior** — Reading cup returns 2 after restart.
- **Boundary condition** — Report an incomplete final record without losing earlier entries.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How could compaction reduce repeated records?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
