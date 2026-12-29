# Acceptance checks · event-loop-visualizer

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Log A, schedule timer B, queue promise C, log D
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — The trace reads A, D, C, B.

## Boundary case

- [ ] Reset the trace between runs and ignore stale callbacks.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
