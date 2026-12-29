# D23 · Safe rendering

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Preview sanitized Markdown, save a local draft and export the original Markdown.

## Design exercise

Start with **JavaScript, Marked, DOMPurify**. Trace the case below before designing the interface.

- **Input** — # Notes followed by a paragraph
- **Observable behavior** — The preview contains a heading and the exported source retains the # character.
- **Boundary condition** — Remove executable markup from preview and report unavailable storage.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why should source and rendered HTML be stored separately?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
