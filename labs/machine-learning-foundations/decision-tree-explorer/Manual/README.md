# B15 · Interpretar las decisiones de un árbol

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/decision-tree-explorer
python3 -m venv .venv
source .venv/bin/activate
python -m pip install scikit-learn matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Construye una matriz de una columna con 1, 2, 5 y 6 y etiquetas low, low, high, high.

2. Entrena DecisionTreeClassifier con max_depth=1 y random_state=42. Visualízalo con plot_tree y los nombres de clases en el orden de classes_.

3. Obtén decision_path para una muestra y recorre sus nodos. Comprueba si el nodo es hoja antes de buscar la variable y el umbral.

4. Muestra la decisión menor o igual frente a mayor y la clase que devuelve predict. Distingue la visualización de la evaluación sobre datos nuevos.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `decision-tree-explorer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Verifica un umbral de 3,5 y resultados low para 2 y high para 5. Entrena después con una sola clase y comprueba que se muestre solo una hoja.

**Caso de referencia** · `Training values 1,2 labeled low and 5,6 labeled high`

**Resultado esperado** · `A split at 3.5 sends 2 to low and 5 to high.`

**Prueba adicional** · `A single-class dataset produces a leaf without a split.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
