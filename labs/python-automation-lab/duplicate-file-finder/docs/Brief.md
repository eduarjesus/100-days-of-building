# D09 · Streaming file comparison

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Group equal files by size and digest, confirm byte equality and report potential savings without deleting anything.

## Design exercise

Start with **Python, hashlib**. Trace the case below before designing the interface.

- **Input** — Three identical 10-byte files
- **Observable behavior** — One group contains three files and 20 reclaimable bytes.
- **Boundary condition** — Exclude symbolic links from the count.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why filter by file size before reading contents?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
