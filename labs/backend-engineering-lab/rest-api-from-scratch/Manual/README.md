# D29 · Implementar una API de tareas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/rest-api-from-scratch
python3 -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn
```

Crea `src/main.py` con una función por operación. Define `app = FastAPI()` tras importar FastAPI. Prueba las rutas en `http://127.0.0.1:8000/docs` con el servidor activo.

## Construye el MVP

1. Define con Pydantic un modelo de entrada con título obligatorio y otro de salida con identificador. Guarda tareas en un diccionario temporal.

2. Crea POST /tasks con respuesta 201 y un contador incremental. Conserva el identificador devuelto para las peticiones siguientes.

3. Implementa GET /tasks/{id} y PUT /tasks/{id}. Busca la tarea antes de actualizar y usa HTTPException con 404 si falta.

4. Añade DELETE /tasks/{id} con respuesta 204 sin cuerpo. Documenta que reiniciar vacía el diccionario.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `rest-api-from-scratch/` y con el mismo entorno:

```bash
python -m uvicorn main:app --app-dir src --host 127.0.0.1
```

## Comprueba el resultado

Desde /docs crea Read, actualízala a Study y consulta el registro. Bórralo y vuelve a consultarlo para comprobar el 404.

**Caso de referencia** · `Create Read, rename it Study, then delete it`

**Resultado esperado** · `Creation returns 201, retrieval shows Study after editing and deletion returns 204.`

**Prueba adicional** · `Reading a deleted task returns 404.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
