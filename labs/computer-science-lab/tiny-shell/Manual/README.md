# B11 · Crear un intérprete de comandos mínimo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/tiny-shell
cc --version
mkdir -p build
```

Crea `src/main.c` y organiza las operaciones en funciones pequeñas que puedas comprobar desde main.

## Construye el MVP

1. Define _POSIX_C_SOURCE con valor 200809L antes de las cabeceras. Incluye stdio.h, stdlib.h, string.h, unistd.h y sys/wait.h. Lee una línea por turno con getline.

2. Divide por espacios y saltos de línea con strtok_r. Limita el número de argumentos y termina argv con NULL. Omite líneas vacías y deja comillas y redirecciones para otra versión.

3. Si el primer argumento es exit termina en el proceso principal. Para otro comando llama a fork y comprueba si falla.

4. En el hijo usa execvp con el arreglo de argumentos y, si falla, perror seguido de _exit(127). En el padre espera a ese hijo con waitpid y vuelve a mostrar el prompt.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `tiny-shell/` y con el mismo entorno:

```bash
cc -std=c11 -Wall -Wextra -pedantic src/main.c -o build/demo
./build/demo
```

## Comprueba el resultado

Prueba echo coffee, un nombre de programa inexistente y exit. El texto `coffee` debe imprimirse una vez y el error debe devolver el control al prompt. Ensaya únicamente comandos locales conocidos.

**Caso de referencia** · `Run echo coffee followed by exit`

**Resultado esperado** · `Print coffee once and terminate the prompt.`

**Prueba adicional** · `A missing program reports an error and returns to the prompt.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
