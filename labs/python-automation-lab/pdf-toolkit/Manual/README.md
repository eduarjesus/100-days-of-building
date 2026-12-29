# D11 · Unir y extraer páginas PDF

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/pdf-toolkit
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pypdf
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Prepara dos PDF ficticios con páginas marcadas A1, A2 y B1. Define subcomandos unir y extraer con argparse.

2. Para unir, abre cada PdfReader y añade sus páginas a PdfWriter en el orden solicitado.

3. Para extraer comprueba primero que 1 ≤ inicio ≤ fin ≤ total. Itera range(inicio - 1, fin) porque la interfaz empieza en uno.

4. Escribe en una ruta nueva con apertura exclusiva. Vuelve a abrir la salida y cuenta páginas.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `pdf-toolkit/` y con el mismo entorno:

```bash
python src/main.py --help
```

## Comprueba el resultado

Une A y B y extrae de 3 a 3. Debes leer B1. Intenta 2 a 4 y comprueba que no se genere una salida parcial.

**Caso de referencia** · `Two-page A followed by one-page B`

**Resultado esperado** · `Page 3 of the merged document contains B’s only page.`

**Prueba adicional** · `Reject ranges outside the document without changing originals.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
