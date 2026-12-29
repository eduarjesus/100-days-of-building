# D18 · Comparar frecuencias de dos dados

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/probability-simulator
python3 -m venv .venv
source .venv/bin/activate
python -m pip install matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Enumera con itertools.product las 36 parejas ordenadas de caras de 1 a 6. Cuenta cada suma con Counter.

2. Divide cada cuenta por 36 y reserva las once categorías de 2 a 12 aunque estén vacías.

3. Simula dos tiradas independientes por ensayo con un generador de semilla fija. Acumula frecuencias relativas para 10, 100 y 10000 ensayos.

4. Dibuja barras observadas junto a las teóricas, usando el mismo orden y escala.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `probability-simulator/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Verifica seis parejas de suma 7 y una de suma 2. Comprueba que la distribución exacta suma uno dentro de la tolerancia numérica.

**Caso de referencia** · `Enumerate all 36 ordered outcomes`

**Resultado esperado** · `Six outcomes sum to 7 and one sums to 2.`

**Prueba adicional** · `Keep bins with zero observations visible.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
