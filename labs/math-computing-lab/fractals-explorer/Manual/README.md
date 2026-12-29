# D21 · Explorar el conjunto de Mandelbrot

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/fractals-explorer
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea un Canvas de resolución moderada y asigna a cada píxel un punto del plano complejo entre −2 y 1 en horizontal y −1,5 y 1,5 en vertical.

2. Empieza con x e y en cero. Calcula simultáneamente x nuevo = x² − y² + real e y nuevo = 2xy + imaginaria, usando los valores anteriores.

3. Detén el ciclo si x² + y² supera 4 o alcanzas 100 pasos. Distingue el límite de una fuga confirmada.

4. Colorea por iteraciones. Convierte un clic a coordenadas complejas y reduce a la mitad el campo visible centrado en ese punto.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `fractals-explorer/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Prueba el cálculo directamente para c = 0 y c = 2. El segundo escapa en el paso dos. Si lo hace en el primero revisa la desigualdad.

**Caso de referencia** · `Start z at 0 and compare c = 0 with c = 2`

**Resultado esperado** · `The first stays bounded and the second exceeds magnitude 2 on iteration two.`

**Prueba adicional** · `Bound the iteration count for every pixel.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
