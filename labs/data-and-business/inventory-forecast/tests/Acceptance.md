# Acceptance checks · inventory-forecast

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Demand 6, 9, 12 followed by actual 10
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Three-period mean predicts 9 and last-value baseline predicts 12 with absolute errors 1 and 2.

## Boundary case

- [ ] Flag insufficient history for the chosen window.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
