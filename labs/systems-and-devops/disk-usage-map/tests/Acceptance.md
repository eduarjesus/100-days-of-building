# Acceptance checks · disk-usage-map

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Folder A contains 10 and 20 bytes, B contains 5
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — A ranks first at 30 bytes and the root totals 35.

## Boundary case

- [ ] Skip symlink loops and flag unreadable paths.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
