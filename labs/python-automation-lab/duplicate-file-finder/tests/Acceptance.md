# Acceptance checks · duplicate-file-finder

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Three identical 10-byte files
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — One group contains three files and 20 reclaimable bytes.

## Boundary case

- [ ] Exclude symbolic links from the count.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
