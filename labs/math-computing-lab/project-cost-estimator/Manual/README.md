# B18 · Estimar costos con escenarios simulados

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/project-cost-estimator
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Para cada tarea define mínimo, valor más probable y máximo ficticios en la misma moneda. Rechaza cualquier fila que no mantenga ese orden.

2. Inicializa np.random.default_rng(42) y un vector de 10000 totales en cero. Usa una muestra por tarea y escenario.

3. Cuando mínimo y máximo sean iguales suma el valor fijo. Para los demás usa rng.triangular con los tres parámetros y suma el vector resultante a los totales.

4. Calcula np.percentile de los totales para 50 y 90. Explica que sumar percentiles individuales no equivale a obtener el percentil del total. Registra la semilla y el supuesto de independencia.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `project-cost-estimator/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Con costos fijos 30 y 70 todos los totales deben ser 100. Cambia uno por un intervalo y comprueba que el percentil 90 no quede por debajo de la mediana.

**Caso de referencia** · `Two fixed tasks costing 30 and 70`

**Resultado esperado** · `All runs total 100 and both percentiles equal 100.`

**Prueba adicional** · `Handle fixed bounds separately and reject a mode outside the range.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
