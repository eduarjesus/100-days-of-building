# homelab-pulse

Combine system-snapshot and docker-pulse in a read-only dashboard with an optional raspberry-status-led adapter.

**I01 · Integration · Planned**  
Suggested stack — Python, psutil, Docker SDK, Rich

## Try the idea on paper

> Mock RAM 3 of 4 GiB, web running and db exited

Show 75% memory, one of two running and a warning in the simulated LED.

## Study path

[Manual paso a paso en español](Manual/README.md)

1. Read the [project brief](docs/Brief.md) and sketch the solution.
2. Check the [sample case](examples/case.json) by hand.
3. Implement the smallest working version in `src/` and follow the [acceptance checklist](tests/Acceptance.md).

## Building blocks

- [system-snapshot](../../labs/systems-and-devops/system-snapshot/README.md)
- [docker-pulse](../../labs/systems-and-devops/docker-pulse/README.md)
- [service-health-monitor](../../labs/systems-and-devops/service-health-monitor/README.md)
- [raspberry-status-led](../raspberry-status-led/README.md)

## Setup and status

This folder contains a specification. No installation or runnable implementation is available yet. Add verified setup and demo commands with the first working version.

[Collection](../README.md) · [Curriculum](../../README.md) · [Licensing](../../docs/Decisions.md)
