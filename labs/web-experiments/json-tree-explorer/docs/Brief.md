# D24 · Recursive traversal

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Expand JSON objects and arrays and copy the path of a selected leaf.

## Design exercise

Start with **JavaScript, DOM**. Trace the case below before designing the interface.

- **Input** — {"items":[{"id":7}]}
- **Observable behavior** — Selecting 7 yields $.items[0].id.
- **Boundary condition** — Show null as a leaf and report invalid JSON separately.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should a key containing a dot be represented?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
