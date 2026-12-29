# B12 · Comparar recorridos en grafos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/algorithm-playground/graph-theory-lab
node --version
npm init -y
npm install -D vite typescript
```

Crea `src/index.html` y `src/main.ts`. En el HTML incluye `<script type="module" src="./main.ts"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Usa un Map de etiquetas a conjuntos de vecinos. Al añadir una arista no dirigida registra ambos sentidos y descarta duplicados.

2. Dibuja círculos SVG para los vértices y una sola línea por arista. Conecta la selección de dos nodos a la edición del grafo.

3. En BFS usa una cola y marca al encolar. En DFS marca al entrar y recorre cada vecino aún no visitado de forma recursiva. Ordena los vecinos alfabéticamente en ambos.

4. Guarda las visitas en dos listas y resalta cada secuencia paso a paso. Reinicia las marcas entre algoritmos.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `graph-theory-lab/` y con el mismo entorno:

```bash
npx vite src --host 127.0.0.1
```

## Comprueba el resultado

Con A–B, A–C y B–D espera A,B,C,D en anchura y A,B,D,C en profundidad. Un nodo E aislado debe quedar sin visitar.

**Caso de referencia** · `Edges A–B, A–C and B–D with alphabetical neighbors`

**Resultado esperado** · `From A, BFS visits A,B,C,D and DFS visits A,B,D,C.`

**Prueba adicional** · `Leave isolated nodes unvisited from A.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
