# D54 · Entrenar una red pequeña para XOR

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/machine-learning-foundations/neural-network-mini
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Construye X de tamaño 4×2 con los pares binarios e y de tamaño 4×1 con valores 0, 1, 1, 0. Inicializa pesos pequeños aleatorios con semilla fija y sesgos a cero.

2. Usa cuatro neuronas ocultas con tanh y una salida sigmoide. Calcula H = tanh(X @ W1 + b1) y P = sigmoid(H @ W2 + b2).

3. Calcula entropía cruzada binaria protegiendo los logaritmos. Propaga dZ2 = (P − y)/4 y dZ1 = (dZ2 @ W2.T) multiplicado elemento a elemento por (1 − H²).

4. Forma los gradientes de pesos con H.T @ dZ2 y X.T @ dZ1. Suma cada dZ por filas para los sesgos. Calcula todo antes de actualizar y resta tasa por gradiente.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `neural-network-mini/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Prueba tasa 0,1 y un máximo de 10000 épocas. Registra la pérdida cada 100 pasos y compara las cuatro salidas con 0,5. Si no obtienes 0, 1, 1, 0 informa falta de convergencia.

**Caso de referencia** · `Binary pairs 00, 01, 10, 11`

**Resultado esperado** · `Target predictions at threshold 0.5 are 0, 1, 1, 0.`

**Prueba adicional** · `Report nonconvergence if the training budget runs out.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
