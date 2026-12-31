# D01 · Sorting invariants

[Project overview](../README.md) · [Acceptance criteria](../tests/Acceptance.md)

## First milestone

Make sorting visible by animating bubble, selection and insertion sort on the same input.

## Design exercise

Start with **JavaScript, Canvas**. Trace the case below before designing the interface.

- **Input** — [3, 1, 2]
- **Observable behavior** — All three produce [1, 2, 3] and report comparisons separately.
- **Boundary condition** — Preserve repeated values and stop on empty input.

Keep the first version focused on this behavior. Isolate the rule or transformation from its input and display code when possible.

## Explain your approach

Why can two sorts perform different numbers of writes?

Each swap writes two slots. Insertion writes once per shift and once for a moved key. With [3, 1, 2] all three write four times. With [3, 2, 1] selection needs one swap, bubble needs three and insertion uses three shifts and two placements. Empty and single-value inputs generate no events. Each snapshot owns its array, so rewinding preserves both counts and repeated values.

## Definition of done

- [x] Demonstrate the example from a clean copy of the demo files.
- [x] Turn the boundary condition into a reproducible check.
- [x] Document the command, actual output and one limitation in the project README.
