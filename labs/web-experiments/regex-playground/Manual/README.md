# D25 · Probar expresiones regulares con límite de tiempo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/regex-playground
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Prepara campos de patrón, texto y una zona de resultados. Crea src/worker.js y lanza un Worker dedicado por ejecución.

2. Envía al worker las cadenas mediante postMessage. Construye RegExp con bandera global dentro de try/catch y devuelve los errores de sintaxis.

3. Usa matchAll para enumerar sin atascarte en coincidencias vacías. Devuelve índice, longitud y grupos, con un máximo de resultados.

4. Desde la página cancela el worker con terminate al vencer el temporizador. Limpia el temporizador al terminar y resalta texto mediante nodos de texto y mark.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `regex-playground/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Prueba ([a-z]+)([0-9]+) con box42. Deben aparecer box y 42. Simula una demora en el worker y confirma que la siguiente consulta funciona.

**Caso de referencia** · `Pattern ([a-z]+)([0-9]+) on box42`

**Resultado esperado** · `One match contains groups box and 42.`

**Prueba adicional** · `Cancel a timed-out worker and allow the next run.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
