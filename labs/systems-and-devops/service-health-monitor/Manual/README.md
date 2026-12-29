# D41 · Medir disponibilidad con comprobaciones simuladas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/service-health-monitor
python3 -m venv .venv
source .venv/bin/activate
python -m pip install httpx
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Prepara un MockTransport que entregue 200, 503, una excepción ReadTimeout y 204 en ese orden.

2. Crea una tabla SQLite con servicio, hora UTC, código opcional, duración y resultado. Usa una base en memoria en las pruebas.

3. Cronometra cada solicitud con perf_counter. Cuenta como éxito los códigos del 200 al 299 y guarda también los tiempos agotados.

4. Consulta éxitos y total para el servicio. Calcula 100 por éxitos sobre total y muestra «Sin datos» antes de la primera medición.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `service-health-monitor/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Las cuatro muestras deben dar 50 %. Verifica que el timeout tenga su propia fila y no desaparezca del denominador.

**Caso de referencia** · `Four checks return 200, 503, timeout, 204`

**Resultado esperado** · `Two successful checks give 50% sample availability.`

**Prueba adicional** · `Show no data before any checks run.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
