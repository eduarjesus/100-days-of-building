# B01 · Visualizar el historial de un archivo con Git

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/git-time-machine
python3 -m venv .venv
source .venv/bin/activate
python -m pip install GitPython matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. En un directorio temporal usa Repo.init y define un Actor local de prueba para autor y responsable de cada commit. Evita modificar la configuración global.

2. Crea notes.md, registra su contenido, modifícalo y finalmente retíralo del repositorio de ensayo. Guarda un commit por cambio.

3. Si HEAD no es válido devuelve una cronología vacía. En caso contrario sigue el primer padre desde HEAD y luego invierte la secuencia.

4. Consulta la ruta en el árbol de cada commit. Compara la existencia y el identificador del blob con el estado anterior para clasificar creación, edición o eliminación. Grafica los eventos por orden de commit.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `git-time-machine/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Espera tres puntos en orden de creación, edición y eliminación. Un commit que solo cambie otro archivo no debe generar un punto.

**Caso de referencia** · `Three commits create, edit and delete notes.md`

**Resultado esperado** · `The timeline shows all three events in order.`

**Prueba adicional** · `Handle a repository without commits.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
