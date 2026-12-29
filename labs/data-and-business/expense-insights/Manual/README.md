# D43 · Resumir gastos por categoría

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/expense-insights
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea un DataFrame con fecha, categoría e importe en centavos. Introduce gastos ficticios de 12 y 8 en comida y 10 en transporte.

2. Convierte fechas con to_datetime y filtra el periodo elegido. Marca registros inválidos antes de sumar.

3. Agrupa por categoría con groupby y suma importes. Divide entre el total del periodo únicamente si es distinto de cero.

4. Ordena de mayor a menor y presenta moneda y porcentaje con dos decimales. Indica si se incluyeron devoluciones.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `expense-insights/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Comida debe sumar 20 de 30 y representar 66,67 %. Elige un periodo sin filas y verifica que se muestre un mensaje en lugar de dividir por cero.

**Caso de referencia** · `Food 12, travel 10, food 8`

**Resultado esperado** · `Food totals 20 of 30, approximately 66.67%.`

**Prueba adicional** · `Handle an empty period without dividing by zero.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
