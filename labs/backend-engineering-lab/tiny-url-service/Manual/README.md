# D30 · Acortar direcciones y contar visitas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/tiny-url-service
python3 -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn
```

Crea `src/main.py` con una función por operación. Define `app = FastAPI()` tras importar FastAPI. Prueba las rutas en `http://127.0.0.1:8000/docs` con el servidor activo.

## Construye el MVP

1. Crea una tabla SQLite con código como clave primaria, destino obligatorio y contador inicial cero. Abre una conexión por operación.

2. En POST /links valida el destino con HttpUrl de Pydantic. Genera un código corto con secrets.token_urlsafe y reintenta si el INSERT choca con una clave.

3. Implementa GET /r/{code} con consulta parametrizada. En una transacción incrementa visits con visits + 1 y devuelve una redirección 302. Responde 404 si falta.

4. Añade GET /stats/{code} para consultar el contador sin alterarlo. Mantén el prototipo en localhost.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `tiny-url-service/` y con el mismo entorno:

```bash
python -m uvicorn main:app --app-dir src --host 127.0.0.1
```

## Comprueba el resultado

Registra https://example.org y abre dos veces la ruta corta. Consulta las estadísticas y espera dos visitas. Prueba también un esquema no admitido.

**Caso de referencia** · `Create a code for https://example.org and follow twice`

**Resultado esperado** · `Both requests redirect to the original URL and the counter reaches two.`

**Prueba adicional** · `Reject unsupported schemes and return 404 for unknown codes.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
