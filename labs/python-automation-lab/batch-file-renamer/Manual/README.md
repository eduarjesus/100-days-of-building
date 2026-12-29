# D10 · Renombrar un lote sin colisiones

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/batch-file-renamer
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Prepara a.jpg y b.jpg en un directorio temporal. Ordena los nombres de forma estable y valida que el prefijo no incluya rutas.

2. Numera desde 1 y da al índice al menos dos cifras. Conserva el sufijo original.

3. Crea todo el mapa antes de mover nada. Detecta nombres repetidos y destinos ocupados, incluidos conflictos de mayúsculas en sistemas que no las distinguen.

4. Imprime el mapa primero. En el modo de aplicación trabaja solo en la carpeta de ensayo y conserva el mapa inverso para recuperar movimientos parciales.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `batch-file-renamer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Con trip espera trip-01.jpg y trip-02.jpg. Crea el segundo destino antes de repetir y verifica que a.jpg tampoco se mueva.

**Caso de referencia** · `a.jpg, b.jpg with prefix trip`

**Resultado esperado** · `Preview shows trip-01.jpg and trip-02.jpg.`

**Prueba adicional** · `Abort the whole batch if a target is occupied.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
