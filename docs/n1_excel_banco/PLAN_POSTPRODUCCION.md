# Plan de postproducción — BodegaFresh Dev N1 → AI Local Clipping

## Principio

El original es la evidencia. Una grabación de 115 min no tiene por qué producir ocho clips y la edición automática no garantiza quitar silencios o hacer cortes útiles. La curaduría humana valida los resultados. **No alteres el original.**

## Etapa 0 · Identificación de material

1. Finalizar OBS y conservar `grabacion_n1.mkv` original en lugar privado.
2. Revisar duración y pistas con `ffprobe` (ver `COMANDOS_CLIPPING.md`).
3. Guardar una copia original y anotar hora de inicio real; nunca compartir correos privados, tokens o ventanas de autenticación.
4. Si hay varias tomas, cada archivo tiene cronología propia; no sumar silenciosamente timestamps entre grabaciones.
5. Rellenar `PLANTILLA_MARCAS_CLIPS.csv` a partir del reproductor y consultar si la primera y última sílaba son completas.

## Etapa 1 · Primera extracción (recomendada)

**Fuente original, estilo educar**, clip 25–55 s, máximo 8. Generar en carpeta `clips-n1-original` con manifiesto. Leer avisos de Ollama, cuadros ilegibles, cortes de frases, rótulos y subtítulos. Una carpeta MP4 terminada no implica que todos los clips estén listos para publicar.

## Etapa 2 · Revisión del encuadre

- Código/terminal ilegible: preferir en la grabación zoom real antes de esperar que el editor lo arregle. Para postproducción probar `--framing fit --diagram-zoom auto --split-webcam auto` en una salida alternativa y **comparar**; `fit` evita recorte, a costa de escala.
- Fuente con voz limpia: `--audio-mode studio` puede conservar mejor la naturalidad. `--viral-fx on` es un recurso, no obligación; si oculta terminal, probar `off` en salida aparte.
- Verifica los MP4 en un teléfono real y el SRT: especialmente `Ollama`, `OpenCode`, `CSV`, montos y fechas. El pulido de subtítulos puede corregir términos, pero podría equivocarse.
- Evita publicar un hook sensacionalista si la prueba no fue concluyente.

## Etapa 3 · Editar video largo: opcional B10

El flujo documentado en `ai-local-clipping-` permite `--source-edit only`, `--source-edit review`, comparar/aprobar y extraer desde `--clip-source edited`. **Primero original** para referencia de timestamps. Una sesión B10 conserva origen/versions, pero con cambios en timeline no mezcles URLs con `t=...` del original y los tiempos editados. El perfil `conservative` es punto de partida para preservar argumentos y errores reales; confirmar continuidad y audio en informe HTML antes de aprobar.

## Etapa 4 · Calidad y clasificación

Score humano 0–2 por eje (máximo 12):
- Gancho inequívoco primeros 3 s.
- Entendible sin ver el directo.
- Prueba/resultados comprobables.
- Texto/pantalla legible en móvil.
- Audio/primer y último fonema completos.
- CTA coherente y sin promesas falsas.

0–7 = descartar o reeditar; 8–9 = revisar manual; 10–12 = candidato publicable. **Cualquier secreto visible o afirmación falsa implica descarte independientemente del score.**

## Etapa 5 · Distribución

No programar publicación hasta aprobar el clip. Separar objetivo por plataforma: TikTok/Shorts/Reels para descubrimiento; video largo para profundidad; repo para reproducibilidad; contacto profesional para necesidades B2B reales. La CTA cambia por clip y no garantiza alcance. Inicia con los resultados (C4, C5) si realmente salieron. Anotar versión de MP4, publicación y fecha/hora para comparar. B09 puede importar `clips.json` y métricas manuales; no inferir retención si la plataforma no la expone.

## Diagnóstico cuando los clips no representan lo grabado

1. Ver la transcripción y buscar la frase exacta del candidato. Si no existe, no esperes que el selector la encuentre.
2. Verificar que el tramo seleccionado empieza antes de la frase inicial y termina tras el cierre verbal.
3. Confirmar pista de audio y ruido, y que Whisper transcribió correctamente términos técnicos.
4. Leer `clips.json` y `*.run.json` para advertencias, límites o recuperación heurística (`FALLBACK_CALIDAD` / `RESULTADO_DEGRADADO`).
5. Volver a procesar desde el original con `--resume` o forzar una etapa pertinente si realmente cambió el modelo o la configuración (ver ayuda de CLI).
6. Si sigue sin producir un clip correcto, hacer un corte manual a partir de los tiempos observados, sin inventar resultado.
