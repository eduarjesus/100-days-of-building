# D46 · Spreadsheet validation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Audit a synthetic workbook for duplicate IDs, required blanks and mixed types with cell references.

## Design exercise

Start with **Python, openpyxl**. Trace the case below before designing the interface.

- **Input** — IDs A1, A1, A2 in A2:A4 and missing name in B4
- **Observable behavior** — Report duplicate cells A2 and A3 plus missing B4 without editing the workbook.
- **Boundary condition** — Ignore completely blank trailing rows.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should formulas be distinguished from missing values?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
