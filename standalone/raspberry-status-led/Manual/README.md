# D42 · Simular el LED de estado del servidor

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/raspberry-status-led
python3 -m venv .venv
source .venv/bin/activate
python -m pip install gpiozero
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define estados saludable, advertencia, desconectado y desconocido. Asigna verde, ámbar, rojo y un color de reserva distinguible.

2. Traduce cada color a una tupla RGB normalizada. Mantén este mapa independiente de los pines físicos.

3. Crea un adaptador simulado que registre cada tupla. Pasa este adaptador a una función que reciba cambios de estado y evite repetir el mismo color.

4. Apaga la salida en finally. Deja GPIO Zero como adaptador opcional para una sesión posterior con cableado validado. La prueba de hoy no requiere conectar la placa.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `raspberry-status-led/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Simula saludable, advertencia, desconectado y saludable. Espera verde, ámbar, rojo y verde antes del apagado. Introduce un estado desconocido y verifica el color de reserva.

**Caso de referencia** · `Healthy, warning, offline, healthy`

**Resultado esperado** · `The simulator records green, amber, red, green in order.`

**Prueba adicional** · `An unknown state produces a distinct fallback and shutdown clears output.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
