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
      <li>Leer archivos <code>.eml</code> en local con Python.</li>
      <li>Extraer fecha, comercio, monto y autorización.</li>
      <li>Generar una planilla limpia en segundos.</li>
    </ul>
  </div>
</div>

---

# 02 / PRIVACIDAD PRIMERO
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
    <h3>3. 100 % local</h3>
    <p>Todo corre en tu PC con Python estándar, sin subir cartolas a terceros.</p>
  </div>
</div>

---

# 03 / ANATOMÍA DEL CORREO
## Cuatro campos bastan para controlar el mes

```text
Monto: $34.890
Comercio: SUPERMERCADO JUMBO NUNOA
Fecha: 08/12/2026 18:41
Codigo de autorizacion: AUTH-901244
```

<div class="pt-4 text-left">
  Con esos 4 datos construimos una huella única (<code>SHA-256</code>) para identificar cada movimiento sin ambigüedad.
</div>

---

# 04 / DEFENSA CONTRA DUPLICADOS
## Un correo reenviado no puede duplicar tu gasto

<div class="grid grid-cols-2 gap-8 pt-6 text-left">
  <div>
    <h3>Sin control</h3>
    <p>Si reenvías un aviso o ejecutas el script dos veces, el total del mes queda inflado.</p>
  </div>
  <div>
    <h3>Con huella SHA-256</h3>
    <p><code>hash(autorizacion | fecha | monto)</code> bloquea automáticamente cualquier fila repetida.</p>
  </div>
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
    <p>Todo correo no reconocido se deriva a <code>revision_manual.csv</code> con su motivo exacto.</p>
  </div>
</div>

---

# 06 / RESULTADO Y SIGUIENTE PASO
## De correos sueltos a control financiero reproducible

- **Salida 1:** `gastos_ordenados.csv` listo para abrir en LibreOffice Calc o Excel.
- **Salida 2:** `revision_manual.csv` para auditar excepciones sin romper el total.
- **Próximo episodio (N2):** Cómo cruzar esta tabla contra tu cartola bancaria para detectar cobros pendientes o diferencias.

<div class="pt-6 text-sm opacity-80">
  Código y datos de prueba en el repositorio · Automatizaciones a medida en NERQIA SpA
</div>
