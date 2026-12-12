# Roadmap de Presentaciones Asociadas — Serie Automatización Local

Plan de episodios conectados para el canal **@bodegafresh_dev** y **NERQIA SpA**, diseñado para maximizar retención en clips verticales (`9:16`), continuidad de serie y conversión comercial.

## Cadena de Episodios

| Episodio | Título Hub (YouTube / Facebook) | Stack Técnico | Gancho Principal (Shorts/TikTok) | Puente Comercial (NERQIA SpA / Producto) |
| :--- | :--- | :--- | :--- | :--- |
| **N1 (Hoy)** | Tu Excel se llena solo cuando llega el correo del banco | Gmail Filtros + Labels + Google Apps Script + Sheets | *"¿Sigues anotando tus gastos a mano? Mira cómo se llena solo."* | Piloto de automatización de gastos/correos para pymes · Plantilla USD 9 |
| **N2** | ¿Cuadran tus gastos? Cruza tus alertas con la cartola bancaria | Google Sheets / Python + CSV | *"Por qué no te cuadra el mes: cruza alertas vs cartola en 10 segundos."* | Conciliación financiera ligera para pymes · Plantilla USD 12 |
| **N3** | Encuentra una boleta de Gmail en segundos y ordénala para fin de mes | Gmail Labels + Apps Script / Drive + Sheets | *"Deja de buscar boletas en tu correo a fin de mes."* | Gestión documental automática (DTE/boletas) · Guía + Script USD 9–15 |
| **N4** | Tu cuenta bancaria te avisa por Telegram si te pasas del presupuesto | Apps Script / Python + Telegram Bot API | *"Que tu propio sistema te frene antes de pasarte del presupuesto."* | Alertas operativas y de caja en tiempo real para negocios |
| **N5** | Migra tu automatización de Gmail a 100 % local con Python, SQLite y Ollama | Python (`imaplib`) + SQLite + Ollama (`qwen2.5:7b`) | *"Cómo sacar tus finanzas de la nube y correrlas 100 % en tu PC."* | Implementación local privada on-premise con IA (NERQIA SpA) |

## Reglas de Continuidad entre Directos
1. **Cada episodio cierra prometiendo el siguiente:** Al terminar N1, anuncia N2 (*"En el próximo directo cruzamos esta planilla contra la cartola del banco"*).
2. **Misma convención de etiquetas:** Mantener `Auto-Banco/Por-Procesar`, `Auto-Banco/Procesados` y `Auto-Banco/Revision-Manual` como estándar en toda la serie.
3. **Clips autónomos:** Cada corte vertical debe abrir con acción visible en el segundo `0:00` y cerrarse con una pregunta o palabra clave (`BANCO`, `CARTOLA`, `BOLETA`).
