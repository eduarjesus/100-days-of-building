# D40 · Verificar una copia de respaldo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/backup-verifier
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. En una carpeta temporal genera a, b y c. Crea por separado un manifiesto de referencia con rutas relativas y SHA-256 del contenido original.

2. Rechaza rutas absolutas, componentes de ascenso y enlaces fuera del árbol. Resuelve cada ruta y valida su pertenencia a la raíz antes de leer.

3. Abre en modo binario y alimenta hashlib.sha256 por bloques. Clasifica las rutas como correctas, ausentes, modificadas o ilegibles.

4. Emite un resumen por categoría sin corregir ni actualizar la copia o el manifiesto durante la verificación.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `backup-verifier/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Ensaya una copia solo con a intacto y c modificado. Debes ver a correcto, b ausente y c diferente. Una referencia a la carpeta superior debe rechazarse.

**Caso de referencia** · `Manifest includes a, b, c and the copy lacks b with c changed`

**Resultado esperado** · `Report a unchanged, b missing and c modified.`

**Prueba adicional** · `Reject manifest paths outside the backup folder.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
