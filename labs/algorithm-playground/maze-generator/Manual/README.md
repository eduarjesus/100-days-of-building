# D07 · Generar un laberinto reproducible

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/maze-generator
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pygame
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Asigna cuatro paredes a cada celda y prepara random.Random(42). Mantén un orden fijo para enumerar vecinos.

2. Apila la primera celda. Elige un vecino sin visitar, abre la pared compartida en ambos lados y apílalo. Si no queda ninguno, retrocede.

3. Recorre desde la entrada solo los pasos abiertos, guarda predecesores y reconstruye la ruta hasta la salida.

4. Dibuja paredes y ruta con Pygame. Procesa QUIT en cada vuelta y limita los fotogramas con Clock.tick.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `maze-generator/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Compara dos tableros 5×5 con la misma semilla. Comprueba 25 celdas alcanzables, 24 pasos abiertos sin contar dos veces y cero movimientos para 1×1.

**Caso de referencia** · `5×5 maze, seed 42`

**Resultado esperado** · `Two runs with the same settings produce identical walls and a connected route.`

**Prueba adicional** · `A 1×1 maze needs zero moves.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
