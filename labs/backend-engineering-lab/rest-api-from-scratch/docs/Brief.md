# D29 · HTTP resource lifecycle

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Create, read, update and delete a task with documented request examples.

## Design exercise

Start with **Python, FastAPI**. Trace the case below before designing the interface.

- **Input** — Create Read, rename it Study, then delete it
- **Observable behavior** — Creation returns 201, retrieval shows Study after editing and deletion returns 204.
- **Boundary condition** — Reading a deleted task returns 404.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How do PUT and PATCH differ?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
