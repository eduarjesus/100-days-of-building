# D30 · Persistent mappings

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Map local short codes to HTTP or HTTPS destinations and count redirects.

## Design exercise

Start with **FastAPI, SQLite**. Trace the case below before designing the interface.

- **Input** — Create a code for https://example.org and follow twice
- **Observable behavior** — Both requests redirect to the original URL and the counter reaches two.
- **Boundary condition** — Reject unsupported schemes and return 404 for unknown codes.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How should the service resolve a duplicate code?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
