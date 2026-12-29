# Acceptance checks · csv-data-cleaner

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Rows (1, Ana), (1, Ana), (2, blank)
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Two rows remain with one duplicate removed and one missing name flagged.

## Boundary case

- [ ] Preserve IDs such as 001 as strings.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
