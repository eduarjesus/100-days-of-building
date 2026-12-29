# I02 · Comparable cash flows

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Extend loan-amortization-lab with side-by-side fictional schedules and optional extra payments under shared rate assumptions.

## Design exercise

Start with **Python, pandas, Streamlit, Plotly**. Trace the case below before designing the interface.

- **Input** — Principal 600 at zero interest with payments of 100 versus 150
- **Observable behavior** — Schedules close after six and four periods respectively with zero interest.
- **Boundary condition** — Cap the final payment at the amount due and disclose all rate assumptions.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would you align two different payment calendars?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
