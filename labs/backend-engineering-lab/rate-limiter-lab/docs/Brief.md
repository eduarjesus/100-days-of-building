# D33 · Traffic control

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare fixed-window and token-bucket limits on a local API using a simulated clock.

## Design exercise

Start with **Python, FastAPI**. Trace the case below before designing the interface.

- **Input** — Three requests at t=0, limit two per minute and two starting tokens
- **Observable behavior** — Both allow two requests and reject the third with 429.
- **Boundary condition** — Test the exact minute boundary without sleeping.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

When do the two policies allow different bursts?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
