# D28 · Offline persistence

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Cache the application shell and create, edit and retrieve notes offline after a first visit.

## Design exercise

Start with **JavaScript, IndexedDB, Service Worker**. Trace the case below before designing the interface.

- **Input** — Save a note called Coffee, disconnect and reload
- **Observable behavior** — The note remains readable and editable offline.
- **Boundary condition** — Report failed writes without displaying a saved indicator.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why are assets and notes stored separately?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
