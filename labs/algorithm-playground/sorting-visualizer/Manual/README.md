# D01 · Animar tres algoritmos de ordenamiento

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/sorting-visualizer
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea tres lienzos, un botón «Paso» y un contador por algoritmo. Representa cada número como una barra de altura proporcional.

2. En `src/sort.js` exporta un generador por algoritmo con `export function* nombre(datos)` e impórtalo en `src/main.js`. Entrega eventos de comparación y escritura con índices y una copia del arreglo. Comparte el original únicamente para crear tres copias independientes.

3. Para burbuja, recorre pares vecinos e intercambia los invertidos. Acorta el extremo derecho tras cada pasada. Con 3, 1, 2 debes ver primero 1, 3, 2.

4. Para selección, busca el mínimo del tramo pendiente y cámbialo al inicio de ese tramo. Para inserción, guarda la clave, desplaza a la derecha los mayores e inserta la clave en el hueco.

5. Conecta «Paso» a next() en cada generador. Cuenta solo comparaciones entre valores. Resalta los índices activos y usa requestAnimationFrame para el modo continuo. Detén cada panel al recibir done.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `sorting-visualizer/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Ensaya con 3, 1, 2 y verifica que los tres terminen en 1, 2, 3. Reinicia con 2, 2, 1 y luego sin datos. Si el segundo panel arranca ordenado, revisa las copias.

**Caso de referencia** · `[3, 1, 2]`

**Resultado esperado** · `All three produce [1, 2, 3] and report comparisons separately.`

**Prueba adicional** · `Preserve repeated values and stop on empty input.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
