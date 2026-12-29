# B20 · Versioned snapshots

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Save named file snapshots and compare versions inside a sandbox.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — Snapshot tea as v1 and coffee as v2
- **Observable behavior** — The diff shows tea replaced by coffee while v1 remains readable.
- **Boundary condition** — Reject duplicate snapshot names and paths outside the sandbox.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What tradeoff separates full snapshots from deltas?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
