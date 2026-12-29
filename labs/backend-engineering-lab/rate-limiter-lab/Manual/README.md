# D33 · Comparar políticas de límite de solicitudes

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/rate-limiter-lab
python3 -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn
```

Crea `src/main.py` con una función por operación. Define `app = FastAPI()` tras importar FastAPI. Prueba las rutas en `http://127.0.0.1:8000/docs` con el servidor activo.

## Construye el MVP

1. Implementa dos funciones independientes que reciban un instante simulado en segundos. Configura dos solicitudes por minuto y capacidad de dos fichas.

2. En la ventana fija guarda el índice entero del minuto y un contador. Reinicia el contador al cambiar el índice y admite hasta dos eventos.

3. Para el cubo suma el tiempo transcurrido dividido entre 30, limita el saldo a dos y consume una ficha solo si hay una disponible. Actualiza el instante incluso al rechazar.

4. Expón POST /simulate con una lista ordenada de tiempos no negativos. Reinicia el estado en cada simulación y devuelve las decisiones 200 o 429 por política.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `rate-limiter-lab/` y con el mismo entorno:

```bash
python -m uvicorn main:app --app-dir src --host 127.0.0.1
```

## Comprueba el resultado

Ensaya 0, 0, 0, 30, 60. El tercer evento se rechaza en ambas. A los 30 segundos solo el cubo tiene una ficha disponible.

**Caso de referencia** · `Three requests at t=0, limit two per minute and two starting tokens`

**Resultado esperado** · `Both allow two requests and reject the third with 429.`

**Prueba adicional** · `Test the exact minute boundary without sleeping.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
