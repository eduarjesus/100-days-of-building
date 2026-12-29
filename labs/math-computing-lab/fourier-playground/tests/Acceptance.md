# Acceptance checks · fourier-playground

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — One second of a 5 Hz sine sampled at 100 Hz
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — The dominant positive frequency is 5 Hz and reconstruction matches within 0.000001.

## Boundary case

- [ ] Handle a constant signal without inventing a nonzero peak.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
