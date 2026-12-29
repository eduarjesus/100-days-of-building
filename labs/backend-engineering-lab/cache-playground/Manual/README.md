# D34 · Construir una caché LRU

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/backend-engineering-lab/cache-playground
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea una clase con capacidad validada, OrderedDict y contadores de aciertos y fallos.

2. En un acierto aumenta el contador y mueve la clave al final con move_to_end antes de devolver su valor.

3. Ante un fallo calcula el valor. Si cabe en la caché guárdalo y, al exceder el límite, retira el elemento más antiguo con popitem(last=False).

4. Mide la secuencia completa con perf_counter y muestra el orden de claves después de cada acceso. Con capacidad cero calcula sin almacenar.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `cache-playground/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Para A, B, A, C y capacidad dos espera un acierto, tres fallos y las claves A, C. Sin actualizar la antigüedad expulsarías A por error.

**Caso de referencia** · `Capacity 2 with requests A, B, A, C`

**Resultado esperado** · `One hit and three misses leave A and C cached.`

**Prueba adicional** · `Capacity zero never stores an entry.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
