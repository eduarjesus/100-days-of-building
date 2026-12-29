# B04 · Simular fragmentación de memoria

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/memory-allocation-lab
cc --version
mkdir -p build
```

Crea `src/main.c` y organiza las operaciones en funciones pequeñas que puedas comprobar desde main.

## Construye el MVP

1. Representa bloques ficticios con inicio, longitud y dueño. Usa un arreglo acotado de estructuras con un bloque libre de diez unidades.

2. Busca desde el principio el primer hueco suficiente. Divídelo en tramo ocupado y resto libre solo si hay espacio para otra estructura.

3. Al liberar por identificador rechaza bloques inexistentes o ya libres. Fusiona vecinos libres que se toquen.

4. Imprime la secuencia de bloques después de cada operación. Calcula espacio libre total y mayor hueco por separado. Como extensión, visualiza el registro con Python.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `memory-allocation-lab/` y con el mismo entorno:

```bash
cc -std=c11 -Wall -Wextra -pedantic src/main.c -o build/demo
./build/demo
```

## Comprueba el resultado

Asigna 4, 2 y 4 unidades. Libera el primer y último bloque. Quedan ocho unidades libres pero ninguna reserva continua de cinco es posible.

**Caso de referencia** · `Allocate 4, 2 and 4 units in 10, then free the outer blocks`

**Resultado esperado** · `A contiguous request for 5 fails despite 8 free units.`

**Prueba adicional** · `Reject freeing an already free block.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
