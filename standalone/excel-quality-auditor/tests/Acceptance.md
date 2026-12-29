# Acceptance checks · excel-quality-auditor

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — IDs A1, A1, A2 in A2:A4 and missing name in B4
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Report duplicate cells A2 and A3 plus missing B4 without editing the workbook.

## Boundary case

- [ ] Ignore completely blank trailing rows.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
