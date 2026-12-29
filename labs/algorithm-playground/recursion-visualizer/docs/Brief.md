# D05 · Call stacks

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Display each call and return while computing factorial with a zero base case.

## Design exercise

Start with **JavaScript, DOM**. Trace the case below before designing the interface.

- **Input** — factorial(3)
- **Observable behavior** — Frames descend to 0 and unwind to 6.
- **Boundary condition** — Reject negative input before creating frames.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What state must each frame remember?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
