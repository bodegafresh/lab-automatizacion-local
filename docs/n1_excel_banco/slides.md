---
theme: default
title: Tu Excel se llena solo cuando llega el correo del banco
info: Directo práctico @bodegafresh_dev · NERQIA SpA
colorSchema: dark
class: text-center
highlighter: shiki
drawings:
  persist: false
transition: slide-left
mdc: true
---

<style>
.slidev-layout {
  background: radial-gradient(circle at top right, #0d2b36 0%, #091318 65%, #060c10 100%);
  color: #f1f5f9;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
.safe-vertical {
  max-width: 680px;
  margin: 0 auto;
}
.kicker {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #91EBCB;
  background: rgba(145, 235, 203, 0.12);
  border: 1px solid rgba(145, 235, 203, 0.35);
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}
.card-dark {
  background: rgba(16, 33, 42, 0.88);
  border: 1px solid rgba(145, 235, 203, 0.22);
  border-radius: 14px;
  padding: 1rem 1.25rem;
}
.card-accent {
  background: linear-gradient(135deg, rgba(145, 235, 203, 0.16), rgba(7, 59, 70, 0.45));
  border: 1px solid #91EBCB;
  border-radius: 14px;
  padding: 1rem 1.25rem;
}
.hl {
  color: #91EBCB;
  font-weight: 800;
}
.warn {
  color: #fbbf24;
  font-weight: 700;
}
</style>

<div class="safe-vertical flex flex-col items-center justify-center h-full">
  <span class="kicker">DIRECTO PRÁCTICO · AUTOMATIZACIÓN REAL</span>
  <h1 class="!text-4xl !leading-tight font-extrabold tracking-tight text-white">
    Tu Excel se llena solo cuando llega el correo del banco
  </h1>
  <p class="mt-4 text-lg text-slate-300 font-medium">
    Sin copiar filas a mano · Sin pagar suscripciones · Sin dar tus claves
  </p>
  <div class="mt-8 flex gap-3 text-sm font-bold">
    <span class="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">@bodegafresh_dev</span>
    <span class="px-3 py-1 rounded-lg bg-teal-950 border border-teal-500/40 text-[#91EBCB]">NERQIA SpA</span>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">PARTE 1 · EL PROBLEMA DIARIO</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    ¿Todavía pasas tus compras del correo a Excel una por una?
  </h2>

  <div class="mt-5 space-y-3 text-lg">
    <div class="card-dark">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-400">HOY (MANUAL)</div>
      <div class="mt-1 text-slate-200">Llega un aviso por cada compra y a fin de mes nadie quiere pasar <span class="warn">80 filas a mano</span>.</div>
    </div>
    <div class="card-accent">
      <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">AUTOMÁTICO (HOY EN VIVO)</div>
      <div class="mt-1 text-white font-semibold">Llega el correo de compra → <span class="hl">la fila aparece sola</span> en tu planilla.</div>
    </div>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">PARTE 2 · SIN GASTOS DUPLICADOS</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    ¿Qué pasa si reenvías el mismo correo del banco?
  </h2>

  <div class="mt-5 space-y-3 text-lg">
    <div class="card-dark">
      <div class="text-xs font-bold uppercase tracking-wider text-amber-400">EL RIESGO</div>
      <div class="mt-1 text-slate-200">Que un correo reenviado anote el gasto <span class="warn">dos veces</span> y te descuadre el mes.</div>
    </div>
    <div class="card-accent">
      <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">CANDADO SHA-256 + LABELS</div>
      <div class="mt-1 text-white font-semibold">Huella única por movimiento + cambio de etiqueta en Gmail: <span class="hl">0 filas duplicadas</span>.</div>
    </div>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">PARTE 3 · ALERTA AL INSTANTE</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    Tu compra entra a la planilla y te avisa por Telegram
  </h2>

  <div class="mt-5 card-accent text-left">
    <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">NOTIFICACIÓN EN TIEMPO REAL</div>
    <div class="mt-3 font-mono text-base leading-relaxed text-white bg-slate-950/80 p-4 rounded-xl border border-teal-500/30">
      Nuevo gasto registrado<br/>
      Comercio: <span class="hl">SUPERMERCADO JUMBO</span><br/>
      Monto: <span class="hl">$34.890</span><br/>
      Acumulado mes: <span class="warn">$52.380</span>
    </div>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">PARTE 4 · DEFENSA ANTE CAMBIOS</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    ¿Qué pasa si mañana el banco cambia el formato del correo?
  </h2>

  <div class="mt-5 space-y-3 text-lg">
    <div class="card-dark">
      <div class="text-xs font-bold uppercase tracking-wider text-rose-400">REGLA DE INGENIERÍA</div>
      <div class="mt-1 text-slate-200">Nunca adivinar montos ni insertar filas incompletas en el total.</div>
    </div>
    <div class="card-accent">
      <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">COLA SEGURA DE AUDITORÍA</div>
      <div class="mt-1 text-white font-semibold">Pasa automático a <span class="hl">Auto-Banco/Revision-Manual</span> sin romper tu balance.</div>
    </div>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">PARTE 5 · ARQUITECTURA LIMPIA</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    Cómo funciona por dentro sin dar tus claves del banco
  </h2>

  <div class="mt-5 space-y-2.5 text-base font-medium">
    <div class="card-dark flex items-center gap-3">
      <span class="text-xl font-black text-[#91EBCB]">01</span>
      <div><strong>Filtros + Labels Gmail:</strong> separan solo avisos de compra (<code>Por-Procesar</code>).</div>
    </div>
    <div class="card-dark flex items-center gap-3">
      <span class="text-xl font-black text-[#91EBCB]">02</span>
      <div><strong>Apps Script (cada 15 min):</strong> extrae datos, deduplica y mueve a <code>Procesados</code>.</div>
    </div>
    <div class="card-accent flex items-center gap-3">
      <span class="text-xl font-black text-[#91EBCB]">03</span>
      <div><strong>Google Sheets + Telegram:</strong> cierre del mes ordenado y alertas al instante.</div>
    </div>
  </div>
</div>

---

<div class="safe-vertical flex flex-col justify-center h-full text-left">
  <div><span class="kicker">SIGUIENTE PASO · COMUNIDAD Y PYMES</span></div>
  <h2 class="!text-3xl font-extrabold text-white !leading-snug">
    ¿Qué correo te gustaría dejar de copiar a mano?
  </h2>

  <div class="mt-5 space-y-3 text-lg">
    <div class="card-dark">
      <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">EN COMENTARIOS</div>
      <div class="mt-1 text-slate-200">Cuéntame qué correo o planilla repites cada semana y lo armamos en vivo.</div>
    </div>
    <div class="card-accent">
      <div class="text-xs font-bold uppercase tracking-wider text-[#91EBCB]">PARA TU PYME · NERQIA SpA</div>
      <div class="mt-1 text-white font-semibold">Adaptamos este flujo a tus facturas, pedidos o cobranzas sin licencias caras.</div>
    </div>
  </div>
</div>
