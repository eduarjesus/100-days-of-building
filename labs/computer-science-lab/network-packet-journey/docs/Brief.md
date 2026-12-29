# B07 · Encapsulation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Animate an illustrative message through a simplified sender and receiver stack.

## Design exercise

Start with **JavaScript, SVG**. Trace the case below before designing the interface.

- **Input** — Send the text hello between two simulated hosts
- **Observable behavior** — The receiver removes each simulated header in reverse order and recovers hello.
- **Boundary condition** — Stop the animation when a simulated frame is dropped.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which layer would handle retransmission in a TCP example?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
