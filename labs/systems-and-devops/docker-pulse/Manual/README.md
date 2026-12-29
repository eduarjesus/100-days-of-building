# D37 · Observar contenedores desde la terminal

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/docker-pulse
python3 -m venv .venv
source .venv/bin/activate
python -m pip install docker rich
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define un adaptador que entregue una lista de nombres y estados. Empieza con web running y db exited sin conectar Docker.

2. Calcula el total y cuenta los estados iguales a running. Mantén aparte la salud si el contenedor la expone.

3. Construye una tabla de Rich con una fila por contenedor. Añade un mensaje para una consulta exitosa sin resultados.

4. Con una opción explícita de lectura local usa docker.from_env y containers.list(all=True). Captura DockerException y cierra el cliente. Evita acciones que cambien contenedores.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `docker-pulse/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Comprueba una fila activa de dos. Simula servicio inaccesible y lista vacía por separado. La primera condición debe quedar marcada como error.

**Caso de referencia** · `Mock containers web running and db exited`

**Resultado esperado** · `Show two rows and one running container.`

**Prueba adicional** · `Distinguish an unreachable daemon from zero containers.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
