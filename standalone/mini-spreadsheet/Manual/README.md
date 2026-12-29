# B05 · Construir una hoja de cálculo mínima

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/mini-spreadsheet
node --version
npm init -y
npm install -D vite typescript
```

Crea `src/index.html` y `src/main.ts`. En el HTML incluye `<script type="module" src="./main.ts"></script>`. Abre la página en la dirección local que indique la terminal.

## Construye el MVP

1. Crea una tabla editable con identificadores A1, B1 y C1. Guarda por separado el texto introducido y el resultado mostrado.

2. Acepta números o una expresión que empiece con = y contenga sumas de números o referencias válidas. Analiza los términos sin ejecutar texto como código.

3. Construye un mapa de dependencias y otro inverso. Al editar una celda retira las dependencias antiguas y registra las nuevas.

4. Evalúa las referencias recursivamente con un conjunto de celdas en visita y resultados memorizados por actualización. Si una celda reaparece en la ruta activa muestra un error de ciclo.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `mini-spreadsheet/` y con el mismo entorno:

```bash
npx vite src --host 127.0.0.1
```

## Comprueba el resultado

Con A1 igual a 2 y B1 igual a 3, escribe =A1+B1 en C1. Debe dar 5 y cambiar a 7 al sustituir A1 por 4. Prueba luego =C1 en A1.

**Caso de referencia** · `A1=2, B1=3, C1 contains =A1+B1`

**Resultado esperado** · `C1 shows 5 and updates to 7 when A1 changes to 4.`

**Prueba adicional** · `Flag circular references without hanging.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
