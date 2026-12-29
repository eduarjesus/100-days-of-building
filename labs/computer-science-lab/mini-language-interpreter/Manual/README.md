# D60 · Crear un intérprete de aritmética

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/mini-language-interpreter
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Lee caracteres y produce tokens de entero, operador, paréntesis y fin, conservando la posición de cada uno. Rechaza símbolos desconocidos.

2. Implementa factor para números y expresiones entre paréntesis. Exige el cierre y asocia cualquier error con su posición.

3. Construye término para multiplicaciones y divisiones y expresión para sumas y restas. En cada nivel acumula el árbol de izquierda a derecha usando un bucle.

4. Comprueba que se consumió toda la entrada. Imprime el árbol y evalúalo recursivamente con operaciones explícitas, comprobando división por cero.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `mini-language-interpreter/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Verifica 2 + 3 * 4 = 14 y (2 + 3) * 4 = 20. Para 8 − 3 − 2 espera 3. Introduce un paréntesis sin cerrar para ver su posición.

**Caso de referencia** · `2 + 3 * 4`

**Resultado esperado** · `The tree has addition at its root and evaluates to 14.`

**Prueba adicional** · `Report the position of an unmatched parenthesis.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
