# B18 · Uncertainty modeling

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Sample synthetic task costs from triangular ranges and show median and 90th percentile totals.

## Design exercise

Start with **Python, NumPy**. Trace the case below before designing the interface.

- **Input** — Two fixed tasks costing 30 and 70
- **Observable behavior** — All runs total 100 and both percentiles equal 100.
- **Boundary condition** — Handle fixed bounds separately and reject a mode outside the range.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What happens if task costs are correlated?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
