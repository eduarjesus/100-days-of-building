# B13 · Physical simulation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare a small-angle approximation with a numerical pendulum model.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — Zero starting angle and zero velocity
- **Observable behavior** — Both models remain at rest for 100 steps.
- **Boundary condition** — Reject nonpositive length.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

At what angle does the approximation visibly drift?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
