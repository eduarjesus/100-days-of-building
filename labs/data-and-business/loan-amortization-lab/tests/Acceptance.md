# Acceptance checks · loan-amortization-lab

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Opening balance 1000, rate 1% per period, payment 110
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — First interest is 10, principal is 100 and closing balance is 900.

## Boundary case

- [ ] Flag a payment that fails to reduce principal.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
