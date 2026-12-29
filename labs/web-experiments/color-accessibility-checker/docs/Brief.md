# D22 · Relative luminance

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compute text contrast from two hex colors and suggest a higher-contrast option when needed.

## Design exercise

Start with **HTML, CSS, JavaScript**. Trace the case below before designing the interface.

- **Input** — Black on white
- **Observable behavior** — The ratio is 21 to 1 and identical colors yield 1 to 1.
- **Boundary condition** — Reject malformed hex input.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why does averaging RGB channels give misleading results?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
