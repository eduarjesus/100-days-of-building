# Acceptance checks · raspberry-status-led

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Healthy, warning, offline, healthy
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — The simulator records green, amber, red, green in order.

## Boundary case

- [ ] An unknown state produces a distinct fallback and shutdown clears output.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
