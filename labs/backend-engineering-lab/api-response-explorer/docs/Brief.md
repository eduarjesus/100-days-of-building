# D32 · Response inspection

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Explain status, headers and elapsed time from local mock HTTP responses.

## Design exercise

Start with **Python, HTTPX**. Trace the case below before designing the interface.

- **Input** — Mock 204 with an empty body
- **Observable behavior** — Show the status and timing without attempting JSON decoding.
- **Boundary condition** — Distinguish a timeout from a server error.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which response header hints at the body format?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
