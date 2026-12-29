# Acceptance checks · decision-tree-explorer

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Training values 1,2 labeled low and 5,6 labeled high
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — A split at 3.5 sends 2 to low and 5 to high.

## Boundary case

- [ ] A single-class dataset produces a leaf without a split.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
