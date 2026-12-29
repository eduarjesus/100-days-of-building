# D45 · Geometric growth

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Plot contributions and earned interest separately with end-of-period deposits.

## Design exercise

Start with **JavaScript, Chart.js**. Trace the case below before designing the interface.

- **Input** — Initial 100, rate 10% per period, deposit 10 for two periods
- **Observable behavior** — Final value is 142 with 120 contributed and 22 earned.
- **Boundary condition** — A zero rate produces contributions only.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would beginning-of-period deposits change the result?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
