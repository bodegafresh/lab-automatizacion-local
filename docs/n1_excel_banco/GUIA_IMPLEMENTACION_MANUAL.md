# Si OpenCode falla: implementar manualmente en pantalla

No hay código entregado para copiar: este documento es un **mapa de pasos para escribir en cámara**, deliberadamente sin solución completa.

1. Crear un correo ficticio `.eml` en `samples/`: asunto «Compra de prueba», cuerpo con `Fecha: 14/12/2026 10:30`, `Comercio: LIBRERIA DEMO`, `Monto: $12.345`, `Autorizacion: DEMO-0001`. Advertir que es ilustrativo y no equivale a un banco real.
2. Crear `src/parser.py`. Usar `email` (`BytesParser` si hace falta), `re`, `datetime`, validaciones y retorno estructurado. Si no hay match, lanzar excepción controlada; jamás persistir cifras inventadas.
3. Crear `src/main.py` con `argparse`, `csv`, `pathlib`, hashing de ID y registro idempotente. Comparar contra IDs presentes en CSV. Cuidar CSV injection para campos de texto.
4. Escribir `tests/test_parser.py` con `unittest`: caso válido, faltan campos, monto inválido, dos pasadas sin repetir.
5. Mostrar la prueba, el error esperado, el ajuste y el resultado posterior. No ocultar excepciones; explicarlas.
6. Al cierre: describir la integración futura con Gmail OAuth, parsers por banco, SQLite, Ollama para análisis auxiliar y notificaciones.

## Reglas de seguridad para el directo

- Usar cuenta de pruebas o SOLO archivos ficticios. No abrir tu Gmail personal ni compartir correos bancarios reales.
- No mostrar tokens, cookies, credenciales, códigos OAuth ni enlaces con secretos.
- No inventar transferencias ni reclamar detección de fraude: las anomalías se tratarán como señales para revisión humana.
- No utilizar un LLM para generar directamente cifras contables sin validación determinista.
