# D36 · Generar una ficha del sistema

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/system-snapshot
python3 -m venv .venv
source .venv/bin/activate
python -m pip install psutil
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Separa una función de lectura y otra que construya Markdown. Empieza con valores ficticios para 3 GiB usados de 4 GiB.

2. Obtén cpu_percent con un intervalo breve, virtual_memory y disk_usage de la carpeta actual. Conserva los bytes sin redondear para calcular.

3. Convierte a GiB dividiendo entre 1024 elevado a 3. Para memoria usada de esta ficha emplea total menos disponible y explica la convención.

4. Muestra una tabla con unidad y porcentaje. Si una lectura falla o el total es cero marca ese dato como no disponible.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `system-snapshot/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Con la lectura ficticia espera 75 %. Desactiva solo la lectura de disco y confirma que CPU y RAM sigan visibles.

**Caso de referencia** · `Mock memory 3 GiB used out of 4 GiB`

**Resultado esperado** · `Report 75% memory usage with the units stated.`

**Prueba adicional** · `Mark unavailable metrics as unknown.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
