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

Sin pagar suscripciones, sin conectar APIs bancarias y sin dar tus claves

<div class="pt-6 text-sm opacity-75">
  Marco Cerda · @bodegafresh_dev · NERQIA SpA
</div>

---

# 01 / EL PROBLEMA DIARIO
## Tus gastos ya están ordenados, pero mueren en tu correo

<div class="grid grid-cols-2 gap-8 pt-6 text-left">
  <div>
    <h3>Lo que pasa hoy</h3>
    <ul>
      <li>Llega un aviso por cada compra con tarjeta.</li>
      <li>Quedan mezclados con publicidad y otros correos.</li>
      <li>A fin de mes nadie quiere pasar 80 filas a mano.</li>
    </ul>
  </div>
  <div>
    <h3>Lo que vamos a lograr</h3>
    <ul>
      <li>Clasificar avisos con <strong>Filtros y Labels de Gmail</strong>.</li>
      <li>Extraer fecha, comercio, monto y autorización.</li>
      <li>Llenar <strong>Google Sheets</strong> automáticamente cada 15 min.</li>
    </ul>
  </div>
</div>

---

# 02 / MÁQUINA DE ESTADOS EN GMAIL
## Los labels controlan qué falta, qué está listo y qué revisar

<div class="grid grid-cols-3 gap-6 pt-6 text-left">
  <div>
    <h3>1. Por-Procesar</h3>
    <p>El filtro de Gmail etiqueta cada aviso bancario nuevo apenas llega.</p>
  </div>
  <div>
    <h3>2. Procesados</h3>
    <p>Apps Script lo registra en Sheets, quita <code>Por-Procesar</code> y marca <code>Procesados</code>.</p>
  </div>
  <div>
    <h3>3. Revision-Manual</h3>
    <p>Si el banco cambia el formato, se aísla sin romper tu planilla.</p>
  </div>
</div>

---

# 03 / PRIVACIDAD PRIMERO
## No necesitas darle tu clave del banco a ninguna app

<div class="grid grid-cols-3 gap-6 pt-6 text-left">
  <div>
    <h3>1. Fuente pasiva</h3>
    <p>Usamos solo los correos de notificación que el banco ya te envía.</p>
  </div>
  <div>
    <h3>2. Cero acceso bancario</h3>
    <p>El script nunca entra a tu portal ni tiene permisos de transferencia.</p>
  </div>
  <div>
    <h3>3. Dentro de tu cuenta</h3>
    <p>Todo corre en tu propio Google Workspace / Gmail con permisos auditables.</p>
  </div>
</div>

---

# 04 / ANATOMÍA DEL CORREO Y DEDUPLICACIÓN
## Cuatro campos bastan para controlar el mes sin duplicados

```text
Monto: $34.890
Comercio: SUPERMERCADO JUMBO NUNOA
Fecha: 08/12/2026 18:41
Codigo de autorizacion: AUTH-901244
```

<div class="pt-4 text-left">
  Con esos 4 datos construimos una huella única (<code>SHA-256</code>) y movemos la etiqueta en Gmail para que un correo reenviado jamás duplique el gasto.
</div>

---

# 05 / DEFENSA CONTRA CAMBIOS DE FORMATO
## Qué pasa cuando el banco cambia el texto del correo

<div class="grid grid-cols-2 gap-8 pt-6 text-left">
  <div>
    <h3>Regla de seguridad</h3>
    <p>Nunca adivinar un monto ni insertar filas incompletas en el balance.</p>
  </div>
  <div>
    <h3>Cola de revisión</h3>
    <p>El hilo pasa a <code>Auto-Banco/Revision-Manual</code> y se registra en la pestaña <code>Revision</code>.</p>
  </div>
</div>

---

# 06 / RESULTADO Y SIGUIENTE PASO
## De correos sueltos a control financiero automático

- **Salida 1:** Pestaña `Gastos` en Google Sheets actualizada cada 15 minutos.
- **Salida 2:** Etiquetas limpias en Gmail (`Por-Procesar` → `Procesados`).
- **Próximo episodio (N2):** Cómo cruzar esta tabla contra tu cartola bancaria para detectar cobros pendientes o diferencias.

<div class="pt-6 text-sm opacity-80">
  Código completo en el repositorio · Automatizaciones a medida en NERQIA SpA
</div>
