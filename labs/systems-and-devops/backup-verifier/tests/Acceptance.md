# Acceptance checks · backup-verifier

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Manifest includes a, b, c and the copy lacks b with c changed
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Report a unchanged, b missing and c modified.

## Boundary case

- [ ] Reject manifest paths outside the backup folder.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
