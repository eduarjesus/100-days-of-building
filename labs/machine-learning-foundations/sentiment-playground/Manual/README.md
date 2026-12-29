# D53 · Evaluar opiniones clasificadas por un modelo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/sentiment-playground
python3 -m venv .venv
source .venv/bin/activate
python -m pip install scikit-learn
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea reseñas ficticias positivas y negativas con varios ejemplos por clase. Reserva un subconjunto de prueba estratificado con semilla fija.

2. Combina TfidfVectorizer y LogisticRegression en un Pipeline. Ajusta todo el pipeline únicamente con los textos de entrenamiento.

3. Predice etiquetas del conjunto reservado. Calcula accuracy_score y confusion_matrix con orden explícito de clases y muestra cada texto mal clasificado.

4. Para verificar la evaluación por separado, inyecta etiquetas reales positivas, positivas, negativas, negativas y predicciones positiva, negativa, negativa, negativa.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `sentiment-playground/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

La prueba controlada debe dar 75 % y un falso negativo. Anota por separado el rendimiento observado del modelo entrenado, que puede ser distinto.

**Caso de referencia** · `Evaluation fixture with truth [+,+,−,−] and predictions [+,−,−,−]`

**Resultado esperado** · `Accuracy is 75% with one missed positive example.`

**Prueba adicional** · `Never fit the vocabulary on held-out text.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
