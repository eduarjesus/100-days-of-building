# D46 · Auditar una hoja de cálculo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/excel-quality-auditor
python3 -m venv .venv
source .venv/bin/activate
python -m pip install openpyxl
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea un libro de prueba con encabezados ID y Nombre. Usa A1, A1 y A2 como valores en A2:A4 y deja B4 vacía.

2. Vuelve a abrir con load_workbook y data_only=False. Recorre desde la segunda fila con objetos Cell para conservar coordenadas y tipos.

3. Ignora filas completamente vacías. Agrupa coordenadas por identificador, registra campos obligatorios sin valor y compara tipos con el esquema previsto. Distingue fórmulas mediante data_type.

4. Emite un informe separado con hoja, celda, regla y motivo. Incluye todas las apariciones de cada ID repetido y no guardes cambios sobre el archivo de origen.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `excel-quality-auditor/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Comprueba las alertas de A2 y A3 por duplicidad y B4 por omisión. Añade una fila vacía al final y verifica que el informe no cambie.

**Caso de referencia** · `IDs A1, A1, A2 in A2:A4 and missing name in B4`

**Resultado esperado** · `Report duplicate cells A2 and A3 plus missing B4 without editing the workbook.`

**Prueba adicional** · `Ignore completely blank trailing rows.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
