# B08 · Aproximar imágenes con valores singulares

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/image-compression-lab
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Comienza con una matriz de intensidades de dos filas [1,2] y [2,4]. Convierte a flotantes antes de operar.

2. Aplica np.linalg.svd con full_matrices=False para obtener U, s y Vt. Valida k entre 1 y el mínimo de las dimensiones.

3. Reconstruye con (U[:, :k] * s[:k]) @ Vt[:k, :]. Mide el error con np.linalg.norm antes de redondear intensidades.

4. Para una imagen gris compara original y aproximación con idéntica escala. Grafica error según k y compara k por (alto + ancho + 1) valores con el tamaño original.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `image-compression-lab/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

El ejemplo de rango uno debe reconstruirse con k = 1 y error inferior a 0,000001. Rechaza k = 3 en esa matriz.

**Caso de referencia** · `Matrix [[1,2],[2,4]] using rank 1`

**Resultado esperado** · `The reconstruction matches the original within 0.000001.`

**Prueba adicional** · `Reject a rank above the smaller dimension.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
