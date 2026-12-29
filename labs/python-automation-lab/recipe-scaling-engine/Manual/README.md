# B17 · Ajustar una receta con fracciones exactas

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/python-automation-lab/recipe-scaling-engine
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Representa cada ingrediente con cantidad como texto, unidad y nombre. Para la primera prueba usa 3/4 de taza y cuatro porciones originales.

2. Exige porciones enteras positivas. Construye Fraction(destino, origen) y convierte cada cantidad directamente con Fraction desde el texto.

3. Multiplica cada cantidad por el factor sin pasar por float. Conserva la unidad original y deja aparte ingredientes sin cantidad precisa.

4. Para presentar números mixtos usa divmod del numerador entre denominador. Omite el entero cuando sea cero y la fracción cuando el resto sea cero.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `recipe-scaling-engine/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Al pasar de cuatro a seis porciones espera 9/8, mostrado como 1 1/8 tazas. Vuelve a cuatro y comprueba que recuperas 3/4.

**Caso de referencia** · `3/4 cup for four servings scaled to six`

**Resultado esperado** · `Display 1 1/8 cups.`

**Prueba adicional** · `Reject zero starting servings and avoid mass to volume conversions without density.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
