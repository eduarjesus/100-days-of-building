# D25 · Pattern matching

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Highlight matches and capture groups in a worker with a time limit.

## Design exercise

Start with **JavaScript, Web Workers**. Trace the case below before designing the interface.

- **Input** — Pattern ([a-z]+)([0-9]+) on box42
- **Observable behavior** — One match contains groups box and 42.
- **Boundary condition** — Cancel a timed-out worker and allow the next run.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should a zero-length match advance?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
