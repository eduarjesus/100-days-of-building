# B07 · Mostrar el recorrido de un mensaje por capas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/network-packet-journey
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Dibuja dos columnas en SVG para emisor y receptor con aplicación, transporte, red y enlace. Inicia el mensaje con hello.

2. Representa cada capa como un objeto que añade una cabecera ficticia y envuelve el contenido anterior. Guarda una instantánea por transición.

3. Usa un botón para avanzar por los estados y resalta la capa actual. Al cruzar al receptor retira una envoltura por paso en orden inverso.

4. Añade una opción para simular pérdida de la trama. En ese caso detén el recorrido antes de mostrar recepción y permite reiniciar.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `network-packet-journey/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Verifica que el receptor recupera hello sin cabeceras y que la variante perdida nunca se marca entregada. Identifica el modelo como simulación sin tráfico real.

**Caso de referencia** · `Send the text hello between two simulated hosts`

**Resultado esperado** · `The receiver removes each simulated header in reverse order and recovers hello.`

**Prueba adicional** · `Stop the animation when a simulated frame is dropped.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
