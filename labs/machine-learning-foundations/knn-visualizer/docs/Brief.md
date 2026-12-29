# D52 · Nearest neighbors

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Show how changing k alters a classification and its decision boundary.

## Design exercise

Start with **Python, Matplotlib**. Trace the case below before designing the interface.

- **Input** — Points x=0 labeled A, x=2 and x=3 labeled B, query x=0.5
- **Observable behavior** — The prediction switches from A at k=1 to B at k=3.
- **Boundary condition** — Reject k larger than the training set.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does scaling a feature change distance?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
