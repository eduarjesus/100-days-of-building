# D35 · Event replay

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Store synthetic JSON events and replay them into a local test handler.

## Design exercise

Start with **FastAPI, SQLite**. Trace the case below before designing the interface.

- **Input** — Receive event demo-1 and replay once
- **Observable behavior** — History shows the original and a linked replay with the same body.
- **Boundary condition** — Reject malformed JSON and exclude authorization headers.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How would an idempotent consumer treat a replay?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
