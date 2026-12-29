# D47 · Time series baselines

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Forecast next-period demand from a moving average and compare with the last observed value.

## Design exercise

Start with **Python, pandas**. Trace the case below before designing the interface.

- **Input** — Demand 6, 9, 12 followed by actual 10
- **Observable behavior** — Three-period mean predicts 9 and last-value baseline predicts 12 with absolute errors 1 and 2.
- **Boundary condition** — Flag insufficient history for the chosen window.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How can future information leak into a forecast?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
