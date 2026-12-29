# B08 · Low-rank approximation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Approximate a grayscale image with truncated SVD and plot reconstruction error.

## Design exercise

Start with **Python, NumPy**. Trace the case below before designing the interface.

- **Input** — Matrix [[1,2],[2,4]] using rank 1
- **Observable behavior** — The reconstruction matches the original within 0.000001.
- **Boundary condition** — Reject a rank above the smaller dimension.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When do the factors require more storage than the image?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
