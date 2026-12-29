# Acceptance checks · mini-http-server

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — GET /hello returns hello
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Status 200 and content length 5 match the response body.

## Boundary case

- [ ] Return 404 for any unknown resource without reading arbitrary paths.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
