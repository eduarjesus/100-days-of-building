# B17 · Rational arithmetic

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Scale ingredient quantities by servings while preserving units and exact fractions.

## Design exercise

Start with **Python, fractions**. Trace the case below before designing the interface.

- **Input** — 3/4 cup for four servings scaled to six
- **Observable behavior** — Display 1 1/8 cups.
- **Boundary condition** — Reject zero starting servings and avoid mass to volume conversions without density.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When should rounding occur?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
