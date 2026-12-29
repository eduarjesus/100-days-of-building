# B16 · Calcular agua y café por porción

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/coffee-extraction-lab
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea entradas para gramos de café por preparación, razón de agua por gramo y número entero de preparaciones.

2. Convierte los campos a números y comprueba que sean finitos y positivos. Explica que 1 a 16 representa 16 gramos de agua por gramo de café.

3. Multiplica dosis por preparaciones para el café total. Multiplica ese resultado por la razón para calcular el agua total.

4. Presenta una tarjeta por preparación y otra para el lote. Redondea solo al mostrar y etiqueta el resultado como agua añadida, sin asumir el volumen servido.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `coffee-extraction-lab/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con 18 gramos y razón 16 debes obtener 288 gramos de agua para una preparación y 576 para dos. Al escribir cero limpia el cálculo anterior.

**Caso de referencia** · `18 g of coffee at 1 to 16`

**Resultado esperado** · `Water mass is 288 g and doubling the dose requires 576 g.`

**Prueba adicional** · `Reject zero or negative ratios.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
