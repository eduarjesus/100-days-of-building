# B09 · Ensayar y resolver un conflicto de Git

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/git-conflict-playground
git --version
```

Anota la secuencia en `src/practice.sh`. Usa la carpeta temporal definida en el primer paso para que el ensayo quede separado del repositorio del curso.

## Construye el MVP

1. Comienza el script con set -eu y usa work=$(mktemp -d) seguido de cd "$work". Imprime la ruta con pwd. Inicializa allí con git init -b main y configura user.name y user.email solo en ese repositorio con valores ficticios.

2. Usa echo base > color.txt, git add color.txt y git commit -m base. Crea una rama con git switch -c red, escribe red en la misma línea y confirma con git commit -am red.

3. Vuelve con git switch main. Sustituye la línea por blue y confirma con git commit -am blue. Ejecuta git merge red dentro de un condicional que permita inspeccionar el conflicto esperado sin silenciar fallos inesperados.

4. Haz que el script muestre git status --short y la ruta temporal antes de finalizar. Entra manualmente en esa ruta, revisa git diff y sustituye los marcadores y sus dos alternativas por una única línea purple.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `git-conflict-playground/` y con el mismo entorno:

```bash
bash src/practice.sh
```

## Comprueba el resultado

Dentro del ensayo ejecuta git add color.txt y git commit -m "resolve color". Verifica cat color.txt, git status --short sin cambios y git log --graph --oneline con la unión de ambas ramas.

**Caso de referencia** · `Two branches replace the same base line with red and blue`

**Resultado esperado** · `Merging creates one conflict and the learner resolves it to purple.`

**Prueba adicional** · `Refuse to initialize over an existing working tree.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
