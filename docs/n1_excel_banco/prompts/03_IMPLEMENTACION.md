# Prompt 03 — Implementar el MVP, iterando en pantalla

Vamos a implementar solo una mejora por vez en `live_workspace/`. No toques `slides.md`, guiones, archivos fuera de `live_workspace/`, ni hagas commits.

Etapa 1: crea `samples/compra.eml` con contenido inequívocamente ficticio, y un parser estándar Python para extraer `Fecha: DD/MM/YYYY`, `Comercio: ...`, `Monto: $12.345`, `Autorizacion: ...` desde cuerpo de texto; validar campos, fechas y monto entero positivo. `email`/`re`/`datetime` de biblioteca estándar. Devuelve un diccionario normalizado. No inventes valores cuando no encuentre un campo.

Etapa 2 (tras mi aprobación): CLI `python src/main.py samples/compra.eml --output out/movimientos.csv`, crea directorio de salida, escribe CSV UTF-8 con encabezados y no repite la misma autorización+fecha+monto. Debe ser idempotente en reejecuciones y mostrar estado agregado/duplicado/error. Evita vulnerabilidad CSV/Spreadsheet formula injection ante valores que comiencen con =, +, -, @. Explica límites del deduplicador.

Etapa 3 (tras mi aprobación): pruebas de parser válido, inválido, duplicado, cambio de formato. Solo pruebas con datos ficticios. Muestra diff y comandos de prueba; no ejecuta destructivos. Sin Gmail real, sin Telegram, sin Ollama integrado al procesamiento de transacciones, sin frameworks ni base de datos por ahora.
