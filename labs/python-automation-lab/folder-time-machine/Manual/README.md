# D14 · Comparar dos estados de una carpeta

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/folder-time-machine
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea una carpeta de ensayo con a y b. Mantén la base SQLite fuera de la carpeta observada.

2. Guarda en una tabla el identificador de captura, la ruta relativa y un resumen del contenido calculado por bloques. Usa una clave compuesta por captura y ruta.

3. Registra cada captura en una transacción. Construye un diccionario de ruta a resumen por captura.

4. Calcula altas y bajas por diferencia de conjuntos. Entre las rutas comunes compara resúmenes para detectar cambios.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `folder-time-machine/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Edita a, retira b de la carpeta de ensayo y añade c. Espera una modificación, una baja y un alta. Repite sin cambios y espera listas vacías.

**Caso de referencia** · `Before a,b and after changed a,new c`

**Resultado esperado** · `Report a as modified, b as removed and c as added.`

**Prueba adicional** · `A second unchanged scan yields an empty diff.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
