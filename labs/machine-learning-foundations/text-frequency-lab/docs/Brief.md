# D50 · Tokenization

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Rank normalized words and show vocabulary size for a short text.

## Design exercise

Start with **Python, collections**. Trace the case below before designing the interface.

- **Input** — Coffee, coffee and tea.
- **Observable behavior** — Coffee appears twice among four tokens and three distinct words.
- **Boundary condition** — Punctuation alone yields no tokens.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should accents affect word identity?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
