# D23 · Crear un editor Markdown con vista previa

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/markdown-live-editor
node --version
npm init -y
npm install -D vite
npm install marked dompurify
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Añade un textarea, un contenedor de vista previa, un botón de exportación y un estado de guardado. Importa marked y DOMPurify en el módulo principal.

2. Al recibir input, convierte el texto con marked.parse y pasa el resultado por DOMPurify.sanitize antes de insertarlo en el contenedor.

3. Guarda el Markdown original en localStorage bajo una clave propia. Recupera el borrador al iniciar y captura errores de almacenamiento.

4. Exporta el texto fuente mediante un Blob de tipo text/markdown y una URL temporal. Libera la URL después de la descarga.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `markdown-live-editor/` y con el mismo entorno:

```bash
npx vite src --host 127.0.0.1
```

## Comprueba el resultado

Escribe # Notes, recarga y verifica que el título persista. La descarga debe conservar # y la vista previa debe descartar elementos de script.

**Caso de referencia** · `# Notes followed by a paragraph`

**Resultado esperado** · `The preview contains a heading and the exported source retains the # character.`

**Prueba adicional** · `Remove executable markup from preview and report unavailable storage.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
