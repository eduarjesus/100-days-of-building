# D45 · Separar aportes e intereses acumulados

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/data-and-business/compound-interest-lab
node --version
npm init -y
npm install -D vite
npm install chart.js
```

Crea `src/index.html` y `src/main.js`. En el HTML incluye `<script type="module" src="./main.js"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Importa Chart desde chart.js/auto. Prepara campos para saldo inicial, tasa por periodo, depósito y cantidad de periodos. Crea un canvas.

2. Guarda una fila inicial en el periodo cero. Convierte el porcentaje a decimal una sola vez.

3. En cada vuelta multiplica el saldo por uno más la tasa y después agrega el depósito. Calcula el aporte total como inicial más depósitos realizados.

4. Grafica aportes y ganancias por separado, restando aportes del saldo para obtener la ganancia. Actualiza el mismo gráfico al cambiar los controles.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `compound-interest-lab/` y con el mismo entorno:

```bash
npx vite src --host 127.0.0.1
```

## Comprueba el resultado

Con 100 iniciales, 10 % y 10 al final de cada periodo espera 120 y 142. Tras dos periodos se aportaron 120 y se ganaron 22. Repite a tasa cero.

**Caso de referencia** · `Initial 100, rate 10% per period, deposit 10 for two periods`

**Resultado esperado** · `Final value is 142 with 120 contributed and 22 earned.`

**Prueba adicional** · `A zero rate produces contributions only.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
