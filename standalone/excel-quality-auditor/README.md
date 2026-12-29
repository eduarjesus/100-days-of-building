# excel-quality-auditor

Audit a synthetic workbook for duplicate IDs, required blanks and mixed types with cell references.

**D46 · Daily challenge · Planned**  
Suggested stack — Python, openpyxl

## Try the idea on paper

> IDs A1, A1, A2 in A2:A4 and missing name in B4

Report duplicate cells A2 and A3 plus missing B4 without editing the workbook.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../README.md) · [Licensing](../../docs/Decisions.md)
