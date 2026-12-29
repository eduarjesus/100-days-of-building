# D14 · Snapshot comparison

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Record relative paths and content digests to compare two snapshots without copying file bodies.

## Design exercise

Start with **Python, SQLite**. Trace the case below before designing the interface.

- **Input** — Before a,b and after changed a,new c
- **Observable behavior** — Report a as modified, b as removed and c as added.
- **Boundary condition** — A second unchanged scan yields an empty diff.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What information would be needed to restore file contents?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
