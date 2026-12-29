# D08 · Organizar archivos y deshacer movimientos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/smart-file-organizer
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea un directorio temporal con notes.txt y photo.png. Limita la primera versión a archivos regulares de ese directorio, sin seguir enlaces.

2. Con pathlib genera pares origen y destino por extensión en minúsculas. Asigna una carpeta especial a archivos sin sufijo.

3. Muestra el plan por defecto. Rechaza destinos repetidos u ocupados antes de aplicar y vuelve a comprobarlos al mover en el entorno de prueba.

4. Exige una opción explícita para aplicar. Registra cada movimiento completado en un manifiesto JSON fuera del lote. Para deshacer recórrelo al revés y comprueba que el origen siga libre.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `smart-file-organizer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Verifica que la vista previa no cambie nada. Aplica y revierte, luego crea un conflicto en el origen y confirma que se conserve el archivo nuevo.

**Caso de referencia** · `notes.txt and photo.png`

**Resultado esperado** · `Preview shows txt/notes.txt and png/photo.png without moving either file.`

**Prueba adicional** · `Never overwrite an existing destination, even during undo.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
