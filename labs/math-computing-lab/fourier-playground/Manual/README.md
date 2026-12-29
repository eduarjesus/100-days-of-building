# D19 · Reconstruir señales con Fourier

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/math-computing-lab/fourier-playground
python3 -m venv .venv
source .venv/bin/activate
python -m pip install numpy scipy matplotlib
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define fs = 100 y usa np.arange(100) / fs para obtener un segundo sin repetir el extremo final.

2. Genera una señal sintética con np.sin(2 * np.pi * 5 * t). Calcula scipy.fft.rfft y rfftfreq con intervalo 1/fs.

3. Ordena los índices por magnitud. Conserva la componente continua y añade una frecuencia no nula por paso respetando sus coeficientes complejos.

4. Usa irfft con la longitud original. Dibuja señal, espectro y reconstrucción y calcula el máximo error absoluto.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `fourier-playground/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Espera un pico de 5 Hz y error inferior a 0,000001. Con una señal constante comprueba que no se anuncie un pico secundario por ruido numérico.

**Caso de referencia** · `One second of a 5 Hz sine sampled at 100 Hz`

**Resultado esperado** · `The dominant positive frequency is 5 Hz and reconstruction matches within 0.000001.`

**Prueba adicional** · `Handle a constant signal without inventing a nonzero peak.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
