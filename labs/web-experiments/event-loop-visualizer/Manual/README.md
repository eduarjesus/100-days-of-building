# B10 · Observar las colas del navegador

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/event-loop-visualizer
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Coloca un botón y una lista ordenada en la página. Crea una función que añada una letra y el tiempo relativo al pulsar.

2. En el manejador registra A de inmediato. Programa B con setTimeout de cero milisegundos.

3. Después del temporizador programa C mediante Promise.resolve().then y registra D de forma síncrona antes de salir del manejador.

4. Colorea las escrituras síncronas, la microtarea y la tarea del temporizador. Identifica cada corrida para ignorar callbacks de una prueba anterior.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `event-loop-visualizer/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Espera A, D, C, B. Pulsa dos veces rápidamente y verifica que la segunda lista solo contenga cuatro eventos.

**Caso de referencia** · `Log A, schedule timer B, queue promise C, log D`

**Resultado esperado** · `The trace reads A, D, C, B.`

**Prueba adicional** · `Reset the trace between runs and ignore stale callbacks.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
