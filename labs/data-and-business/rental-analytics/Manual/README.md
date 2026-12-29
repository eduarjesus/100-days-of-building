# D49 · Comparar escenarios de alquiler

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/rental-analytics
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Prepara filas para una propiedad ficticia con renta mensual, meses vacíos y costos operativos anuales. Excluye financiación del ejercicio.

2. Valida meses enteros entre cero y doce e importes no negativos. Calcula renta potencial anual como cuota mensual por 12.

3. Calcula pérdida por vacancia y réstala de la renta potencial. Resta después los gastos anuales para obtener el ingreso operativo.

4. Construye una tabla comparando cero, uno y tres meses de vacancia con los mismos costos. Identifica el supuesto que varía.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `rental-analytics/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Con renta de 1000, un mes vacío y gastos de 2000 verifica 11000 cobrados y 9000 operativos. Con doce meses vacíos deben seguir apareciendo los gastos.

**Caso de referencia** · `Monthly rent 1000, one vacant month and 2000 annual operating costs`

**Resultado esperado** · `Collected rent is 11000 and operating income is 9000 before financing.`

**Prueba adicional** · `Reject vacancy outside zero to twelve months.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
