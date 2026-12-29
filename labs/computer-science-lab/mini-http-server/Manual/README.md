# B02 · Servir dos recursos por HTTP local

[Proyecto](../README.md) · [Especificación](../docs/Brief.md) · [Ejemplo](../examples/case.json) · [Pruebas](../tests/Acceptance.md)

## Prepara el entorno

Desde `100-days-of-building/`, ejecuta una vez en macOS o Linux:

```bash
cd labs/computer-science-lab/mini-http-server
python3 -m venv .venv
source .venv/bin/activate
```

Crea `src/main.py` con una función por operación. Llama a la demostración desde el bloque `if __name__ == "__main__":`.

## Construye el MVP

1. Define un diccionario de rutas fijas con /hello asociado a los bytes de hello y otra ruta de prueba. No uses la ruta recibida como nombre de archivo.

2. Abre un socket TCP en 127.0.0.1 y puerto 8081. Usa listen y accept con un bloque de cierre por conexión y tiempo de espera.

3. Lee por bloques hasta el final de cabeceras CRLF doble con un máximo de 8192 bytes. Valida la línea inicial, limita a GET y rechaza las solicitudes no admitidas.

4. Genera una línea de estado, Content-Type, Content-Length en bytes y Connection: close. Separa las cabeceras del cuerpo con dos CRLF y envía mediante sendall.

## Ejecuta tu implementación

Cuando hayas creado los archivos, desde `mini-http-server/` y con el mismo entorno:

```bash
python src/main.py
```

## Comprueba el resultado

Desde otra terminal usa curl -i http://127.0.0.1:8081/hello y espera 200 con cinco bytes. Comprueba 404 en /missing y detén el servidor con Ctrl+C.

**Caso de referencia** · `GET /hello returns hello`

**Resultado esperado** · `Status 200 and content length 5 match the response body.`

**Prueba adicional** · `Return 404 for any unknown resource without reading arbitrary paths.`

## Cierra la sesión

Anota el resultado real en [la lista de pruebas](../tests/Acceptance.md). Explica en [la ficha](../docs/Brief.md) qué cambiarías si falla el caso límite. Solo marca la tarea como terminada después de reproducirla desde cero.
