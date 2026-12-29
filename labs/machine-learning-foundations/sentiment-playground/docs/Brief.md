# D53 · Model evaluation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Train a text classifier on labeled synthetic reviews and inspect mistakes on held-out data.

## Design exercise

Start with **Python, scikit-learn**. Trace the case below before designing the interface.

- **Input** — Evaluation fixture with truth [+,+,−,−] and predictions [+,−,−,−]
- **Observable behavior** — Accuracy is 75% with one missed positive example.
- **Boundary condition** — Never fit the vocabulary on held-out text.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When can accuracy hide poor recall?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
