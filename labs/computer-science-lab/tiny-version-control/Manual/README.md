# B20 · Guardar y comparar versiones de un archivo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/tiny-version-control
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea una carpeta temporal con un archivo de trabajo y otra subcarpeta para versiones. Limita los nombres a letras, números, guiones y guiones bajos.

2. Valida que la ruta del archivo se resuelva dentro de la carpeta de ensayo y que no pertenezca al almacén de versiones. Rechaza enlaces simbólicos.

3. Copia el contenido a una ruta nueva con apertura exclusiva. Guarda el nombre original y la versión en un índice separado. Si el nombre ya existe no sobrescribas.

4. Lee dos versiones como texto UTF-8 y pasa sus líneas a difflib.unified_diff con sus etiquetas de origen y destino. Muestra la diferencia sin alterar el archivo actual.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `tiny-version-control/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Guarda tea en v1 y coffee en v2. El diff debe retirar tea y añadir coffee. Comprueba que v1 sigue intacta y que volver a crearla falla.

**Caso de referencia** · `Snapshot tea as v1 and coffee as v2`

**Resultado esperado** · `The diff shows tea replaced by coffee while v1 remains readable.`

**Prueba adicional** · `Reject duplicate snapshot names and paths outside the sandbox.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
