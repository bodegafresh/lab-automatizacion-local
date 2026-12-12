# Guion Detallado — Directo N1: Automatización de Gastos Bancarios con Gmail, Labels y Apps Script

**Duración objetivo:** 60–75 minutos  
**Stack de la demo:** Gmail (Filtros + Etiquetas) + Google Apps Script + Google Sheets  
**Cuenta de demostración:** Usar cuenta Gmail de pruebas con correos ficticios para proteger datos reales.

---

## Preparación Previa (5 minutos antes de prender OBS)

1. Abrir **Gmail de pruebas** con zoom al `125%`.
2. Tener listos 4 correos de prueba en la bandeja (3 con formato estándar y 1 con formato distinto).
3. Abrir una hoja de **Google Sheets** vacía llamada `Control_Gastos_Auto` con zoom al `125%`.
4. Abrir **Extensiones → Apps Script** en otra pestaña con letra grande (`Ctrl + +`).

---

## Bloque 1 (Min 00:00 – 08:00): Gancho Visual + Demostración del Resultado

* **En pantalla:** Pantalla dividida o alternando entre Gmail (correo con etiqueta `Auto-Banco/Por-Procesar`) y Google Sheets vacío.
* **Pausa de 1,5 s mirando al lente.**
* **Apertura exacta (0–3 s):**
  > *«¿Sigues anotando tus gastos del banco a mano en Excel? Mira cómo esta planilla se llena sola apenas llega el correo.»*
* **Desarrollo:**
  - Mostrar el correo marcado con `Auto-Banco/Por-Procesar`.
  - Presionar **Ejecutar** en Apps Script.
  - Volver a Google Sheets: mostrar la fila recién creada con fecha, comercio, monto y código de autorización.
  - Volver a Gmail: mostrar que el correo **ya no tiene** `Por-Procesar` y ahora tiene `Auto-Banco/Procesados`.
* **Cierre verbal (últimos 3 s):**
  > *«Si quieres armar este flujo desde cero sin pagar suscripciones ni dar tus claves del banco, sígueme que te muestro cada parte.»*
* **Pausa de 1,5 s.**

---

## Bloque 2 (Min 08:00 – 22:00): Arquitectura de Labels y Filtros en Gmail

* **En pantalla:** Configuración de Gmail → Etiquetas y Filtros.
* **Pausa de 1,5 s.**
* **Apertura exacta (0–3 s):**
  > *«El error número uno al automatizar Gmail es intentar leer toda tu bandeja. El secreto está en usar etiquetas como máquina de estados.»*
* **Paso a paso en vivo:**
  1. Crear etiqueta padre `Auto-Banco`.
  2. Crear subetiquetas:
     - `Auto-Banco/Por-Procesar` (cola de entrada).
     - `Auto-Banco/Procesados` (ya registrados en Sheets).
     - `Auto-Banco/Revision-Manual` (correos que cambiaron de formato).
  3. Crear el **Filtro de Gmail**:
     - Hacer clic en los controles de búsqueda avanzada de Gmail.
     - Filtrar por remitente (`notificaciones@bancodemo.cl`) o palabras clave (`Comprobante de compra`).
     - Hacer clic en **Crear filtro** → marcar **Aplicar la etiqueta:** `Auto-Banco/Por-Procesar` y **Aplicar también el filtro a las conversaciones que cumplen los criterios**.
* **Cierre verbal (últimos 3 s):**
  > *«Comenta BANCO si tú también tienes cientos de avisos de compra acumulados sin revisar en tu correo.»*
* **Pausa de 1,5 s.**

---

## Bloque 3 (Min 22:00 – 40:00): Cómo Funciona el Script (`apps_script/Code.gs`)

* **En pantalla:** Editor de Google Apps Script (`Code.gs`).
* **Pausa de 1,5 s.**
* **Apertura exacta (0–3 s):**
  > *«Así es como veinte líneas de código leen solo los correos pendientes, sacan el monto y cambian la etiqueta en Gmail.»*
* **Explicación por bloques del código:**
  1. `GmailApp.getUserLabelByName('Auto-Banco/Por-Procesar').getThreads()`: obtiene únicamente los hilos pendientes (rápido y sin consumir cuota innecesaria).
  2. Extracción con expresiones regulares (`Monto`, `Comercio`, `Fecha`, `Codigo de autorizacion`).
  3. Cálculo de huella única `SHA-256` (`Utilities.computeDigest`) para evitar filas repetidas.
  4. Cambio de estado atómico en Gmail:
     ```javascript
     thread.removeLabel(labelPendiente);
     thread.addLabel(labelProcesado);
     ```
* **Cierre verbal (últimos 3 s):**
  > *«¿Qué banco usas tú? Déjalo en los comentarios para mostrarte cómo adaptar la búsqueda de texto.»*
* **Pausa de 1,5 s.**

---

## Bloque 4 (Min 40:00 – 55:00): Prueba de Fuego (Duplicados y Formatos Nuevos)

* **En pantalla:** Gmail + Google Sheets (pestañas `Gastos` y `Revision`).
* **Pausa de 1,5 s.**
* **Apertura exacta (0–3 s):**
  > *«¿Qué pasa si te reenvían un correo o mañana tu banco cambia el texto del aviso? Así evitas que tu planilla se rompa.»*
* **Demostración en vivo:**
  1. Reenviar un aviso ya procesado y volverle a poner `Por-Procesar` → ejecutar script → mostrar en el registro de ejecución `[OMITIDO DUPLICADO]` y que Google Sheets **no** agrega una fila repetida.
  2. Probar un correo con texto diferente (`05_formato_nuevo_banco`) → ejecutar script → mostrar que pasa a `Auto-Banco/Revision-Manual` y aparece en la pestaña `Revision` sin ensuciar el total del mes.
* **Cierre verbal (últimos 3 s):**
  > *«En el siguiente directo vamos a cruzar esta planilla contra la cartola del banco. Sígueme para no perdértelo.»*
* **Pausa de 1,5 s.**

---

## Bloque 5 (Min 55:00 – 68:00): Automatización Total (Trigger) y Cierre Comercial

* **En pantalla:** Panel de **Activadores (Triggers)** en Apps Script.
* **Pausa de 1,5 s.**
* **Apertura exacta (0–3 s):**
  > *«Con este activador tu planilla trabaja sola cada quince minutos aunque apagues tu computador.»*
* **Demostración y cierre:**
  - Ir al reloj izquierdo (**Activadores**) → **Añadir activador** → `procesarCorreosBancarios` → **Según tiempo** → **Temporizador por minutos** → **Cada 15 minutos**.
  - Explicar cómo este mismo patrón (Filtros + Labels + Automatización) resuelve recepción de facturas, órdenes de compra y avisos en empresas reales a través de **NERQIA SpA**.
* **Cierre verbal (últimos 3 s):**
  > *«Si quieres automatizar las planillas o correos de tu negocio sin pagar licencias caras, revisa el enlace de mi perfil.»*
* **Pausa de 1,5 s.**
