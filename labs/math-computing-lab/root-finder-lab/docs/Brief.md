# D20 · Numerical convergence

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Trace Newton and bisection iterations with a tolerance and an iteration limit.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — x² − 2 on [1, 2], Newton starts at 1.5
- **Observable behavior** — Both approximate 1.414214 within 0.00001.
- **Boundary condition** — Stop Newton safely when the derivative is zero.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which method depends on a sign change?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
