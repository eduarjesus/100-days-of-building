# D31 · Relational joins

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Solve a fictional missing-book case by joining checkouts, readers and timestamps.

## Design exercise

Start with **SQLite, Python**. Trace the case below before designing the interface.

- **Input** — Reader 7 is Ada, book B was borrowed by 7 at 10:00 and by 8 at 12:00
- **Observable behavior** — A query for book B between 09:00 and 11:00 identifies Ada.
- **Boundary condition** — Two matching readers must appear as two leads.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which join keeps a checkout with a missing reader record?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
