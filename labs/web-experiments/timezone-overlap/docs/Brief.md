# D26 · Time zone conversion

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Find overlapping work hours for two named time zones on a chosen date.

## Design exercise

Start with **JavaScript, Intl**. Trace the case below before designing the interface.

- **Input** — 09–17 in Panama and New York on 2026-07-15
- **Observable behavior** — Shared time is 09–16 in Panama and 10–17 in New York.
- **Boundary condition** — Show an explicit empty state for disjoint intervals.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why must the date be part of the input?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
