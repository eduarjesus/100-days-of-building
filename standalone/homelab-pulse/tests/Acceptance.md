# Acceptance checks · homelab-pulse

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Mock RAM 3 of 4 GiB, web running and db exited
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Show 75% memory, one of two running and a warning in the simulated LED.

## Boundary case

- [ ] Keep host readings available when Docker is offline.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
