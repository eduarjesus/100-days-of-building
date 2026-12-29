# D04 · Parsing and validation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Convert canonical Roman numerals and integers in both directions from 1 to 3999.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — 1994
- **Observable behavior** — MCMXCIV converts back to 1994.
- **Boundary condition** — Reject IC and zero with a clear reason.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Can round-trip conversion detect noncanonical forms?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
