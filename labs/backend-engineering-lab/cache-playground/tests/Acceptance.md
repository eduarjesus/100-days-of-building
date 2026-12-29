# Acceptance checks · cache-playground

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Capacity 2 with requests A, B, A, C
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — One hit and three misses leave A and C cached.

## Boundary case

- [ ] Capacity zero never stores an entry.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
