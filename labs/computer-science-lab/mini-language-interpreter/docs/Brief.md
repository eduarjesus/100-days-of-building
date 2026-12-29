# D60 · Expression parsing

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Tokenize arithmetic, build an expression tree and evaluate parentheses and precedence.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — 2 + 3 * 4
- **Observable behavior** — The tree has addition at its root and evaluates to 14.
- **Boundary condition** — Report the position of an unmatched parenthesis.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does left associativity affect 8 − 3 − 2?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
