# D01 · Sorting visualizer

Compare bubble, selection and insertion sort on one input. Step through each operation, rewind, or play all three at once. Each panel counts comparisons between values and writes to array positions.

[Live demo](https://eduarjesus.github.io/100-days-of-building/demos/d01/) · [Manual paso a paso en español](Manual/README.md) · [Design notes](docs/Brief.md) · [Test record](tests/Acceptance.md) · [Fixture](examples/case.json)

## Run locally

From this folder, start a static server with Python 3. The browser loads native JavaScript modules, so use HTTP.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Open [the visualizer](http://127.0.0.1:8000/). Click **Paso** twice to see the first bubble swap. **Atrás** goes back one event, **Reiniciar** returns to the applied input and **Reproducir** plays the trace. Stop the server with Ctrl+C.

## Try a prediction

The [reference case](examples/case.json) ends at `[1, 2, 3]` in all three panels. Each uses three comparisons and four writes. Enter `3, 2, 1`, choose **Aplicar** and predict which algorithm will write the least.

| Input | Bubble writes | Selection writes | Insertion writes |
| --- | ---: | ---: | ---: |
| 3, 1, 2 | 4 | 4 | 4 |
| 3, 2, 1 | 6 | 2 | 5 |

One swap writes two slots. Insertion can move several values before placing the saved key. The counters exclude local variables, snapshots and drawing.

## Tests and scope

Run `node --test tests/sort.test.mjs` with Node.js 20 or newer. The eight tests include all 364 lists of length zero through five over 0, 1 and 2 for each algorithm. No package install is needed.

The interactive view accepts up to 12 comma-separated integers from 0 to 99. It stores snapshots for rewinding. Playback time measures the chosen animation speed and cannot be used to benchmark the algorithms.

[Collection](../README.md) · [Curriculum](../../../README.md) · [Licensing](../../../docs/Decisions.md)
