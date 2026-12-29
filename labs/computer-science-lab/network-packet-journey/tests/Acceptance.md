# Acceptance checks · network-packet-journey

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Send the text hello between two simulated hosts
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — The receiver removes each simulated header in reverse order and recovers hello.

## Boundary case

- [ ] Stop the animation when a simulated frame is dropped.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
