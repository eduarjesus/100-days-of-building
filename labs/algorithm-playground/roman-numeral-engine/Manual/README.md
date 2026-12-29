# D04 · Convertir y validar números romanos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/roman-numeral-engine
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define pares de valor y símbolo en orden descendente desde M hasta I. Intercala CM, CD, XC, XL, IX e IV en sus posiciones.

2. Para codificar, valida el intervalo 1–3999 y aplica divmod al resto por cada valor. Repite el símbolo según el cociente.

3. Para leer, normaliza mayúsculas y consume los símbolos de la misma tabla de izquierda a derecha, sumando sus valores. Rechaza cualquier resto desconocido.

4. Vuelve a codificar la suma y compara la cadena original normalizada con la canónica.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `roman-numeral-engine/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Convierte 1994 en MCMXCIV y vuelve a 1994. Rechaza IC, IIII, la cadena vacía y el número cero.

**Caso de referencia** · `1994`

**Resultado esperado** · `MCMXCIV converts back to 1994.`

**Prueba adicional** · `Reject IC and zero with a clear reason.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
