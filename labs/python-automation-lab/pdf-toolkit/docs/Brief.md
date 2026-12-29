# D11 · Page indexing

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Merge local PDFs and extract an inclusive page range through a CLI.

## Design exercise

Start with **Python, pypdf**. Trace the case below before designing the interface.

- **Input** — Two-page A followed by one-page B
- **Observable behavior** — Page 3 of the merged document contains B’s only page.
- **Boundary condition** — Reject ranges outside the document without changing originals.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Where should one-based page numbers become zero-based indexes?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
