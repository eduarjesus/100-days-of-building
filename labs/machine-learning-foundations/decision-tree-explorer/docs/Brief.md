# B15 · Interpretable classification

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Train a depth-one tree and show the branch followed by a sample.

## Design exercise

Start with **Python, scikit-learn**. Trace the case below before designing the interface.

- **Input** — Training values 1,2 labeled low and 5,6 labeled high
- **Observable behavior** — A split at 3.5 sends 2 to low and 5 to high.
- **Boundary condition** — A single-class dataset produces a leaf without a split.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does tree depth affect generalization?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
