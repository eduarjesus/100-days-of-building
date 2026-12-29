# memory-allocation-lab

Simulate first-fit allocation and render free blocks without touching real process memory.

**B04 · Backlog · Planned**  
Suggested stack — C, Python

## Try the idea on paper

> Allocate 4, 2 and 4 units in 10, then free the outer blocks

A contiguous request for 5 fails despite 8 free units.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../../README.md) · [Licensing](../../../docs/Decisions.md)
