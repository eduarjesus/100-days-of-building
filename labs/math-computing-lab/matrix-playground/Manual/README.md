# D17 · Explicar el producto de matrices

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/matrix-playground
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Convierte ambos conjuntos de filas en arreglos bidimensionales y valida que las columnas de A coincidan con las filas de B.

2. Reserva una salida con tantas filas como A y tantas columnas como B.

3. Para cada posición i,j multiplica A[i,k] por B[k,j] para todo k. Registra cada término antes de sumar.

4. Presenta cada suma desarrollada y verifica la matriz completa con np.allclose contra A @ B.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `matrix-playground/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Multiplica [[2,3]] por [[4],[5]] y comprueba [[23]]. Invierte los factores y observa que ahora obtienes 2×2.

**Caso de referencia** · `Row [2, 3] times column [4, 5]`

**Resultado esperado** · `Show 2×4 + 3×5 = 23 in a 1×1 result.`

**Prueba adicional** · `Report incompatible inner dimensions before calculation.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
