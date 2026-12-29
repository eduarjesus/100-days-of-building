# D39 · Agrupar líneas de registro por error

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/systems-and-devops/log-analyzer
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Genera tres líneas sintéticas con fecha, hora, nivel y mensaje. Usa dos ERROR disk full y un INFO ready.

2. Compila con re una expresión anclada que identifique fecha y hora, nivel y resto del mensaje en grupos con nombre.

3. Lee línea por línea. Aparta las que no coincidan con su número de línea y cuenta únicamente los niveles elegidos.

4. Agrupa por nivel y mensaje con Counter, excluyendo la fecha. Ordena de mayor a menor y conserva una línea de muestra por grupo.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `log-analyzer/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Espera un grupo disk full con dos ocurrencias. Agrega una línea incompleta y comprueba que solo cambie el contador de descartes.

**Caso de referencia** · `Two ERROR disk full lines and one INFO ready`

**Resultado esperado** · `One error group has count two.`

**Prueba adicional** · `Report malformed lines separately.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
