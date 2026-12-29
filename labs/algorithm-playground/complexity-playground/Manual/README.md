# D06 · Comparar búsquedas con medidas repetibles

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/complexity-playground
python3 -m venv .venv
source .venv/bin/activate
python -m pip install matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Construye listas ordenadas de tamaños crecientes y elige una clave mayor que su máximo para forzar búsquedas fallidas.

2. Escribe una búsqueda lineal y otra binaria con extremos inclusivos. En ambas incrementa un contador por elemento inspeccionado.

3. En la binaria mueve el límite hasta medio + 1 o medio − 1 para garantizar progreso.

4. Ejecuta cada función varias veces con timeit.repeat fuera de la creación de datos. Grafica por separado medianas de tiempo e inspecciones frente al tamaño.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `complexity-playground/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Busca 9 entre 1 y 8. Debes contar ocho inspecciones lineales y hasta cuatro binarias. Al duplicar el tamaño compara el aumento de ambas curvas.

**Caso de referencia** · `Search for 9 in [1, 2, 3, 4, 5, 6, 7, 8]`

**Resultado esperado** · `Linear search examines eight elements and binary search at most four.`

**Prueba adicional** · `Separate array creation from search time.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
