# Escaleta de Grabación — Directo N1 (60–75 minutos)

**Título YouTube / Facebook:**
`Tu Excel se llena solo cuando llega el correo del banco (Gmail + Apps Script sin pagar apps) | Directo`

## Reglas antes de grabar en OBS
1. **Segundo 0:00 con acción visible:** Abre primero Google Sheets y Gmail de pruebas con zoom grande (`Ctrl + +` dos o tres veces), no una lámina estática.
2. **Cuenta de pruebas:** Usa una cuenta secundaria o correos de prueba etiquetados para no exponer datos bancarios reales en pantalla.
3. **Pausas limpias para `ai-local-clipping`:** Deja **1,5 segundos de silencio** antes de cada apertura y **1,5 segundos de silencio** después de cada cierre verbal.

## Bloques de grabación

| Minuto | Bloque | Apertura (0–3 s) | Acción en pantalla | Cierre verbal (últimos 3 s) |
| :--- | :--- | :--- | :--- | :--- |
| **00–08** | Gancho + Antes/Después | «¿Sigues anotando tus gastos del banco a mano? Mira cómo se llena solo.» | Ejecuta `procesarCorreosBancarios()` en Apps Script y muestra la fila apareciendo en Google Sheets y cambiando el label en Gmail. | «Si quieres armar este flujo desde cero sin pagar suscripciones, sígueme que te muestro cada parte.» |
| **08–22** | Filtros y Labels en Gmail | «El secreto para automatizar tu correo sin tocar lo personal son los filtros con etiquetas.» | Crea `Auto-Banco/Por-Procesar`, `Procesados` y `Revision-Manual` y arma el filtro en vivo. | «Comenta BANCO si tú también tienes cientos de avisos sin revisar en tu correo.» |
| **22–40** | Código Apps Script + Cambio de Labels | «Así es como Google Sheets lee solo los correos etiquetados y actualiza su estado.» | Recorre `apps_script/Code.gs` mostrando lectura por label, extracción regex y `removeLabel` / `addLabel`. | «¿Qué banco usas tú? Déjalo abajo para mostrarte cómo adaptar el filtro.» |
| **40–55** | Duplicados + Formatos Nuevos | «¿Qué pasa si te reenvían un correo o el banco cambia el texto? Así evitas que se rompa.» | Prueba un correo duplicado (bloqueado por SHA-256) y uno con formato distinto (movido a `Revision-Manual`). | «En el siguiente video cruzamos esta tabla con la cartola bancaria. Sígueme para no perdértelo.» |
| **55–68** | Trigger cada 15 min + Puente NERQIA | «Con este activador tu planilla trabaja sola las 24 horas aunque apagues el computador.» | Configura el Trigger cada 15 minutos y explica cómo implementas flujos a medida en NERQIA SpA. | «Si quieres automatizar las planillas o correos de tu negocio, revisa el enlace de mi perfil.» |
