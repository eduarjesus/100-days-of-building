# Acceptance checks · mini-spreadsheet

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — A1=2, B1=3, C1 contains =A1+B1
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — C1 shows 5 and updates to 7 when A1 changes to 4.

## Boundary case

- [ ] Flag circular references without hanging.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
