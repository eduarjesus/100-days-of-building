# D12 · Encadenar transformaciones de texto

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/clipboard-transformer
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`. Usa argparse para escoger las operaciones.

## Construye el MVP

1. Lee texto desde la entrada estándar para poder pegarlo sin depender del portapapeles del sistema.

2. Implementa tres funciones puras para recortar extremos, reemplazar secuencias de espacios con re.sub y convertir a minúsculas.

3. Asocia nombres cortos a funciones en un diccionario. Valida toda la lista de operaciones y aplícalas en el orden elegido.

4. Devuelve solo el texto transformado por la salida estándar. No guardes el contenido en registros.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `clipboard-transformer/` y con el mismo entorno:

```bash
python src/main.py --help
```

## Comprueba el resultado

Pega «  Hello   WORLD  » y espera «hello world». Ensaya texto vacío y una operación desconocida.

**Caso de referencia** · `“  Hello   WORLD  ” with trim, collapse, lower`

**Resultado esperado** · `The result is “hello world”.`

**Prueba adicional** · `Empty text stays empty and nothing is logged.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
