# Study guide

[Full index](../README.md) · [Setup](Setup.md) · [Architecture](Architecture.md) · [Decisions](Decisions.md) · [FAQ](FAQ.md) · [Changelog](Changelog.md)

[Manuales paso a paso en español](Manuales.md)

## Choose a path

- **First Python programs** — [Number properties](../labs/algorithm-playground/number-explorer/README.md) → [Text transformations](../labs/python-automation-lab/clipboard-transformer/README.md) → [CSV quality](../labs/python-automation-lab/csv-data-cleaner/README.md). Start with one value, then a string, then a table.
- **Visual algorithms** — [Sorting](../labs/algorithm-playground/sorting-visualizer/README.md) → [Grid search](../labs/algorithm-playground/pathfinding-lab/README.md) → [Graph traversal](../labs/algorithm-playground/graph-theory-lab/README.md). Record each state before drawing it.
- **Applied mathematics** — [Geometry](../labs/math-computing-lab/pythagoras-playground/README.md) → [Sampling](../labs/math-computing-lab/monte-carlo-pi/README.md) → [Regression](../labs/machine-learning-foundations/linear-regression-from-scratch/README.md). Compare a hand calculation against computed output.
- **Home server** — [Host metrics](../labs/systems-and-devops/system-snapshot/README.md) → [Containers](../labs/systems-and-devops/docker-pulse/README.md) → [Status LED](../standalone/raspberry-status-led/README.md) → [Dashboard](../standalone/homelab-pulse/README.md). Use simulated inputs first.
- **Business data** — [Workbook checks](../standalone/excel-quality-auditor/README.md) → [Sales](../labs/data-and-business/sales-dashboard/README.md) → [Forecasts](../labs/data-and-business/inventory-forecast/README.md). Track how missing data affects decisions.

## Two-hour session

Spend 10 minutes defining the goal, 15 tracing the example, 50 coding, 20 testing, 15 documenting and 10 reviewing the diff. If time runs out, record the smallest remaining step.

## Evidence of learning

Explain one decision, show a failing case that now passes and document a limitation. Use a focused commit such as `test: cover duplicate values in insertion sort` only when that change exists.
