# cpu-scheduling-simulator

Compare FIFO, nonpreemptive SJF and round robin using a shared timeline.

**B03 · Backlog · Planned**  
Suggested stack — JavaScript

## Try the idea on paper

> A needs 5 ticks and B needs 2, both arrive at zero in A,B order

FIFO finishes A at 5 and SJF finishes B at 2. Round robin with quantum 1 finishes B at 4.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../../README.md) · [Licensing](../../../docs/Decisions.md)
