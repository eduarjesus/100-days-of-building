# D52 · Ver cómo cambia la clasificación por vecinos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/knn-visualizer
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Representa los puntos en dos dimensiones con y = 0 para el primer ensayo. Etiqueta x = 0 como A y x = 2 y 3 como B.

2. Valida que k esté entre uno y el número de muestras. Calcula distancias euclidianas desde la consulta y ordena sus índices.

3. Cuenta etiquetas de los primeros k y define cómo resolver empates, por ejemplo con la etiqueta más cercana entre las empatadas.

4. Clasifica una malla de coordenadas para colorear regiones. Dibuja los datos encima y marca con círculos los vecinos usados en cada predicción.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `knn-visualizer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Usa el punto `[0.5, 0]`. Debe ganar A con k = 1 y B con k = 3. Comprueba el rechazo de k = 4.

**Caso de referencia** · `Points x=0 labeled A, x=2 and x=3 labeled B, query x=0.5`

**Resultado esperado** · `The prediction switches from A at k=1 to B at k=3.`

**Prueba adicional** · `Reject k larger than the training set.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
