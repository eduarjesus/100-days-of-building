# D26 · Calcular horarios comunes entre zonas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/web-experiments/timezone-overlap
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Recibe una fecha y dos zonas IANA. Empieza con America/Panama y America/New_York y jornadas de 09 a 17 con fin excluido.

2. Crea un Intl.DateTimeFormat por zona con fecha, hora, minuto y hourCycle h23. Usa formatToParts para obtener campos numéricos.

3. Recorre instantes UTC por minuto desde un día antes hasta un día después de la fecha completa. Conserva los instantes cuya fecha y jornada local sean válidas en ambas zonas.

4. Agrupa los minutos consecutivos. Convierte el inicio y el instante posterior al último minuto a cada zona. Muestra un estado vacío si no hay coincidencia.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `timezone-overlap/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Para 2026-07-15 comprueba 09–16 en Panamá y 10–17 en Nueva York. Repite en enero para observar el cambio estacional.

**Caso de referencia** · `09–17 in Panama and New York on 2026-07-15`

**Resultado esperado** · `Shared time is 09–16 in Panama and 10–17 in New York.`

**Prueba adicional** · `Show an explicit empty state for disjoint intervals.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
