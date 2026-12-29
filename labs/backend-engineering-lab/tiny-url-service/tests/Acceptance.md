# Acceptance checks · tiny-url-service

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Create a code for https://example.org and follow twice
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Both requests redirect to the original URL and the counter reaches two.

## Boundary case

- [ ] Reject unsupported schemes and return 404 for unknown codes.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
