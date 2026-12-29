# Acceptance checks · pdf-toolkit

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Two-page A followed by one-page B
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Page 3 of the merged document contains B’s only page.

## Boundary case

- [ ] Reject ranges outside the document without changing originals.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
