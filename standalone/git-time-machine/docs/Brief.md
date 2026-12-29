# B01 · Commit history

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Plot file changes along the first-parent history of a local sample repository.

## Design exercise

Start with **Python, GitPython**. Trace the case below before designing the interface.

- **Input** — Three commits create, edit and delete notes.md
- **Observable behavior** — The timeline shows all three events in order.
- **Boundary condition** — Handle a repository without commits.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

What history is omitted by following only first parents?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
