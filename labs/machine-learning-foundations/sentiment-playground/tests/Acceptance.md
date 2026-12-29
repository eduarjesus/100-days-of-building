# Acceptance checks · sentiment-playground

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Evaluation fixture with truth [+,+,−,−] and predictions [+,−,−,−]
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — Accuracy is 75% with one missed positive example.

## Boundary case

- [ ] Never fit the vocabulary on held-out text.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
