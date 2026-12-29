# D41 · Availability sampling

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Record timed checks for owned services with a local mock transport and success history.

## Design exercise

Start with **Python, HTTPX, SQLite**. Trace the case below before designing the interface.

- **Input** — Four checks return 200, 503, timeout, 204
- **Observable behavior** — Two successful checks give 50% sample availability.
- **Boundary condition** — Show no data before any checks run.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why might sampled success differ from time-based uptime?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
