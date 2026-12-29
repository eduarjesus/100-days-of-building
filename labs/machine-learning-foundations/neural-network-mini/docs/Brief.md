# D54 · Backpropagation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Train a tiny nonlinear network on XOR and track loss using a fixed seed.

## Design exercise

Start with **Python, NumPy**. Trace the case below before designing the interface.

- **Input** — Binary pairs 00, 01, 10, 11
- **Observable behavior** — Target predictions at threshold 0.5 are 0, 1, 1, 0.
- **Boundary condition** — Report nonconvergence if the training budget runs out.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why does XOR need a nonlinear hidden layer?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
