# B06 · Persistir pares clave y valor en un registro

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/database-from-scratch
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea una carpeta temporal y un archivo binario de registros JSON delimitados por saltos de línea. Define operaciones put y get.

2. Antes de añadir una fila captura la posición en bytes al final. Escribe clave y valor en una sola línea UTF-8 terminada en salto de línea y confirma la escritura antes de actualizar el índice.

3. Asocia cada clave con la posición más reciente. Para leer usa seek y decodifica una sola línea.

4. Al reabrir recorre el archivo con tell y readline para reconstruir el índice. Si la última línea está incompleta, avisa y suspende las escrituras hasta resolverla.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `database-from-scratch/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Escribe cup con 1 y luego 2. Cierra, vuelve a abrir y espera 2. Ensaya el final truncado sobre una copia y verifica que los registros completos sigan accesibles.

**Caso de referencia** · `Write key cup as 1, update to 2 and reopen`

**Resultado esperado** · `Reading cup returns 2 after restart.`

**Prueba adicional** · `Report an incomplete final record without losing earlier entries.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
