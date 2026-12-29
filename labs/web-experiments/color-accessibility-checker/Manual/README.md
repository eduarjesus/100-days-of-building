# D22 · Medir el contraste de dos colores

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/color-accessibility-checker
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Recibe dos cadenas de seis dígitos hexadecimales con #. Valídalas antes de convertir cada par a un valor entre 0 y 1.

2. Linealiza cada canal s con s/12.92 cuando s ≤ 0.04045 y con ((s+0.055)/1.055)^2.4 en otro caso. En JavaScript usa ** para la potencia.

3. Calcula la luminancia como 0.2126R + 0.7152G + 0.0722B usando los canales lineales.

4. Divide la luminancia mayor más 0,05 entre la menor más 0,05. Compara sobre el mismo fondo texto negro y blanco y sugiere el que mejore la relación.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `color-accessibility-checker/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Verifica 21 a 1 para negro y blanco, 1 a 1 para iguales y un mensaje ante #ZZZ. Intercambiar colores debe preservar el valor.

**Caso de referencia** · `Black on white`

**Resultado esperado** · `The ratio is 21 to 1 and identical colors yield 1 to 1.`

**Prueba adicional** · `Reject malformed hex input.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
