# D42 · State machines

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Map server health to RGB states using a simulated output adapter before optional hardware.

## Design exercise

Start with **Python, GPIO Zero**. Trace the case below before designing the interface.

- **Input** — Healthy, warning, offline, healthy
- **Observable behavior** — The simulator records green, amber, red, green in order.
- **Boundary condition** — An unknown state produces a distinct fallback and shutdown clears output.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would you prevent flicker during brief outages?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
