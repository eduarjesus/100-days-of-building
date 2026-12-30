![100 Days of Building — programming labs in English and Spanish](assets/banner.svg)

# 100 Days of Building

How many comparisons does it take to sort `[3, 1, 2]`? Start with a pencil, trace three algorithms, then build a visualizer that checks your answer.

[**Try the visualizer**](https://eduarjesus.github.io/100-days-of-building/demos/d01/) · [**Start day 1**](labs/algorithm-playground/sorting-visualizer/README.md) · [**Manuales en español**](docs/Manuales.md) · [Learning paths](docs/Home.md) · [MIT license](LICENSE)

## Progress

<!-- progress:start -->
**Daily** 1/60 · **Optional** 0/20 · **Integration** 0/2 completed with source, tests and checked acceptance criteria.
<!-- progress:end -->

Each project pairs an English brief with a Spanish walkthrough, a worked example and an acceptance checklist. The first 60 days are mapped out. Days 61–100 are open for later selection.

## How to use this collection

1. Pick a brief and predict the output in its `examples/case.json`.
2. Follow the steps in `Manual/README.md`. Aim for one observable behavior in two hours.
3. Reproduce the boundary case, then [record your progress](CONTRIBUTING.md).

[Setup](docs/Setup.md) · [Architecture](docs/Architecture.md) · [Decisions and license](docs/Decisions.md) · [FAQ](docs/FAQ.md) · [Changelog](docs/Changelog.md)

## Collections

- [algorithm-playground](labs/algorithm-playground/README.md) · 8 projects
- [python-automation-lab](labs/python-automation-lab/README.md) · 8 projects
- [math-computing-lab](labs/math-computing-lab/README.md) · 10 projects
- [web-experiments](labs/web-experiments/README.md) · 8 projects
- [backend-engineering-lab](labs/backend-engineering-lab/README.md) · 6 projects
- [systems-and-devops](labs/systems-and-devops/README.md) · 6 projects
- [machine-learning-foundations](labs/machine-learning-foundations/README.md) · 7 projects
- [computer-science-lab](labs/computer-science-lab/README.md) · 10 projects
- [creative-coding-lab](labs/creative-coding-lab/README.md) · 5 projects
- [data-and-business](labs/data-and-business/README.md) · 6 projects
- [standalone](standalone/README.md) · 8 projects

## Algorithms and computational thinking

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D01 | [sorting-visualizer](labs/algorithm-playground/sorting-visualizer/README.md) | Sorting invariants | JavaScript, Canvas |
| D02 | [number-explorer](labs/algorithm-playground/number-explorer/README.md) | Divisibility | Python |
| D03 | [pathfinding-lab](labs/algorithm-playground/pathfinding-lab/README.md) | Breadth-first search | JavaScript, Canvas |
| D04 | [roman-numeral-engine](labs/algorithm-playground/roman-numeral-engine/README.md) | Parsing and validation | Python |
| D05 | [recursion-visualizer](labs/algorithm-playground/recursion-visualizer/README.md) | Call stacks | JavaScript, DOM |
| D06 | [complexity-playground](labs/algorithm-playground/complexity-playground/README.md) | Asymptotic analysis | Python, Matplotlib |
| D07 | [maze-generator](labs/algorithm-playground/maze-generator/README.md) | Depth-first traversal | Python, Pygame |

## Everyday automation

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D08 | [smart-file-organizer](labs/python-automation-lab/smart-file-organizer/README.md) | Reversible operations | Python, pathlib |
| D09 | [duplicate-file-finder](labs/python-automation-lab/duplicate-file-finder/README.md) | Streaming file comparison | Python, hashlib |
| D10 | [batch-file-renamer](labs/python-automation-lab/batch-file-renamer/README.md) | Collision detection | Python, pathlib |
| D11 | [pdf-toolkit](labs/python-automation-lab/pdf-toolkit/README.md) | Page indexing | Python, pypdf |
| D12 | [clipboard-transformer](labs/python-automation-lab/clipboard-transformer/README.md) | Function composition | Python |
| D13 | [csv-data-cleaner](labs/python-automation-lab/csv-data-cleaner/README.md) | Data quality | Python, pandas |
| D14 | [folder-time-machine](labs/python-automation-lab/folder-time-machine/README.md) | Snapshot comparison | Python, SQLite |

## Mathematics and simulation

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D15 | [pythagoras-playground](labs/math-computing-lab/pythagoras-playground/README.md) | Geometric reasoning | JavaScript, SVG |
| D16 | [monte-carlo-pi](labs/math-computing-lab/monte-carlo-pi/README.md) | Monte Carlo estimation | Python, NumPy, Matplotlib |
| D17 | [matrix-playground](labs/math-computing-lab/matrix-playground/README.md) | Matrix multiplication | Python, NumPy |
| D18 | [probability-simulator](labs/math-computing-lab/probability-simulator/README.md) | Empirical probability | Python, Matplotlib |
| D19 | [fourier-playground](labs/math-computing-lab/fourier-playground/README.md) | Frequency analysis | Python, NumPy, SciPy |
| D20 | [root-finder-lab](labs/math-computing-lab/root-finder-lab/README.md) | Numerical convergence | Python |
| D21 | [fractals-explorer](labs/math-computing-lab/fractals-explorer/README.md) | Complex iteration | JavaScript, Canvas |

## Browser applications

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D22 | [color-accessibility-checker](labs/web-experiments/color-accessibility-checker/README.md) | Relative luminance | HTML, CSS, JavaScript |
| D23 | [markdown-live-editor](labs/web-experiments/markdown-live-editor/README.md) | Safe rendering | JavaScript, Marked, DOMPurify |
| D24 | [json-tree-explorer](labs/web-experiments/json-tree-explorer/README.md) | Recursive traversal | JavaScript, DOM |
| D25 | [regex-playground](labs/web-experiments/regex-playground/README.md) | Pattern matching | JavaScript, Web Workers |
| D26 | [timezone-overlap](labs/web-experiments/timezone-overlap/README.md) | Time zone conversion | JavaScript, Intl |
| D27 | [css-layout-lab](labs/web-experiments/css-layout-lab/README.md) | Layout systems | HTML, CSS, JavaScript |
| D28 | [offline-notebook](labs/web-experiments/offline-notebook/README.md) | Offline persistence | JavaScript, IndexedDB, Service Worker |

## Backend and databases

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D29 | [rest-api-from-scratch](labs/backend-engineering-lab/rest-api-from-scratch/README.md) | HTTP resource lifecycle | Python, FastAPI |
| D30 | [tiny-url-service](labs/backend-engineering-lab/tiny-url-service/README.md) | Persistent mappings | FastAPI, SQLite |
| D31 | [sql-mystery-game](standalone/sql-mystery-game/README.md) | Relational joins | SQLite, Python |
| D32 | [api-response-explorer](labs/backend-engineering-lab/api-response-explorer/README.md) | Response inspection | Python, HTTPX |
| D33 | [rate-limiter-lab](labs/backend-engineering-lab/rate-limiter-lab/README.md) | Traffic control | Python, FastAPI |
| D34 | [cache-playground](labs/backend-engineering-lab/cache-playground/README.md) | Cache eviction | Python |
| D35 | [webhook-inspector](labs/backend-engineering-lab/webhook-inspector/README.md) | Event replay | FastAPI, SQLite |

## Systems and DevOps

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D36 | [system-snapshot](labs/systems-and-devops/system-snapshot/README.md) | System metrics | Python, psutil |
| D37 | [docker-pulse](labs/systems-and-devops/docker-pulse/README.md) | Container lifecycle | Python, Docker SDK, Rich |
| D38 | [disk-usage-map](labs/systems-and-devops/disk-usage-map/README.md) | Directory traversal | Python, Rich |
| D39 | [log-analyzer](labs/systems-and-devops/log-analyzer/README.md) | Log aggregation | Python, re |
| D40 | [backup-verifier](labs/systems-and-devops/backup-verifier/README.md) | Integrity checking | Python, hashlib |
| D41 | [service-health-monitor](labs/systems-and-devops/service-health-monitor/README.md) | Availability sampling | Python, HTTPX, SQLite |
| D42 | [raspberry-status-led](standalone/raspberry-status-led/README.md) | State machines | Python, GPIO Zero |

## Data, business and finance

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D43 | [expense-insights](labs/data-and-business/expense-insights/README.md) | Grouped aggregation | Python, pandas |
| D44 | [loan-amortization-lab](labs/data-and-business/loan-amortization-lab/README.md) | Amortization schedules | Python, Streamlit |
| D45 | [compound-interest-lab](labs/data-and-business/compound-interest-lab/README.md) | Geometric growth | JavaScript, Chart.js |
| D46 | [excel-quality-auditor](standalone/excel-quality-auditor/README.md) | Spreadsheet validation | Python, openpyxl |
| D47 | [inventory-forecast](labs/data-and-business/inventory-forecast/README.md) | Time series baselines | Python, pandas |
| D48 | [sales-dashboard](labs/data-and-business/sales-dashboard/README.md) | Interactive aggregation | Streamlit, Plotly, pandas |
| D49 | [rental-analytics](labs/data-and-business/rental-analytics/README.md) | Scenario modeling | Python, pandas |

## Machine learning

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D50 | [text-frequency-lab](labs/machine-learning-foundations/text-frequency-lab/README.md) | Tokenization | Python, collections |
| D51 | [linear-regression-from-scratch](labs/machine-learning-foundations/linear-regression-from-scratch/README.md) | Least squares | Python, NumPy |
| D52 | [knn-visualizer](labs/machine-learning-foundations/knn-visualizer/README.md) | Nearest neighbors | Python, Matplotlib |
| D53 | [sentiment-playground](labs/machine-learning-foundations/sentiment-playground/README.md) | Model evaluation | Python, scikit-learn |
| D54 | [neural-network-mini](labs/machine-learning-foundations/neural-network-mini/README.md) | Backpropagation | Python, NumPy |
| D55 | [document-similarity](labs/machine-learning-foundations/document-similarity/README.md) | TF-IDF and cosine similarity | Python, scikit-learn |
| D56 | [semantic-search-mini](standalone/semantic-search-mini/README.md) | Vector retrieval | Python, Sentence Transformers |

## Creative coding and interpreters

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| D57 | [gravity-sandbox](labs/creative-coding-lab/gravity-sandbox/README.md) | Time integration | JavaScript, Canvas |
| D58 | [cellular-automata-lab](labs/creative-coding-lab/cellular-automata-lab/README.md) | Synchronous state updates | JavaScript, Canvas |
| D59 | [ascii-world](labs/creative-coding-lab/ascii-world/README.md) | Image quantization | Python, Pillow |
| D60 | [mini-language-interpreter](labs/computer-science-lab/mini-language-interpreter/README.md) | Expression parsing | Python |

## Backlog · optional extensions

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| B01 | [git-time-machine](standalone/git-time-machine/README.md) | Commit history | Python, GitPython |
| B02 | [mini-http-server](labs/computer-science-lab/mini-http-server/README.md) | HTTP framing | Python, sockets |
| B03 | [cpu-scheduling-simulator](labs/computer-science-lab/cpu-scheduling-simulator/README.md) | Scheduling policies | JavaScript |
| B04 | [memory-allocation-lab](labs/computer-science-lab/memory-allocation-lab/README.md) | Fragmentation | C, Python |
| B05 | [mini-spreadsheet](standalone/mini-spreadsheet/README.md) | Dependency graphs | TypeScript, DOM |
| B06 | [database-from-scratch](labs/computer-science-lab/database-from-scratch/README.md) | Append-only persistence | Python |
| B07 | [network-packet-journey](labs/computer-science-lab/network-packet-journey/README.md) | Encapsulation | JavaScript, SVG |
| B08 | [image-compression-lab](labs/math-computing-lab/image-compression-lab/README.md) | Low-rank approximation | Python, NumPy |
| B09 | [git-conflict-playground](labs/computer-science-lab/git-conflict-playground/README.md) | Three-way merges | Git, Bash |
| B10 | [event-loop-visualizer](labs/web-experiments/event-loop-visualizer/README.md) | Task queues | JavaScript, DOM |
| B11 | [tiny-shell](labs/computer-science-lab/tiny-shell/README.md) | Process creation | C, POSIX |
| B12 | [graph-theory-lab](labs/algorithm-playground/graph-theory-lab/README.md) | Graph exploration | TypeScript, SVG |
| B13 | [physics-pendulum](labs/creative-coding-lab/physics-pendulum/README.md) | Physical simulation | JavaScript, Canvas |
| B14 | [noise-generator-lab](labs/creative-coding-lab/noise-generator-lab/README.md) | Procedural generation | JavaScript, Canvas |
| B15 | [decision-tree-explorer](labs/machine-learning-foundations/decision-tree-explorer/README.md) | Interpretable classification | Python, scikit-learn |
| B16 | [coffee-extraction-lab](labs/math-computing-lab/coffee-extraction-lab/README.md) | Ratios and units | JavaScript |
| B17 | [recipe-scaling-engine](labs/python-automation-lab/recipe-scaling-engine/README.md) | Rational arithmetic | Python, fractions |
| B18 | [project-cost-estimator](labs/math-computing-lab/project-cost-estimator/README.md) | Uncertainty modeling | Python, NumPy |
| B19 | [digital-logic-simulator](labs/computer-science-lab/digital-logic-simulator/README.md) | Boolean logic | JavaScript, SVG |
| B20 | [tiny-version-control](labs/computer-science-lab/tiny-version-control/README.md) | Versioned snapshots | Python |

## Integration projects

| ID | Project | Topic | Stack |
| --- | --- | --- | --- |
| I01 | [homelab-pulse](standalone/homelab-pulse/README.md) | Adapter boundaries | Python, psutil, Docker SDK, Rich |
| I02 | [financial-scenario-lab](standalone/financial-scenario-lab/README.md) | Comparable cash flows | Python, pandas, Streamlit, Plotly |
