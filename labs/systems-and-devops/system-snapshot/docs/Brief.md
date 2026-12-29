# D36 · System metrics

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Summarize CPU, memory and disk readings in a portable Markdown report.

## Design exercise

Start with **Python, psutil**. Trace the case below before designing the interface.

- **Input** — Mock memory 3 GiB used out of 4 GiB
- **Observable behavior** — Report 75% memory usage with the units stated.
- **Boundary condition** — Mark unavailable metrics as unknown.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which readings depend on a sampling interval?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
