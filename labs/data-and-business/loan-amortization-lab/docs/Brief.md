# D44 · Amortization schedules

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare monthly and twice-monthly payments using explicit effective rates per period and fictional amounts.

## Design exercise

Start with **Python, Streamlit**. Trace the case below before designing the interface.

- **Input** — Opening balance 1000, rate 1% per period, payment 110
- **Observable behavior** — First interest is 10, principal is 100 and closing balance is 900.
- **Boundary condition** — Flag a payment that fails to reduce principal.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would you compare schedules using the same annual effective rate?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
