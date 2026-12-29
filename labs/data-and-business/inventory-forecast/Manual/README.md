# D47 · Evaluar una previsión de inventario

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/inventory-forecast
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Ordena cuatro periodos con demandas 6, 9, 12 y 10. Separa la última observación para evaluar.

2. Desplaza la serie una posición con shift(1) antes de aplicar rolling(3).mean(). Así la predicción usa solo periodos anteriores.

3. Calcula una segunda previsión con el último valor conocido. Marca como insuficientes los periodos que aún no tienen tres observaciones previas.

4. Calcula el error absoluto de ambos métodos solo para fechas comparables. Muestra fecha, demanda, predicciones y errores.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `inventory-forecast/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

La cuarta previsión debe ser 9 frente a 12 del método simple. Los errores son 1 y 2. Cambiar el dato real final no debe cambiar las previsiones para ese periodo.

**Caso de referencia** · `Demand 6, 9, 12 followed by actual 10`

**Resultado esperado** · `Three-period mean predicts 9 and last-value baseline predicts 12 with absolute errors 1 and 2.`

**Prueba adicional** · `Flag insufficient history for the chosen window.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
