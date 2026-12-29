# D21 · Complex iteration

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Render Mandelbrot escape times and zoom around a chosen point.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — Start z at 0 and compare c = 0 with c = 2
- **Observable behavior** — The first stays bounded and the second exceeds magnitude 2 on iteration two.
- **Boundary condition** — Bound the iteration count for every pixel.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why is reaching the limit inconclusive?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
