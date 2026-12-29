# D15 · Dibujar una demostración de Pitágoras

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/pythagoras-playground
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Construye un formulario con dos catetos y una unidad común. Rechaza campos vacíos, infinitos y longitudes no positivas.

2. Calcula c con Math.hypot(a,b). Mantén la precisión completa y redondea solo las etiquetas.

3. Traza en SVG los vértices (0,0), (a,0) y (0,b). Para cada lado de vector (dx,dy), suma a ambos extremos una perpendicular (−dy,dx) o su opuesta que apunte fuera del triángulo.

4. Ajusta el viewBox a todos los vértices. Rotula los tres cuadrados con sus áreas y compara la suma de los menores con la mayor.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `pythagoras-playground/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con 3 y 10 km verifica 9 + 100 = 109 km² y una hipotenusa de 10,44 km. Invierte los catetos y comprueba que la longitud se conserve.

**Caso de referencia** · `Legs 3 km and 10 km`

**Resultado esperado** · `Hypotenuse √109 km, approximately 10.44 km, with square area 109 km².`

**Prueba adicional** · `Reject zero and negative lengths.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
