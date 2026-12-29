# D20 · Comparar Newton y bisección

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/root-finder-lab
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define f(x) = x² − 2 y su derivada 2x. Usa una tolerancia de 0,000001 y un máximo de 100 iteraciones.

2. En bisección acepta una raíz en los extremos. Si no la hay exige signos opuestos y conserva en cada vuelta el subintervalo que encierra la raíz.

3. En Newton calcula x siguiente como x − f(x)/f′(x). Antes de dividir comprueba que la derivada no esté cerca de cero.

4. Registra iteración, aproximación y residuo absoluto. Distingue haber alcanzado la tolerancia de agotar el límite.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `root-finder-lab/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Usa [1,2] y 1,5 como inicio de Newton. Ambos deben aproximar 1,414214. Ensaya Newton en cero y comprueba una salida controlada.

**Caso de referencia** · `x² − 2 on [1, 2], Newton starts at 1.5`

**Resultado esperado** · `Both approximate 1.414214 within 0.00001.`

**Prueba adicional** · `Stop Newton safely when the derivative is zero.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
