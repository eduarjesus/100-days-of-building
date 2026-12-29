# D27 · Construir un laboratorio de Flexbox y Grid

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/css-layout-lab
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Genera seis tarjetas numeradas y un panel con modo, separación, columnas y ajuste de línea.

2. Representa la configuración en un objeto. Para Grid produce grid-template-columns con repeat y para Flexbox usa flex-wrap y dirección.

3. Al cambiar el modo sustituye el conjunto completo de reglas para descartar estilos residuales.

4. Usa el mismo objeto para aplicar estilos y generar el bloque CSS copiable. Limita columnas y separación a números válidos.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `css-layout-lab/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Configura tres columnas y observa dos filas. Copia el CSS a otro contenedor y verifica que al volver a Flexbox ya no quede grid-template-columns.

**Caso de referencia** · `Six cards in a grid of three equal columns`

**Resultado esperado** · `Two rows appear and exported CSS reproduces the layout.`

**Prueba adicional** · `Switching modes clears incompatible declarations.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
