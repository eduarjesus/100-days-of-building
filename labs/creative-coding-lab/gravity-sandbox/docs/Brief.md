# D57 · Time integration

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Simulate two attracting bodies with editable mass and a fixed time step.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — Two equal stationary masses at opposite positions
- **Observable behavior** — After one step velocities point inward and total momentum stays near zero.
- **Boundary condition** — Avoid division by zero for coincident positions.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does step size affect energy drift?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
