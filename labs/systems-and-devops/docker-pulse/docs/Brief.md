# D37 · Container lifecycle

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Display local container names and states in a read-only terminal dashboard.

## Design exercise

Start with **Python, Docker SDK, Rich**. Trace the case below before designing the interface.

- **Input** — Mock containers web running and db exited
- **Observable behavior** — Show two rows and one running container.
- **Boundary condition** — Distinguish an unreachable daemon from zero containers.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does running differ from healthy?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
