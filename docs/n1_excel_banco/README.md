# N1 · De correos a gastos organizados

Directo **desde cero**, con portada profesional y descubrimiento público: Python + Ollama + OpenCode. Al final se busca generar un `.eml` de prueba, leerlo, validar, guardar CSV y demostrar idempotencia. La conexión real a Gmail y la automatización multibanco no son parte del alcance de hoy.

Leer en este orden:

1. `GUION_DETALLADO_N1.md` (texto hablado, escenas, momentos de decisión y contingencias).
2. `slides.md` (portada y mapa para apoyar, no interrumpir el código).
3. `../../COMANDOS.md` (comandos para ejecutar en vivo).
4. `prompts/01_DESCUBRIMIENTO.md` hasta `04_PRUEBAS_Y_REVISION.md`.
5. `GUIA_IMPLEMENTACION_MANUAL.md` y `PLAN_CONTINGENCIA.md`.
6. `GUIA_DIRECTO.md` (postproducción, clips y monetización).

No hay código preconstruido en `live_workspace/`. Existe un ejemplo de código Apps Script de versiones anteriores en el repositorio; **no se usa** en este directo y se mantiene sin modificar para conservar historial.


## Guion N1 v3 y uso con AI Local Clipping

El inicio conserva portada, Marco Cerda Veas, redes y bienvenida. Ver `GUION_DETALLADO_N1.md` para cada bloque con tiempos relativos, entradas/salidas de cámara, pausas y frases alternativas según el resultado real. `MAPA_DE_CLIPS.md` prioriza ocho candidatos sin asegurar que todos se obtendrán. `COMANDOS_CLIPPING.md` y `PLAN_POSTPRODUCCION.md` explican cómo usar el pipeline externo `ai-local-clipping-` sin editarlo. `PLANTILLA_MARCAS_CLIPS.csv` se llena únicamente después del directo.
