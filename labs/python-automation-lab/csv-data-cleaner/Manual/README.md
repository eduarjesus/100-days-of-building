# D13 · Limpiar un CSV sin perder identificadores

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/csv-data-cleaner
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Prepara un CSV con columnas id y name, dos filas idénticas y un nombre vacío. Carga id como string con read_csv.

2. Recorta los nombres y convierte las cadenas vacías en pd.NA. Registra el número inicial de filas y vacíos.

3. Elimina duplicados de fila completa con drop_duplicates. Conserva la fila con nombre faltante y añade un indicador de revisión.

4. Exporta a otra ruta sin índice. Genera un informe con filas antes y después, duplicados eliminados y vacíos pendientes.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `csv-data-cleaner/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Verifica dos filas finales, una eliminada y un nombre pendiente. Reabre el resultado como texto y comprueba que 001 conserve los ceros.

**Caso de referencia** · `Rows (1, Ana), (1, Ana), (2, blank)`

**Resultado esperado** · `Two rows remain with one duplicate removed and one missing name flagged.`

**Prueba adicional** · `Preserve IDs such as 001 as strings.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
