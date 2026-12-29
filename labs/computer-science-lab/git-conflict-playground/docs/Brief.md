# B09 · Three-way merges

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Build a disposable local exercise with conflicting edits and a guided resolution.

## Design exercise

Start with **Git, Bash**. Trace the case below before designing the interface.

- **Input** — Two branches replace the same base line with red and blue
- **Observable behavior** — Merging creates one conflict and the learner resolves it to purple.
- **Boundary condition** — Refuse to initialize over an existing working tree.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does the merge base inform the resolution?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
