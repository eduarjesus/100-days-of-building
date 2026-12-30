# Acceptance checks · sorting-visualizer

[Fixture](../examples/case.json) · [Design notes](../docs/Brief.md)

- [x] All three panels sort [3, 1, 2] to [1, 2, 3] with independent counters.
- [x] Repeated values survive. Empty input stops with zero comparisons and writes.
- [x] Reproduced from a separate copy of the static files without local dependencies.

## Evidence · 2026-12-29

Run `node --test tests/sort.test.mjs` from the project folder. All eight tests passed. To repeat the browser checks, follow [the launch instructions](../README.md).

| Interaction | Observed result |
| --- | --- |
| Click Paso twice and then Atrás | Bubble changes to [1, 3, 2] with two writes, then returns to [3, 1, 2] with zero writes. |
| Play the remainder at 4× | All three show [1, 2, 3], three comparisons and four writes. |
| Apply 2, 2, 1 and play | All three finish at [1, 2, 2]. |
| Clear the input and apply | Each shows an empty array with both counters at zero. |
| Apply 1,,3 | An error appears. The last valid input is preserved. |
| Apply 3, 2, 1 to the standalone export | Each sorts the list. Writes total 6, 2 and 5 in display order. |
| Reset and advance at a narrow viewport | Controls fit above the stacked panels. The first pair is highlighted. |
