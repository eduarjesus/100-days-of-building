# B14 · Generar un mapa de alturas reproducible

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/creative-coding-lab/noise-generator-lab
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea un generador determinista con semilla entera. Para el ensayo actualiza el estado con (Math.imul(1664525, estado) + 1013904223) >>> 0 y divide entre 4294967296.

2. Llena una malla de 5×5 con ese generador. Para cada píxel de salida calcula sus coordenadas dentro de las cuatro celdas por eje.

3. Localiza las cuatro esquinas vecinas y suaviza las fracciones con t²(3 − 2t). Interpola primero en horizontal y después en vertical. Limita los índices en el borde final.

4. Normaliza las alturas usando mínimo y máximo. Si son iguales usa un solo color. Pinta agua, suelo y cumbres según umbrales editables.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `noise-generator-lab/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con semilla 7 compara dos arreglos completos de 32×32. Las 1024 alturas deben coincidir. Cambia la semilla y verifica que aparezcan diferencias.

**Caso de referencia** · `Seed 7 on a 32×32 grid`

**Resultado esperado** · `Two runs with the same seed and settings yield 1024 matching heights.`

**Prueba adicional** · `A constant map must render without a normalization error.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
