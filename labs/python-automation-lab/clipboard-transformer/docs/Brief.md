# D12 · Function composition

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Transform pasted text through a configurable sequence of whitespace and case operations.

## Design exercise

Start with **Python**. Trace the case below before designing the interface.

- **Input** — “  Hello   WORLD  ” with trim, collapse, lower
- **Observable behavior** — The result is “hello world”.
- **Boundary condition** — Empty text stays empty and nothing is logged.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which operations change the outcome when reordered?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
