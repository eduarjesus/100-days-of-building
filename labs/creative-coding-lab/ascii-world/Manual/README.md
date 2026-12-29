# D59 · Traducir brillo a caracteres

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/creative-coding-lab/ascii-world
python3 -m venv .venv
source .venv/bin/activate
python -m pip install Pillow
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Crea con PIL.Image una imagen de prueba en modo L de 3×1 con intensidades 0, 128 y 255. Para otras imágenes usa convert("L").

2. Elige una rampa de oscuro a claro, por ejemplo @+. y rechaza una cadena vacía.

3. Ajusta el ancho elegido y calcula el alto en proporción con un factor para la forma de los caracteres. Conserva al menos una fila.

4. Para cada píxel usa round(intensidad / 255 * (longitud − 1)) como índice. Une caracteres por fila y filas con salto de línea.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `ascii-world/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Mantén la muestra a tamaño original y espera los tres caracteres @+. en ese orden. Invierte la rampa para verificar la orientación del brillo.

**Caso de referencia** · `One row of black, mid-gray and white pixels with ramp @+.`

**Resultado esperado** · `At original width the row is @+.`

**Prueba adicional** · `Reject an empty ramp.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
