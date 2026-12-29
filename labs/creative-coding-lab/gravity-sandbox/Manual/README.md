# D57 · Simular dos cuerpos con gravedad

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/creative-coding-lab/gravity-sandbox
python3 --version
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Define dos masas positivas en posiciones opuestas con velocidad inicial cero. Usa unidades de simulación y una constante G igual a uno.

2. Calcula el vector de separación y la distancia al cuadrado. Si las posiciones coinciden pausa la simulación. Para las demás aplica al vector el factor G por ambas masas dividido entre distancia al cubo.

3. Aplica fuerzas iguales y opuestas y divide cada fuerza por su masa para obtener aceleración. Calcula ambas antes de cambiar posiciones.

4. Con un paso fijo pequeño actualiza primero velocidades y después posiciones. Separa ese paso del dibujo en Canvas y añade pausa y reinicio.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `gravity-sandbox/` y con el mismo entorno:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory src
```

Abre `http://127.0.0.1:8000/` en el navegador. Detén el servidor con Ctrl+C al terminar.

## Comprueba el resultado

Con masas iguales verifica velocidades opuestas hacia el centro y momento total cercano a cero. Reduce a la mitad el paso y compara la trayectoria en el mismo tiempo simulado.

**Caso de referencia** · `Two equal stationary masses at opposite positions`

**Resultado esperado** · `After one step velocities point inward and total momentum stays near zero.`

**Prueba adicional** · `Avoid division by zero for coincident positions.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
