# D55 · TF-IDF and cosine similarity

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Rank short documents by shared terms and explain the highest-weight contributions.

## Design exercise

Start with **Python, scikit-learn**. Trace the case below before designing the interface.

- **Input** — Query coffee beans against coffee beans and ocean waves
- **Observable behavior** — The identical document ranks first and the disjoint document scores zero.
- **Boundary condition** — Explain when a query has no known terms.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why do common terms usually receive less weight?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
