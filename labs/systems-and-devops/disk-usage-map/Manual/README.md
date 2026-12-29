# D38 · Representar el espacio ocupado por carpetas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/disk-usage-map
python3 -m venv .venv
source .venv/bin/activate
python -m pip install rich
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea una carpeta temporal con A y B. Escribe archivos de 10 y 20 bytes en A y uno de 5 en B.

2. Recorre desde la raíz con os.scandir. Ignora enlaces simbólicos antes de clasificar entradas y lee st_size solo en archivos regulares.

3. Calcula cada total desde las hojas hacia la raíz. Guarda nombre, tamaño lógico y errores de lectura por nodo.

4. Ordena hermanos por tamaño descendente y forma un rich.tree.Tree. Si una rama es inaccesible marca su subtotal como incompleto.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `disk-usage-map/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Espera A con 30, B con 5 y raíz con 35 bytes. Añade un enlace de retorno a la raíz y verifica que el recorrido termina.

**Caso de referencia** · `Folder A contains 10 and 20 bytes, B contains 5`

**Resultado esperado** · `A ranks first at 30 bytes and the root totals 35.`

**Prueba adicional** · `Skip symlink loops and flag unreadable paths.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
