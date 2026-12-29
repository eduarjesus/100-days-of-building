# D08 · Reversible operations

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Preview moves by extension in a sandbox and undo the last applied batch using a manifest.

## Design exercise

Start with **Python, pathlib**. Trace the case below before designing the interface.

- **Input** — notes.txt and photo.png
- **Observable behavior** — Preview shows txt/notes.txt and png/photo.png without moving either file.
- **Boundary condition** — Never overwrite an existing destination, even during undo.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which details must the manifest preserve?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
