# D56 · Comparar búsqueda literal y semántica

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/semantic-search-mini
python3 -m venv .venv
source .venv/bin/activate
python -m pip install scikit-learn sentence-transformers
```

Crea `src/main.py` con una función por operación. Separa la carga de los modelos de la función que ordena los documentos.

## Construye el MVP

1. Prepara los textos vehicle maintenance y banana bread y la consulta car repair. Identifica cada documento con una clave estable.

2. Construye una base de referencia con TF-IDF y coseno. Si la consulta no tiene términos conocidos declara el empate en lugar de proclamar un ganador.

3. Recibe una ruta opcional a un modelo local de SentenceTransformer. Si falta o no se puede cargar, muestra el motivo y conserva la búsqueda literal.

4. Codifica consulta y textos con normalize_embeddings=True. Calcula productos escalares, ordena de mayor a menor y registra el modelo utilizado con cada puntuación.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `semantic-search-mini/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Compara las posiciones de vehicle maintenance en las dos listas. Registra lo observado sin imponer una clasificación al modelo. Repite sin modelo para comprobar el modo literal.

**Caso de referencia** · `Query car repair against vehicle maintenance and banana bread`

**Resultado esperado** · `Display both rankings and record whether each retrieves vehicle maintenance first.`

**Prueba adicional** · `Explain missing local model files and allow a lexical-only run.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
