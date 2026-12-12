# Guion Detallado — Directo N1 (Optimizado para Clips Autónomos)

**Cuenta:** `@bodegafresh_dev` · **Empresa:** NERQIA SpA  
**Regla de grabación:** Cada bloque empieza con el **problema cotidiano**, muestra el **resultado visible en los primeros segundos** y recién después explica la ingeniería (Gmail Filters, Labels y Apps Script).

---

## Preparación de Pantalla (Antes de darle a Grabar)

1. **Ventana izquierda:** Gmail de pruebas con zoom al `135 %`, mostrando solo los correos ficticios de prueba.
2. **Ventana derecha:** Google Sheets (`Control_Gastos_Auto`) con zoom al `135 %` y **solo 4 columnas visibles** en pantalla: `Fecha`, `Comercio`, `Monto_CLP`, `Autorizacion` (las columnas técnicas como `ID_Unico` déjalas más a la derecha o ocultas para que en celular se lea gigante).
3. **Webcam OBS:** Fija en la esquina superior derecha o inferior izquierda, lejos de las filas 2–8 de Google Sheets y lejos del botón de ejecución.
4. **Regla de oro de audio/corte:** Antes de cada apertura haz **1,5 segundos de silencio** mirando al lente. Al terminar la frase de cierre haz otros **1,5 segundos de silencio** antes de mover el mouse o cambiar de escena.

---

## PARTE 1 · El correo crea una fila (Min 00:00 – 12:00)

* **Propósito del clip:** Abrir conversación en comentarios.
* **Escena:** Cámara a rostro -> cambio rápido a pantalla dividida (Gmail izquierda / Sheets derecha).
* **Apertura exacta (0–3 s):**
  > *«Si cada compra te llega por correo, ¿por qué sigues copiándola a Excel? Mira lo que pasa cuando llega esta compra de prueba.»*
* **Acción visual (Segundos 3–12, comprensible incluso sin audio):**
  - Señala con el cursor el correo ficticio en Gmail (`SUPERMERCADO JUMBO NUNOA · $34.890`) con la etiqueta `Auto-Banco/Por-Procesar`.
  - Ejecuta el flujo y apunta con el cursor a la fila 2 de Google Sheets en el instante en que aparece sola.
  - Señala cómo la etiqueta en Gmail cambia sola de `Por-Procesar` a `Procesados`.
* **Explicación técnica (Min 03:00 – 12:00):**
  - Ahora sí explica cómo creaste la etiqueta `Auto-Banco/Por-Procesar` y el filtro en Gmail para que el script nunca toque tus correos personales.
* **Cierre verbal (Últimos 3 s — Mira a cámara):**
  > *«La fila apareció sola apenas llegó el aviso. ¿Qué correo te gustaría dejar de copiar a mano?»*
* **Pausa de 1,5 s.**

---

## PARTE 2 · Un reenvío no duplica el gasto (Min 12:00 – 25:00)

* **Propósito del clip:** Ganar seguidores prometiendo la Parte 3.
* **Reinicio de contexto (NUNCA digas "como vimos antes"):**
* **Apertura exacta (0–3 s):**
  > *«Si reenvío este correo del banco, el gasto podría quedar registrado dos veces. ¿Crees que lo va a duplicar? Probemos qué pasa.»*
* **Acción visual (Prueba que puede fallar):**
  - Toma el correo reenviado (`Fwd: Comprobante de compra · $34.890`), ponle `Auto-Banco/Por-Procesar` y ejecuta.
  - Señala con el cursor la fila en Google Sheets: **sigue habiendo una sola fila** y en consola aparece `[OMITIDO DUPLICADO]`.
* **Explicación técnica:**
  - Muestra en el código (con letra gigante) cómo se genera la huella `SHA-256` combinando `autorizacion + fecha + monto`.
* **Cierre verbal (Últimos 3 s — Mira a cámara):**
  > *«Reenvié el correo y sigue habiendo una sola fila. El flujo reconoció que era el mismo movimiento. Sígueme si quieres ver cómo envío una alerta a Telegram cuando llega un cargo.»*
* **Pausa de 1,5 s.**

---

## PARTE 3 · Una alerta llega a Telegram (Min 25:00 – 38:00)

* **Propósito del clip:** Ganar seguidores prometiendo la Parte 4.
* **Apertura exacta (0–3 s):**
  > *«De nada sirve anotar gastos si te enteras a fin de mes. Mira cómo mi propio sistema me avisa por Telegram apenas entra un cargo.»*
* **Acción visual:**
  - Procesa un cargo nuevo (`CAFE STARBUCKS PROVIDENCIA · $4.500`).
  - Muestra la fila nueva en Sheets y la notificación llegando al instante en Telegram con el monto del gasto y el total acumulado del mes.
* **Explicación técnica:**
  - Muestra la función `enviarAlertaTelegram_()` en `Code.gs` (solo 10 líneas con `UrlFetchApp.fetch` usando `PropertiesService` para no exponer el token en pantalla).
* **Cierre verbal (Últimos 3 s — Mira a cámara):**
  > *«Así te enteras al segundo de cada movimiento sin entrar al banco. Sígueme, en el próximo video probamos qué pasa cuando el banco cambia el formato.»*
* **Pausa de 1,5 s.**

---

## PARTE 4 · El formato cambia y el flujo lo detecta (Min 38:00 – 52:00)

* **Propósito del clip:** Ganar seguidores prometiendo la Parte 5.
* **Apertura exacta (0–3 s):**
  > *«¿Qué pasa si mañana tu banco cambia el texto del correo? Probemos este aviso con formato distinto a ver si rompe la planilla.»*
* **Acción visual (Prueba de fallo controlado):**
  - Procesa el correo con formato nuevo (`FARMACIA AHUMADA · CLP 19.500`).
  - Muestra que la hoja `Gastos` **no** se ensucia con datos incompletos, mientras el correo pasa automáticamente a la etiqueta `Auto-Banco/Revision-Manual` y queda registrado en la pestaña `Revision`.
* **Explicación técnica:**
  - Explica la regla de ingeniería: ante ambigüedad, aislar para revisión humana antes que corromper el balance.
* **Cierre verbal (Últimos 3 s — Mira a cámara):**
  > *«El flujo detectó el cambio de formato y lo separó sin dañar los números. Sígueme para ver cómo queda el cierre del mes listo para revisar.»*
* **Pausa de 1,5 s.**

---

## PARTE 5 · El cierre del mes queda listo para revisar (Min 52:00 – 65:00)

* **Propósito del clip:** Atraer clientes B2B/pymes para **NERQIA SpA**.
* **Apertura exacta (0–3 s):**
  > *«Así pasamos de correos sueltos a tener el cierre del mes ordenado, sin duplicados y listo para revisar sin tocar una celda a mano.»*
* **Acción visual:**
  - Muestra el resumen final en Google Sheets con el total del mes calculado automáticamente, la cola `Revision` auditada y el activador (Trigger) programado cada 15 minutos.
* **Puente comercial natural:**
  - Explica cómo este mismo patrón (Gmail + Filtros + Labels + Sheets + Alertas) se adapta a órdenes de compra, facturas y cobranzas en pequeñas empresas.
* **Cierre verbal (Últimos 3 s — Mira a cámara):**
  > *«Si en tu pyme alguien pasa correos a planillas cada semana, cuéntame qué proceso es.»*
* **Pausa de 1,5 s.**
