# D59 · Image quantization

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Convert image brightness to an adjustable character ramp with aspect correction.

## Design exercise

Start with **Python, Pillow**. Trace the case below before designing the interface.

- **Input** — One row of black, mid-gray and white pixels with ramp @+.
- **Observable behavior** — At original width the row is @+.
- **Boundary condition** — Reject an empty ramp.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does character height affect the displayed aspect ratio?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
