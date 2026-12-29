# Acceptance checks · cpu-scheduling-simulator

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — A needs 5 ticks and B needs 2, both arrive at zero in A,B order
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — FIFO finishes A at 5 and SJF finishes B at 2. Round robin with quantum 1 finishes B at 4.

## Boundary case

- [ ] Skip idle time correctly before the first arrival.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
