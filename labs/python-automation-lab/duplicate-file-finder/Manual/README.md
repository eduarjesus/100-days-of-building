# D09 · Detectar duplicados sin borrar archivos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/duplicate-file-finder
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea tres archivos con los mismos diez bytes y un cuarto distinto. Enumera archivos regulares sin enlaces simbólicos.

2. Agrupa por tamaño y descarta grupos unitarios. Para estimar espacio evita contar dos nombres del mismo archivo físico usando dispositivo e inodo.

3. Calcula SHA-256 por bloques dentro de cada grupo. Separa por resumen y compara los bytes de cada candidato con su representante antes de declararlo igual.

4. Imprime rutas y ahorro potencial como tamaño por número de copias adicionales. Mantén la herramienta en modo de lectura.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `duplicate-file-finder/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Espera 20 bytes potenciales para las tres copias. Cambia un byte sin alterar el tamaño y verifica que quede una sola copia adicional.

**Caso de referencia** · `Three identical 10-byte files`

**Resultado esperado** · `One group contains three files and 20 reclaimable bytes.`

**Prueba adicional** · `Exclude symbolic links from the count.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
