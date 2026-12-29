# D40 · Integrity checking

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare a local backup against a trusted file digest manifest in read-only mode.

## Design exercise

Start with **Python, hashlib**. Trace the case below before designing the interface.

- **Input** — Manifest includes a, b, c and the copy lacks b with c changed
- **Observable behavior** — Report a unchanged, b missing and c modified.
- **Boundary condition** — Reject manifest paths outside the backup folder.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why does a matching digest say nothing about backup completeness?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
