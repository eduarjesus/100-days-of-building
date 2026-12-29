# D44 · Simular la amortización de un préstamo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/loan-amortization-lab
python3 -m venv .venv
source .venv/bin/activate
python -m pip install streamlit
```

Crea `src/main.py` con una función por operación. Importa streamlit como st y separa los cálculos de los controles de la página.

## Construye el MVP

1. Prepara controles para principal ficticio, tasa efectiva anual, cuota y frecuencia. Usa 12 pagos mensuales o 24 pagos de dos por mes.

2. Transforma la tasa anual decimal en tasa de periodo mediante (1 + anual) elevado a (1 / frecuencia) menos 1. Para la prueba unitaria pasa directamente 0,01 como tasa de periodo.

3. Con Decimal calcula interés del saldo inicial y redondea a centavos con una regla explícita. Limita la cuota al saldo más interés y resta solo el capital abonado.

4. Registra saldo inicial, interés, abono y saldo final en cada fila. Detén el ciclo si el capital no disminuye o se supera el máximo de periodos. Muestra ambas tablas.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `loan-amortization-lab/` y con el mismo entorno:

```bash
python -m streamlit run src/main.py --server.address 127.0.0.1
```

## Comprueba el resultado

Con saldo 1000, tasa de periodo 1 % y cuota 110 verifica interés 10, abono 100 y saldo 900. Prueba una cuota de 10 y revisa el aviso.

**Caso de referencia** · `Opening balance 1000, rate 1% per period, payment 110`

**Resultado esperado** · `First interest is 10, principal is 100 and closing balance is 900.`

**Prueba adicional** · `Flag a payment that fails to reduce principal.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
