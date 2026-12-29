# Acceptance checks · sql-mystery-game

Use the [fixture](../examples/case.json) as a description of the scenario. These checks are pending implementation.

## Reference case

- **Given** — Reader 7 is Ada, book B was borrowed by 7 at 10:00 and by 8 at 12:00
- **When** — Run the first milestone defined in the [brief](../docs/Brief.md).
- [ ] **Expected** — A query for book B between 09:00 and 11:00 identifies Ada.

## Boundary case

- [ ] Two matching readers must appear as two leads.

## Reproduction

- [ ] Repeat with a clean state. Record the command or interaction sequence and compare the observable result with the expectation above.
