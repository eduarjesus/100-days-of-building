# Acceptance checks · memory-allocation-lab

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Allocate 4, 2 and 4 units in 10, then free the outer blocks
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — A contiguous request for 5 fails despite 8 free units.

## Boundary case

- [ ] Reject freeing an already free block.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
