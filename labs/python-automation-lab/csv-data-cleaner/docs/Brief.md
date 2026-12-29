# D13 · Data quality

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Trim labels, flag missing values and remove duplicate records in a new CSV with a quality report.

## Design exercise

Start with **Python, pandas**. Trace the case below before designing the interface.

- **Input** — Rows (1, Ana), (1, Ana), (2, blank)
- **Observable behavior** — Two rows remain with one duplicate removed and one missing name flagged.
- **Boundary condition** — Preserve IDs such as 001 as strings.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When would identical rows represent separate events?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
