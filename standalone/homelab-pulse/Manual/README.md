# I01 · Integrar un panel para el servidor doméstico

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/homelab-pulse
python3 -m venv .venv
source .venv/bin/activate
python -m pip install psutil docker rich
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

**Guías relacionadas** · [system-snapshot](../../../labs/systems-and-devops/system-snapshot/Manual/README.md) · [docker-pulse](../../../labs/systems-and-devops/docker-pulse/Manual/README.md) · [service-health-monitor](../../../labs/systems-and-devops/service-health-monitor/Manual/README.md)

## Construye el MVP

1. Estudia system-snapshot, docker-pulse y raspberry-status-led. Define interfaces sencillas para obtener métricas, listar contenedores y emitir un estado. Empieza con adaptadores ficticios sin hardware.

2. Crea una instantánea con RAM usada y total, lista de servicios y fallos por fuente. Recoge cada lectura por separado para que un error de Docker no descarte las métricas locales.

3. Define la prioridad de los estados. Con datos normales y todos los servicios activos emite verde. Si hay un servicio detenido emite advertencia ámbar. Marca explícitamente los datos no disponibles.

4. Renderiza la instantánea en una tabla de Rich y envía el estado a un LED simulado solo cuando cambie. Empieza con un único refresco. Después añade un bucle cancelable que apague la salida al terminar.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `homelab-pulse/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Inyecta 3 de 4 GiB, web activo y db detenido. Espera 75 %, uno de dos activos y ámbar. Simula una excepción de Docker y comprueba que la memoria siga visible.

**Caso de referencia** · `Mock RAM 3 of 4 GiB, web running and db exited`

**Resultado esperado** · `Show 75% memory, one of two running and a warning in the simulated LED.`

**Prueba adicional** · `Keep host readings available when Docker is offline.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
