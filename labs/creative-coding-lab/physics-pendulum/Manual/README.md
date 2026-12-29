# B13 · Comparar dos modelos de péndulo

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/creative-coding-lab/physics-pendulum
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Define longitud positiva L, gravedad g, ángulo inicial en radianes y velocidad angular cero. Usa un paso fijo pequeño independiente de la velocidad de dibujo.

2. Para el modelo lineal evalúa el ángulo inicial multiplicado por cos(√(g/L) × tiempo).

3. Para el modelo no lineal usa aceleración angular igual a −(g/L) × sen(ángulo). Actualiza velocidad y después ángulo con el mismo paso.

4. Dibuja ambas masas desde un pivote usando seno y coseno. Muestra la diferencia angular y reinicia ambos relojes cuando cambien los parámetros.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `physics-pendulum/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con ángulo y velocidad cero comprueba reposo durante 100 pasos. Compara 5° y 60° y vuelve a probar con la mitad del paso para separar error numérico de diferencia entre modelos.

**Caso de referencia** · `Zero starting angle and zero velocity`

**Resultado esperado** · `Both models remain at rest for 100 steps.`

**Prueba adicional** · `Reject nonpositive length.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
