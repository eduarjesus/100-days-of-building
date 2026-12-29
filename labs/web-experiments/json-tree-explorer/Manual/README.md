# D24 · Recorrer un árbol JSON

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/json-tree-explorer
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea un área de texto, una zona de error y una raíz del árbol. Ejecuta JSON.parse dentro de try/catch.

2. Construye una función recursiva con valor y ruta. Trata null y los primitivos como hojas antes de examinar objetos.

3. Para arreglos añade índices entre corchetes. Para objetos usa un punto en claves simples y corchetes con JSON.stringify en claves especiales.

4. Genera nodos details y summary con textContent. Al pulsar una hoja muestra la ruta desde $ y ofrece copiarla con alternativa de selección manual.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `json-tree-explorer/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con el caso de ejemplo selecciona 7 y espera $.items[0].id. Una clave a.b debe quedar entre corchetes como una única propiedad.

**Caso de referencia** · `{"items":[{"id":7}]}`

**Resultado esperado** · `Selecting 7 yields $.items[0].id.`

**Prueba adicional** · `Show null as a leaf and report invalid JSON separately.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
