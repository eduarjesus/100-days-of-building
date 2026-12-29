# D05 · Visualizar la pila de factorial

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/recursion-visualizer
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Pide un entero de 0 a 10 y dibuja una columna para los marcos de llamada.

2. Registra un evento de entrada antes de cada llamada a factorial(n − 1). Para cero devuelve 1.

3. Al regresar multiplica por n y registra un evento de salida con el valor devuelto. Guarda eventos, no referencias a la pila mutable.

4. Reproduce la traza con un botón. Añade un marco al entrar y retíralo después de mostrar el resultado.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `recursion-visualizer/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Para 3 verifica las entradas 3, 2, 1, 0 y los retornos 1, 1, 2, 6. Un negativo no debe abrir marcos.

**Caso de referencia** · `factorial(3)`

**Resultado esperado** · `Frames descend to 0 and unwind to 6.`

**Prueba adicional** · `Reject negative input before creating frames.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
