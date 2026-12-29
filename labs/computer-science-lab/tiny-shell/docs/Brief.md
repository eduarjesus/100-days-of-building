# B11 · Process creation

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Launch a local program with arguments and wait for its exit status in a small prompt.

## Design exercise

Start with **C, POSIX**. Trace the case below before designing the interface.

- **Input** — Run echo coffee followed by exit
- **Observable behavior** — Print coffee once and terminate the prompt.
- **Boundary condition** — A missing program reports an error and returns to the prompt.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why must exit be handled by the parent?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
