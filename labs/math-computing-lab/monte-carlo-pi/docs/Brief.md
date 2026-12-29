# D16 · Monte Carlo estimation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Sample points in a unit square and plot four times the fraction inside the quarter circle.

## Design exercise

Start with **Python, NumPy, Matplotlib**. Trace the case below before designing the interface.

- **Input** — Points (0,0), (1,0), (0,1), (1,1)
- **Observable behavior** — Three hits give an estimate of 3 with the boundary included.
- **Boundary condition** — Do not divide by zero before the first sample.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why can a larger sample temporarily give a worse estimate?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
