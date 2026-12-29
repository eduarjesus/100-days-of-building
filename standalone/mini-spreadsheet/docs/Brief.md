# B05 · Dependency graphs

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Evaluate cell references and addition in a small editable grid.

## Design exercise

Start with **TypeScript, DOM**. Trace the case below before designing the interface.

- **Input** — A1=2, B1=3, C1 contains =A1+B1
- **Observable behavior** — C1 shows 5 and updates to 7 when A1 changes to 4.
- **Boundary condition** — Flag circular references without hanging.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which cells must be recalculated after an edit?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
