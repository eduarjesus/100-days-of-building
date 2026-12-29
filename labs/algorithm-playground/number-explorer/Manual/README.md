# D02 · Explicar las propiedades de un entero

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/number-explorer
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Lee un entero positivo y rechaza cero antes de buscar divisores.

2. Recorre desde 1 hasta math.isqrt(n). Si el residuo es cero, agrega el candidato y su cociente a un conjunto.

3. Ordena el conjunto y separa los divisores propios excluyendo n. Usa n % 2 para la paridad y exige dos divisores distintos para declarar un primo.

4. Imprime la suma desarrollada de los divisores propios y compárala con n para detectar números perfectos.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `number-explorer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Comprueba 28 con 1 + 2 + 4 + 7 + 14. Ensaya 1 y 49 para detectar confusiones con los primos y divisores duplicados.

**Caso de referencia** · `28`

**Resultado esperado** · `Even, composite and perfect because 1 + 2 + 4 + 7 + 14 = 28.`

**Prueba adicional** · `Treat 1 as neither prime nor composite.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
