# D50 · Contar palabras normalizadas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/text-frequency-lab
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Recibe un texto y aplica casefold para tratar mayúsculas y minúsculas de manera uniforme.

2. Extrae secuencias de letras con una expresión regular Unicode. Decide si conservar palabras compuestas y documenta esa decisión.

3. Construye Counter con los tokens y calcula total y número de claves distintas.

4. Ordena por frecuencia descendente y alfabéticamente en los empates. Solo calcula frecuencias relativas cuando haya tokens.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `text-frequency-lab/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Con Coffee, coffee and tea. espera cuatro tokens, tres palabras distintas y dos apariciones de coffee. Una línea de signos debe producir una lista vacía.

**Caso de referencia** · `Coffee, coffee and tea.`

**Resultado esperado** · `Coffee appears twice among four tokens and three distinct words.`

**Prueba adicional** · `Punctuation alone yields no tokens.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
