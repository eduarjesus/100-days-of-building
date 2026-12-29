# D49 · Scenario modeling

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Model annual operating income under different vacancy assumptions for a fictional unit.

## Design exercise

Start with **Python, pandas**. Trace the case below before designing the interface.

- **Input** — Monthly rent 1000, one vacant month and 2000 annual operating costs
- **Observable behavior** — Collected rent is 11000 and operating income is 9000 before financing.
- **Boundary condition** — Reject vacancy outside zero to twelve months.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which costs continue during vacancy?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
