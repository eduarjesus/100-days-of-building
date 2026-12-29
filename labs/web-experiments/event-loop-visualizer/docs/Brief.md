# B10 · Task queues

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Trace synchronous statements, a resolved promise and a zero-delay timer.

## Design exercise

Start with **JavaScript, DOM**. Trace the case below before designing the interface.

- **Input** — Log A, schedule timer B, queue promise C, log D
- **Observable behavior** — The trace reads A, D, C, B.
- **Boundary condition** — Reset the trace between runs and ignore stale callbacks.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why does C precede B?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
