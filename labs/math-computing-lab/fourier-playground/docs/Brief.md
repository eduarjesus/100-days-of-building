# D19 · Frequency analysis

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Decompose a synthetic periodic signal and rebuild it one frequency at a time.

## Design exercise

Start with **Python, NumPy, SciPy**. Trace the case below before designing the interface.

- **Input** — One second of a 5 Hz sine sampled at 100 Hz
- **Observable behavior** — The dominant positive frequency is 5 Hz and reconstruction matches within 0.000001.
- **Boundary condition** — Handle a constant signal without inventing a nonzero peak.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What changes when the signal spans a noninteger number of cycles?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
