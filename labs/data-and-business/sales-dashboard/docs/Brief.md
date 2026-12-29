# D48 · Interactive aggregation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Filter fictional sales by date and category and recompute revenue and order count.

## Design exercise

Start with **Streamlit, Plotly, pandas**. Trace the case below before designing the interface.

- **Input** — Two coffee orders of 5 and 7 and one tea order of 4
- **Observable behavior** — Coffee filter shows two orders and revenue 12.
- **Boundary condition** — Clear stale totals when a filter has no results.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When would counting rows overstate order count?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
