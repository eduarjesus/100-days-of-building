# rate-limiter-lab

Compare fixed-window and token-bucket limits on a local API using a simulated clock.

**D33 · Daily challenge · Planned**  
Suggested stack — Python, FastAPI

## Try the idea on paper

> Three requests at t=0, limit two per minute and two starting tokens

Both allow two requests and reject the third with 429.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../../README.md) · [Licensing](../../../docs/Decisions.md)
