# D43 · Grouped aggregation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Rank expense categories and compute their share of a synthetic budget.

## Design exercise

Start with **Python, pandas**. Trace the case below before designing the interface.

- **Input** — Food 12, travel 10, food 8
- **Observable behavior** — Food totals 20 of 30, approximately 66.67%.
- **Boundary condition** — Handle an empty period without dividing by zero.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should refunds affect category totals?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
