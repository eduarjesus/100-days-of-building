# D28 · Guardar notas sin conexión

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/offline-notebook
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea una interfaz para título, contenido y lista. Abre IndexedDB con versión 1 y crea el almacén notes con identificador autoincremental en onupgradeneeded.

2. Implementa lectura con getAll, creación con add y edición con put manteniendo el identificador. Muestra «Guardado» solo en transaction.oncomplete.

3. Crea src/sw.js junto a index.html. En install guarda en caché la página, el script y los estilos locales. En fetch atiende los GET del propio origen desde caché cuando estén disponibles.

4. Registra el service worker desde la página en localhost. Recarga en línea una vez tras activarlo y distingue errores de caché de errores de escritura.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `offline-notebook/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Guarda Coffee, activa el modo sin conexión y recarga. Edita y vuelve a abrir la nota. Simula una transacción abortada y revisa que no se indique éxito.

**Caso de referencia** · `Save a note called Coffee, disconnect and reload`

**Resultado esperado** · `The note remains readable and editable offline.`

**Prueba adicional** · `Report failed writes without displaying a saved indicator.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
