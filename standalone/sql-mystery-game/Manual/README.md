# D31 · Resolver un misterio con consultas SQL

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd standalone/sql-mystery-game
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Abre una base de datos en memoria con sqlite3. Define readers(id, name) y checkouts(book, reader_id, borrowed_at) con horas de ancho fijo HH:MM.

2. Inserta a Ada con id 7 y a otra persona con id 8. Registra préstamos del libro B a las 10:00 y 12:00 respectivamente.

3. Empieza con SELECT sobre checkouts. Filtra por libro e intervalo de hora usando parámetros y observa el identificador devuelto.

4. Usa JOIN readers ON readers.id = checkouts.reader_id para revelar el nombre. Guarda la consulta final en src/solution.sql y separa las pistas del resultado.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `sql-mystery-game/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

De 09:00 a 11:00 debe aparecer Ada. Amplía hasta 12:30 y muestra los dos nombres sin imponer LIMIT 1.

**Caso de referencia** · `Reader 7 is Ada, book B was borrowed by 7 at 10:00 and by 8 at 12:00`

**Resultado esperado** · `A query for book B between 09:00 and 11:00 identifies Ada.`

**Prueba adicional** · `Two matching readers must appear as two leads.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
