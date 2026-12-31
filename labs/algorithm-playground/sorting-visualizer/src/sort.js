// A snapshot never refers to the generator's mutable working array.
function frame(values, active, message, writes = 0) {
  return {values: [...values], active, message, writes, comparisons: writes ? 0 : 1};
}

export function* bubble(input) {
  const a = [...input];
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      const pair = [i, i + 1];
      yield frame(a, pair, `¿${a[i]} es mayor que ${a[i + 1]}?`);
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swapped = true;
        yield frame(a, pair, "Intercambio los dos vecinos.", 2);
      }
    }
    if (!swapped) break;
  }
}

export function* selection(input) {
  const a = [...input];
  for (let start = 0; start < a.length - 1; start++) {
    let min = start;
    for (let j = start + 1; j < a.length; j++) {
      yield frame(a, [min, j], `¿${a[j]} es menor que el mínimo actual, ${a[min]}?`);
      if (a[j] < a[min]) min = j;
    }
    if (min !== start) {
      [a[min], a[start]] = [a[start], a[min]];
      yield frame(a, [start, min], `Coloco ${a[start]} en la posición ${start + 1}.`, 2);
    }
  }
}

export function* insertion(input) {
  const a = [...input];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i;
    while (j > 0) {
      yield frame(a, [j - 1, j], `¿${a[j - 1]} es mayor que la clave ${key}?`);
      if (a[j - 1] <= key) break;
      a[j] = a[j - 1];
      j--;
      yield frame(a, [j, j + 1], `Desplazo ${a[j]} a la derecha. Guardo ${key} aparte.`, 1);
    }
    if (j !== i) {
      a[j] = key;
      yield frame(a, [j], `Inserto ${key} en la posición ${j + 1}.`, 1);
    }
  }
}

// Materialize the short traces once so going back never mutates a counter.
export function trace(sort, input) {
  let comparisons = 0, writes = 0;
  const first = {values: [...input], active: [], message: "Lista inicial", comparisons, writes};
  const steps = [first];
  for (const event of sort(input)) {
    comparisons += event.comparisons;
    writes += event.writes;
    steps.push({...event, comparisons, writes});
  }
  return steps;
}

export function parseInput(text) {
  if (!text.trim()) return [];
  const parts = text.split(",").map(s => s.trim());
  if (parts.length > 12 || parts.some(s => !/^\d{1,2}$/.test(s))) {
    throw new Error("Usa hasta 12 enteros de 0 a 99 separados por comas.");
  }
  return parts.map(Number);
}
