# B12 · Graph exploration

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Edit an undirected graph and compare breadth-first and depth-first visitation.

## Design exercise

Start with **TypeScript, SVG**. Trace the case below before designing the interface.

- **Input** — Edges A–B, A–C and B–D with alphabetical neighbors
- **Observable behavior** — From A, BFS visits A,B,C,D and DFS visits A,B,D,C.
- **Boundary condition** — Leave isolated nodes unvisited from A.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

How does neighbor ordering affect the trace?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
