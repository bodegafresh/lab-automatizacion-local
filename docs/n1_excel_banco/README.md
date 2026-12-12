# N1 · Tu Excel se llena solo cuando llega el correo del banco

Material completo del Directo N1:
- `slides.md`: Presentación en formato Slidev (7 láminas).
- `GUIA_DIRECTO.md`: Escaleta resumida con tiempos, aperturas y cierres.
- `GUION_DETALLADO_N1.md`: Guion paso a paso con configuración de filtros en Gmail, etiquetas de estado y código Apps Script.
- `apps_script/Code.gs`: Script listo para pegar en Google Sheets (`Extensiones -> Apps Script`).
- `demo_python/`: Versión local de referencia con archivos `.eml` ficticios y deduplicación `SHA-256`.

## Configuración rápida en Gmail (Antes de correr `Code.gs`)

1. Crea estas 3 etiquetas en Gmail:
   - `Auto-Banco/Por-Procesar`
   - `Auto-Banco/Procesados`
   - `Auto-Banco/Revision-Manual`
2. Crea un filtro en Gmail para los avisos de compra de tu banco:
   - **De / Contiene:** remitente o asunto de notificación de compra.
   - **Acción:** Aplicar la etiqueta `Auto-Banco/Por-Procesar` (y opcionalmente *Omitir Recibidos* o *Marcar como leído*).
3. Abre una hoja de Google Sheets nueva, ve a **Extensiones → Apps Script**, pega el contenido de `apps_script/Code.gs`, guarda y ejecuta `procesarCorreosBancarios()`.
