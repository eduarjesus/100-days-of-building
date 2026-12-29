# D35 · Inspeccionar y reproducir eventos locales

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/webhook-inspector
python3 -m venv .venv
source .venv/bin/activate
python -m pip install fastapi uvicorn
```

Crea `src/main.py` con una función por operación. Define `app = FastAPI()` tras importar FastAPI. Prueba las rutas en `http://127.0.0.1:8000/docs` con el servidor activo.

## Construye el MVP

1. Prepara una tabla SQLite con id interno, cuerpo JSON, hora y referencia opcional al evento original. Usa solo datos ficticios.

2. Implementa POST /events con un modelo de entrada que exija un objeto. Guarda únicamente los campos del evento, sin cabeceras.

3. Crea un manejador local que reciba el cuerpo y devuelva un resumen. Llámalo al recibir el evento y desde POST /events/{id}/replay.

4. En cada repetición inserta un registro nuevo con la referencia al original. Expón el historial ordenado mediante GET /events.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `webhook-inspector/` y con el mismo entorno:

```bash
python -m uvicorn main:app --app-dir src --host 127.0.0.1
```

## Comprueba el resultado

Envía un objeto con id demo-1 y repítelo una vez. Espera dos filas enlazadas con el mismo contenido. Un JSON mal formado no debe añadir filas.

**Caso de referencia** · `Receive event demo-1 and replay once`

**Resultado esperado** · `History shows the original and a linked replay with the same body.`

**Prueba adicional** · `Reject malformed JSON and exclude authorization headers.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
