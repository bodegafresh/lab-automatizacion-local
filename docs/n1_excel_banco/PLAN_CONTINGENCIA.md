# Plan de contingencia / rigor técnico

## Éxito mínimo

1. Correo ficticio creado **durante** la transmisión.
2. Parser con validación que extrae monto y comercio correctamente.
3. Evidencia en consola. Si no se alcanza CSV, el siguiente directo retoma desde ahí.

## No inventar resultados

Si falta OpenCode, modelo local o acceso a red, seguir desarrollando manualmente en Python. Si el parser falla, guardar el fallo y explicarlo. No ocultar errores de ejecución ni mostrar capturas anteriores fingiendo resultados en vivo.

## Escalado de complejidad

Solo pasar a CSV después de parsear; solo probar duplicados después de persistir; solo introducir OAuth en N3; solo conectar Telegram en N6. Nunca implementar todas las funcionalidades del viejo repositorio en N1.

## Seguridad y responsabilidad

- Usar correo ficticio y datos inventados.
- No mostrar token de Telegram ni credenciales Google.
- No presentar detección de fraude como capacidad garantizada.
- No cargar correos privados en servicios LLM; verificar que OpenCode esté en Ollama si el objetivo es IA local.
- Revisar todo comando propuesto por el agente antes de ejecutarlo.
