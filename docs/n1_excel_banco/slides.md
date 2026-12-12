---
theme: default
title: Tu Excel se llena solo cuando llega el correo del banco
info: Directo práctico @bodegafresh_dev · NERQIA SpA
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
---

# Tu Excel se llena solo cuando llega el correo del banco

Sin copiar filas a mano · Sin pagar apps · Sin dar tus claves

<div class="pt-6 text-base opacity-80">
  @bodegafresh_dev · NERQIA SpA
</div>

---

# PARTE 1 · EL PROBLEMA DIARIO
## ¿Sigues pasando tus compras del correo a Excel una por una?

<div class="pt-6 text-left text-xl space-y-4">
  <p>1. Llega un correo del banco por cada compra.</p>
  <p>2. A fin de mes nadie quiere pasar 80 filas a mano.</p>
  <p><strong>Hoy lo resolvemos en vivo:</strong> llega el correo y la fila aparece sola.</p>
</div>

---

# PARTE 2 · SIN GASTOS DUPLICADOS
## ¿Qué pasa si reenvías el mismo correo del banco?

<div class="pt-6 text-left text-xl space-y-4">
  <p><strong>Riesgo:</strong> Que el gasto quede anotado dos veces y te descuadre el mes.</p>
  <p><strong>Solución:</strong> Huella única <code>SHA-256</code> + cambio de etiqueta en Gmail.</p>
  <p>Si el movimiento ya existe, el sistema lo bloquea.</p>
</div>

---

# PARTE 3 · ALERTA AL INSTANTE
## Tu compra queda en la planilla y te avisa por Telegram

<div class="pt-6 text-left text-xl space-y-4">
  <p>Cada cargo nuevo registrado dispara una notificación limpia:</p>
  <p><code>Comercio · Monto · Total acumulado del mes</code></p>
</div>

---

# PARTE 4 · CUANDO EL BANCO CAMBIA EL CORREO
## ¿Qué pasa si mañana cambia el formato del monto?

<div class="pt-6 text-left text-xl space-y-4">
  <p><strong>Regla de oro:</strong> Nunca adivinar datos ni romper la planilla.</p>
  <p>El correo pasa a <code>Auto-Banco/Revision-Manual</code> para auditarlo sin dañar el total.</p>
</div>

---

# PARTE 5 · CIERRE DEL MES LISTO Y ARQUITECTURA
## Cómo funciona por dentro (Sin dar tus claves del banco)

<div class="pt-6 text-left text-xl space-y-4">
  <p>1. <strong>Filtros + Labels de Gmail</strong> separan solo los avisos de compra.</p>
  <p>2. <strong>Apps Script</strong> lee, deduplica, avisa y cambia el estado del correo.</p>
  <p>3. <strong>Google Sheets</strong> deja tu resumen mensual listo para revisar.</p>
</div>

---

# ¿QUÉ PROCESO QUIERES AUTOMATIZAR?
## De la demo a tu caso real

<div class="pt-6 text-left text-xl space-y-4">
  <p><strong>¿Qué correo te gustaría dejar de copiar a mano?</strong> Déjalo en los comentarios.</p>
  <p><strong>¿En tu pyme pasan correos a planillas cada semana?</strong> Escríbeme y armamos tu piloto con <strong>NERQIA SpA</strong>.</p>
</div>
