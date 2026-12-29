# Acceptance checks · rest-api-from-scratch

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Create Read, rename it Study, then delete it
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Creation returns 201, retrieval shows Study after editing and deletion returns 204.

## Boundary case

- [ ] Reading a deleted task returns 404.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
