# D38 · Directory traversal

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Rank folders by logical file size in a tree view.

## Design exercise

Start with **Python, Rich**. Trace the case below before designing the interface.

- **Input** — Folder A contains 10 and 20 bytes, B contains 5
- **Observable behavior** — A ranks first at 30 bytes and the root totals 35.
- **Boundary condition** — Skip symlink loops and flag unreadable paths.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How do logical size and allocated size differ?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
