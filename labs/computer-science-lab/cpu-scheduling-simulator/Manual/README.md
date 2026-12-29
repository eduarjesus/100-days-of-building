# B03 · Comparar tres planificadores de CPU

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/cpu-scheduling-simulator
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Representa cada proceso por identificador, instante de llegada, duración y tiempo restante. Duplica la entrada para cada estrategia.

2. Para FIFO atiende por llegada y orden original. Para SJF sin interrupciones elige entre los disponibles el de menor duración hasta terminarlo.

3. Para round robin usa una cola y quantum positivo. Ejecuta el mínimo entre quantum y tiempo restante. Incorpora nuevas llegadas antes de reencolar al proceso incompleto.

4. Si no hay procesos listos avanza a la próxima llegada. Guarda segmentos con inicio y fin y dibújalos en una escala común. Calcula espera como fin menos llegada menos duración.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `cpu-scheduling-simulator/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con A de 5 y B de 2 desde cero, FIFO acaba A en 5, SJF acaba B en 2 y round robin de quantum 1 acaba B en 4.

**Caso de referencia** · `A needs 5 ticks and B needs 2, both arrive at zero in A,B order`

**Resultado esperado** · `FIFO finishes A at 5 and SJF finishes B at 2. Round robin with quantum 1 finishes B at 4.`

**Prueba adicional** · `Skip idle time correctly before the first arrival.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
