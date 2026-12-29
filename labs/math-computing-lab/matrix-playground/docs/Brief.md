# D17 · Matrix multiplication

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Show row-by-column products and check the result against NumPy.

## Design exercise

Start with **Python, NumPy**. Trace the case below before designing the interface.

- **Input** — Row [2, 3] times column [4, 5]
- **Observable behavior** — Show 2×4 + 3×5 = 23 in a 1×1 result.
- **Boundary condition** — Report incompatible inner dimensions before calculation.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why does reversing the order change the output shape?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
