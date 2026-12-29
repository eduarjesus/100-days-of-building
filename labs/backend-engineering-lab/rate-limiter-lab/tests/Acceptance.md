# Acceptance checks · rate-limiter-lab

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Three requests at t=0, limit two per minute and two starting tokens
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Both allow two requests and reject the third with 429.

## Boundary case

- [ ] Test the exact minute boundary without sleeping.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
