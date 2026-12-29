# Acceptance checks · folder-time-machine

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Before a,b and after changed a,new c
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Report a as modified, b as removed and c as added.

## Boundary case

- [ ] A second unchanged scan yields an empty diff.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
