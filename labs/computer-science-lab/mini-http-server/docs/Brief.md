# B02 · HTTP framing

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Serve two fixed local resources over loopback with a minimal GET handler.

## Design exercise

Start with **Python, sockets**. Trace the case below before designing the interface.

- **Input** — GET /hello returns hello
- **Observable behavior** — Status 200 and content length 5 match the response body.
- **Boundary condition** — Return 404 for any unknown resource without reading arbitrary paths.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why count bytes instead of characters?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
