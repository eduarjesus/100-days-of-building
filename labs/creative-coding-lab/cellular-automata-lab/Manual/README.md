# D58 · Simular generaciones de un autómata celular

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/creative-coding-lab/cellular-automata-lab
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea una matriz de 5×5 con tres celdas vivas horizontales centradas. Permite alternar una celda al hacer clic.

2. Cuenta los ocho vecinos sin incluir el centro. Trata las coordenadas exteriores como muertas.

3. Interpreta B3 como nacimiento con tres vecinos y S23 como supervivencia con dos o tres. Deja editar ambos conjuntos de números entre 0 y 8.

4. Escribe cada generación en una matriz nueva y reemplaza la anterior solo al terminar el barrido. Dibuja una cuadrícula por paso.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `cellular-automata-lab/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

La línea horizontal debe volverse vertical y regresar a horizontal en dos pasos. Si el patrón se desplaza revisa si modificaste la matriz original al recorrerla.

**Caso de referencia** · `Centered horizontal three-cell line on a 5×5 grid with B3/S23`

**Resultado esperado** · `It turns vertical after one step and returns after two.`

**Prueba adicional** · `Treat outside cells as dead and document the boundary.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
