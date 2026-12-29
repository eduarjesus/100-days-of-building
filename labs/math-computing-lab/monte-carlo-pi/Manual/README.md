# D16 · Estimar π contando puntos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/monte-carlo-pi
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Empieza con las cuatro esquinas del cuadrado unidad en un arreglo de dos columnas.

2. Marca los puntos donde x² + y² ≤ 1. La frontera cuenta como acierto. Multiplica la proporción de aciertos por cuatro.

3. Para la curva acumulada divide np.cumsum de los aciertos entre los índices del 1 al total y multiplica por cuatro. Evita calcular la media de una muestra vacía.

4. Genera lotes con np.random.default_rng(42). Dibuja las dos clases de puntos y la estimación acumulada junto a np.pi, actualizando una vez por lote.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `monte-carlo-pi/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Las cuatro esquinas dan tres aciertos y una estimación de 3. Repite con la misma semilla y compara las curvas.

**Caso de referencia** · `Points (0,0), (1,0), (0,1), (1,1)`

**Resultado esperado** · `Three hits give an estimate of 3 with the boundary included.`

**Prueba adicional** · `Do not divide by zero before the first sample.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
