# D51 · Ajustar una recta desde sus fundamentos

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/linear-regression-from-scratch
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Convierte las coordenadas en dos vectores flotantes de igual longitud con al menos dos pares. Calcula sus medias.

2. Centra ambos vectores restando sus medias. Obtén el denominador sumando los cuadrados de x centrado. Si es cero detén el ajuste.

3. Calcula la pendiente como suma de productos centrados dividida por el denominador. Para la ordenada resta pendiente por media de x a la media de y.

4. Genera predicciones y residuos observados menos predichos. Informa el error cuadrático medio sin usar un estimador externo.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `linear-regression-from-scratch/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Ajusta (1,3), (2,5), (3,7). Espera pendiente 2, ordenada 1 y valor 9 para x = 4. Prueba también tres valores idénticos de x.

**Caso de referencia** · `Points (1,3), (2,5), (3,7)`

**Resultado esperado** · `Slope 2 and intercept 1 predict 9 for x = 4.`

**Prueba adicional** · `Detect a constant input feature before division.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
