# I01 · Adapter boundaries

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Combine system-snapshot and docker-pulse in a read-only dashboard with an optional raspberry-status-led adapter.

## Design exercise

Start with **Python, psutil, Docker SDK, Rich**. Trace the case below before designing the interface.

- **Input** — Mock RAM 3 of 4 GiB, web running and db exited
- **Observable behavior** — Show 75% memory, one of two running and a warning in the simulated LED.
- **Boundary condition** — Keep host readings available when Docker is offline.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which interface keeps hardware separate from the dashboard?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
