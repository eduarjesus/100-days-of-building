# D32 · Interpretar respuestas HTTP simuladas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/api-response-explorer
python3 -m venv .venv
source .venv/bin/activate
python -m pip install httpx
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define un manejador de httpx.MockTransport que responda según la ruta. Prepara un JSON 200, un 204 vacío y un 503.

2. Pasa el transporte a httpx.Client con una dirección base de prueba. Mide antes y después de cada solicitud con `time.perf_counter()`.

3. Imprime código, tiempo en milisegundos y tipo de contenido. Intenta decodificar JSON solo si hay cuerpo y el tipo corresponde.

4. Simula una demora lanzando httpx.ReadTimeout desde el manejador. Captura TimeoutException por separado de los estados del servidor.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `api-response-explorer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Comprueba que el 204 no genere un error JSON y que 503 y tiempo agotado produzcan mensajes distintos sin acceder a la red.

**Caso de referencia** · `Mock 204 with an empty body`

**Resultado esperado** · `Show the status and timing without attempting JSON decoding.`

**Prueba adicional** · `Distinguish a timeout from a server error.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
