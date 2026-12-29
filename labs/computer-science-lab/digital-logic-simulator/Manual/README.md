# B19 · Construir un semisumador digital

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/digital-logic-simulator
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Prepara dos controles binarios A y B y dos indicadores para suma y acarreo. Normaliza los estados como booleanos.

2. Calcula la suma con desigualdad entre los dos booleanos y el acarreo con la conjunción lógica. Convierte ambos resultados a 0 o 1 al mostrarlos.

3. Dibuja en SVG dos ramificaciones de cada entrada hacia las compuertas XOR y AND. Cambia las líneas activas al actualizar los controles.

4. Genera una tabla de cuatro combinaciones con la misma función de evaluación. Resalta la combinación actual y verifica que A + B sea igual a suma más dos veces el acarreo usando números.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `digital-logic-simulator/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Comprueba 00 → 00, 01 → 10, 10 → 10 y 11 → 01 en orden suma y acarreo. La última fila representa el valor decimal dos.

**Caso de referencia** · `Set both input bits to 1`

**Resultado esperado** · `Sum is 0 and carry is 1.`

**Prueba adicional** · `Verify all four binary input pairs.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
