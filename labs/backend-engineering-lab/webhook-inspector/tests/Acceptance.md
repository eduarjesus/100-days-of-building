# Acceptance checks · webhook-inspector

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Receive event demo-1 and replay once
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — History shows the original and a linked replay with the same body.

## Boundary case

- [ ] Reject malformed JSON and exclude authorization headers.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
