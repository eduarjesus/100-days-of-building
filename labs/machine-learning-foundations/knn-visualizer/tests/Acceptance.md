# Acceptance checks · knn-visualizer

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Points x=0 labeled A, x=2 and x=3 labeled B, query x=0.5
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — The prediction switches from A at k=1 to B at k=3.

## Boundary case

- [ ] Reject k larger than the training set.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
