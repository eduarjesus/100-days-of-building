# D48 · Crear un panel de ventas filtrable

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/sales-dashboard
python3 -m venv .venv
source .venv/bin/activate
python -m pip install streamlit pandas plotly
```

Crea `src/main.py` con una función por operación. Importa streamlit como st y separa los cálculos de los controles de la página.

## Construye el MVP

1. Crea tres pedidos ficticios con fecha, id, categoría e importe. Usa dos cafés de 5 y 7 y un té de 4.

2. Convierte las fechas y crea controles de intervalo y categoría en la barra lateral. Prepara una sola tabla filtrada para todas las vistas.

3. Calcula ventas con sum y pedidos con nunique sobre el id. Muestra ambas métricas con st.metric.

4. Agrupa por fecha, dibuja barras con plotly.express y presenta la tabla de detalle. Si queda vacía limpia los totales y muestra un aviso antes de dibujar.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `sales-dashboard/` y con el mismo entorno:

```bash
python -m streamlit run src/main.py --server.address 127.0.0.1
```

## Comprueba el resultado

Filtra café y espera dos pedidos con ingreso 12. Prueba una fecha vacía y divide un pedido en dos líneas para comprobar el conteo único.

**Caso de referencia** · `Two coffee orders of 5 and 7 and one tea order of 4`

**Resultado esperado** · `Coffee filter shows two orders and revenue 12.`

**Prueba adicional** · `Clear stale totals when a filter has no results.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
