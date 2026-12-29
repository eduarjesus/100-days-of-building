# D55 · Explicar similitud entre documentos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/document-similarity
python3 -m venv .venv
source .venv/bin/activate
python -m pip install scikit-learn
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea un corpus con coffee beans y ocean waves. Conserva los títulos en el mismo orden que los textos.

2. Entrena TfidfVectorizer en los documentos y transforma la consulta con el mismo vocabulario. Si no hay términos conocidos, muestra un aviso.

3. Calcula cosine_similarity entre la consulta y la matriz y ordena índices por similitud descendente.

4. Para el primer resultado multiplica elemento a elemento los vectores normalizados del documento y la consulta. Asocia las mayores contribuciones con get_feature_names_out.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `document-similarity/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

La consulta coffee beans debe dar aproximadamente uno para el texto idéntico y cero para el otro. Prueba después una palabra ausente del vocabulario.

**Caso de referencia** · `Query coffee beans against coffee beans and ocean waves`

**Resultado esperado** · `The identical document ranks first and the disjoint document scores zero.`

**Prueba adicional** · `Explain when a query has no known terms.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
