# B03 · Scheduling policies

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Compare FIFO, nonpreemptive SJF and round robin using a shared timeline.

## Design exercise

Start with **JavaScript**. Trace the case below before designing the interface.

- **Input** — A needs 5 ticks and B needs 2, both arrive at zero in A,B order
- **Observable behavior** — FIFO finishes A at 5 and SJF finishes B at 2. Round robin with quantum 1 finishes B at 4.
- **Boundary condition** — Skip idle time correctly before the first arrival.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Which policy minimizes mean waiting time here?

Write a short answer using the sample. Change one input and predict what will happen before running it.

## Definition of done

- [ ] Demonstrate the example with a fresh checkout.
- [ ] Turn the boundary condition into a reproducible check.
- [ ] Document the command, actual output and one limitation in the project README.
