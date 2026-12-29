# backup-verifier

Compare a local backup against a trusted file digest manifest in read-only mode.

**D40 · Daily challenge · Planned**  
Suggested stack — Python, hashlib

## Try the idea on paper

> Manifest includes a, b, c and the copy lacks b with c changed

Report a unchanged, b missing and c modified.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../../README.md) · [Licensing](../../../docs/Decisions.md)
