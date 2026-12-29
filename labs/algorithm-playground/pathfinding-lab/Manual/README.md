# D03 · Encontrar la ruta más corta con BFS

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/pathfinding-lab
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Dibuja una cuadrícula de 3 por 3. Marca las esquinas opuestas como origen y meta y bloquea el centro.

2. Codifica cada celda como fila × ancho + columna. Genera solo vecinos horizontales y verticales dentro del tablero y libres.

3. Inicia una cola con el origen y un mapa de predecesores. Marca al encolar, avanza un índice de lectura y registra quién descubrió cada vecino.

4. Muestra un avance de la cola por fotograma. Al encontrar la meta sigue los predecesores hacia atrás e invierte la secuencia.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `pathfinding-lab/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Cuenta aristas, no celdas. Deben ser cuatro movimientos. Bloquea las dos salidas del origen y muestra «Sin ruta» cuando se agote la cola.

**Caso de referencia** · `3×3 grid, opposite corners, center blocked`

**Resultado esperado** · `A route of four moves avoids the center.`

**Prueba adicional** · `Report unreachable if both exits from the start are blocked.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
