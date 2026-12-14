# Roadmap — Laboratorio de Automatización Local

## Propósito

Serie educativa de construcción pública e incremental. Cada episodio puede durar 60–120+ minutos; el alcance real depende de lo que se logre probar en vivo. No son demostraciones falsas ni una maratón para terminar seis proyectos. Cada sesión deja un incremento público, una decisión técnica y una nueva pregunta de la audiencia. No se promete monetización ni crecimiento garantizado.

| Sesión | Pregunta central | Entregable mínimo en vivo | Stack | Aprendizaje | Posible puente profesional |
|---|---|---|---|---|---|
| **N1** | ¿Podemos convertir un correo en un gasto sin copiarlo a mano? | Parser de un correo ficticio, transacción validada, salida CSV, prueba duplicados | Python stdlib, Ollama, OpenCode | Descubrimiento, MVP, validación | Diagnóstico de tareas repetitivas |
| **N2** | ¿Cómo soportar distintos formatos/bancos sin romper lo anterior? | Extractores independientes, errores a revisión, pruebas de regresión | Python, unittest | Estrategia, normalización, extensibilidad | Automatizar procesos heterogéneos |
| **N3** | ¿Cómo conectamos Gmail con seguridad? | Adaptador Gmail OAuth autorizado, mínimo alcance, salida a repositorio | Gmail API, Python | Permisos y privacidad | Automatización responsable |
| **N4** | ¿Cuadran correo y cartola bancaria? | SQLite, importación CSV de cartola, diferencias auditables | Python, SQLite, CSV | Idempotencia, conciliación | Auditoría ligera y conciliación |
| **N5** | ¿Puede ayudarnos IA local a revisar movimientos? | Reglas deterministas y un modelo local como sugeridor, siempre con validación humana | Ollama, Python | Riesgos LLM, privacidad y evaluación | Análisis asistido |
| **N6** | ¿Cómo convertir un script en herramienta confiable? | Notificaciones, métricas, scheduling, logs, empaquetado | Python, Telegram, Docker opcional | Operación y observabilidad | Pilotos para pymes |

## Referencia conceptual

El repositorio [`gmail-transaction-extractor`](https://github.com/bodegafresh/gmail-transaction-extractor) ya propone extractores BCI/Edwards, entidad de transacción, repositorio y notificaciones. Este laboratorio será una **implementación nueva y simplificada**, con progresión pedagógica. Los ejemplos de la serie no aseguran soporte bancario general sin fixtures, consentimiento y pruebas suficientes.

## Mapa de evolución del producto

```text
N1 Archivo .eml ficticio → parser → CSV
          ↓
N2 Múltiples formatos y reglas de revisión
          ↓
N3 Conector Gmail (OAuth, permisos mínimos)
          ↓
N4 SQLite + conciliación contra cartolas
          ↓
N5 Asistencia IA local para clasificación/explicaciones
          ↓
N6 Notificaciones + métricas + empaquetado + piloto
```

## Reglas audiovisuales transversales

- Video largo: portada con nombre e identidad, bienvenida, descubrimiento, arquitectura, implementación y cierre.
- Clips: comienzan en una pregunta o evidencia, **no** con la portada. Crear oportunidades de corte naturales sin forzar un resultado.
- Clips independientes: explicar qué se ve y qué limitación tiene. Nunca prometer "al instante" una tarea por lotes.
- Documentar intentos fallidos y soluciones. Si un capítulo no alcanza el objetivo, decir qué se validó y qué queda pendiente.
- Evitar publicar correos reales, credenciales, cartolas, tokens, chats o claves en los videos y GitHub.
