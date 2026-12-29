# I02 · Comparar dos calendarios de pagos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/financial-scenario-lab
python3 -m venv .venv
source .venv/bin/activate
python -m pip install streamlit pandas plotly
```

Crea `src/main.py` con una función por operación. Importa streamlit como st y separa los cálculos de los controles de la página.

**Guías relacionadas** · [loan-amortization-lab](../../../labs/data-and-business/loan-amortization-lab/Manual/README.md) · [compound-interest-lab](../../../labs/data-and-business/compound-interest-lab/Manual/README.md)

## Construye el MVP

1. Revisa loan-amortization-lab y compound-interest-lab. Define un principal ficticio y una tasa efectiva anual compartida. Para cada escenario admite cuota, calendario y abonos extra por periodo.

2. Construye una función independiente que convierta la tasa anual a tasa por periodo con (1 + anual) elevado a (1 / pagos por año) menos 1. Declara si usas 12 o 24 pagos anuales y cómo redondeas a centavos.

3. Calcula con Decimal el interés sobre el saldo anterior. Limita el pago ordinario más el extra al saldo con intereses. Detén el cálculo si no se reduce el capital o se alcanza el límite previsto.

4. Guarda una fila por vencimiento y escenario. Usa fechas reales del calendario elegido para las dos curvas en Plotly y muestra los intereses totales y la fecha del último pago. Mantén visibles los supuestos.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `financial-scenario-lab/` y con el mismo entorno:

```bash
python -m streamlit run src/main.py --server.address 127.0.0.1
```

## Comprueba el resultado

Con 600 de principal, tasa cero y cuotas de 100 y 150 con igual frecuencia espera seis y cuatro periodos. Usa luego cuota 175 y comprueba que el cuarto pago sea solo 75.

**Caso de referencia** · `Principal 600 at zero interest with payments of 100 versus 150`

**Resultado esperado** · `Schedules close after six and four periods respectively with zero interest.`

**Prueba adicional** · `Cap the final payment at the amount due and disclose all rate assumptions.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
