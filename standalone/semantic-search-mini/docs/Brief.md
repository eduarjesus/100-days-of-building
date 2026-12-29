# D56 · Vector retrieval

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare lexical and embedding search on the same tiny corpus with model and ranking details.

## Design exercise

Start with **Python, Sentence Transformers**. Trace the case below before designing the interface.

- **Input** — Query car repair against vehicle maintenance and banana bread
- **Observable behavior** — Display both rankings and record whether each retrieves vehicle maintenance first.
- **Boundary condition** — Explain missing local model files and allow a lexical-only run.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which paraphrases expose a gap between the two rankings?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
