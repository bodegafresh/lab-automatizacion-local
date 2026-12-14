---
theme: default
colorSchema: dark
title: 'Laboratorio de automatización local · N1 · Construcción en vivo'
aspectRatio: 16/9
canvasWidth: 1100
fonts:
  sans: Inter
  mono: Fira Code
class: text-center
---

<div class="text-sm tracking-widest text-cyan-400 mb-5">BODEGAFRESH DEV · LABORATORIO DE AUTOMATIZACIÓN LOCAL · N1</div>

# De correos a gastos organizados

<div class="text-2xl opacity-80 mt-5">Construiremos un extractor de transacciones desde cero, con Python e IA local</div>

<div class="mt-12 text-xl">**Marco Cerda Veas** · Ingeniero de Software</div>

<div class="mt-8 text-sm text-cyan-300">YouTube · TikTok · Instagram: @bodegafresh_dev · GitHub: bodegafresh</div>

---
layout: center
---

# Bienvenidos al laboratorio

**Tecnología clara. Soluciones reales.**

Aquí no venimos a mirar una app terminada.

**La construimos y probamos juntos.**

---
layout: center
---

# ¿Qué haremos hoy?

- Entender el problema y definir un MVP
- Elegir una arquitectura simple y justificable
- Pedir apoyo a **Ollama + OpenCode**
- Implementar con **Python** un extractor de correo **ficticio**
- Guardar movimientos en CSV y probar duplicados

<div class="mt-7 text-sm opacity-65">Todo el desarrollo y las pruebas suceden durante esta grabación.</div>

---
layout: center
---

# El problema cotidiano

**Correo de compra** → dato que nadie ordena → planilla incompleta

¿Podemos transformar un aviso en un movimiento estructurado y verificable?

---
layout: center
---

# El descubrimiento importa

**¿Qué dato llega?** · **¿Qué dato necesitamos?**

**¿Cuándo es válido?** · **¿Y si llega dos veces?**

**¿Qué debe pasar cuando falla?**

<div class="mt-8 text-cyan-300">Primero requisitos. Después herramientas.</div>

---
layout: center
---

# ¿Qué camino elegimos?

<div class="grid grid-cols-3 gap-5 text-left mt-8">
<div class="p-4 rounded-xl bg-slate-800"><b>Apps Script</b><p class="text-base opacity-70 mt-3">Gmail → Sheets</p><p class="text-sm">Más permisos / servicios</p></div>
<div class="p-4 rounded-xl bg-cyan-950 border border-cyan-700"><b>Python local</b><p class="text-base opacity-70 mt-3">.eml → CSV</p><p class="text-sm">MVP de hoy</p></div>
<div class="p-4 rounded-xl bg-slate-800"><b>Python + OAuth</b><p class="text-base opacity-70 mt-3">Gmail → SQLite</p><p class="text-sm">Evolución</p></div>
</div>

---
layout: center
---

# Arquitectura del primer incremento

<div class="text-2xl leading-relaxed text-center">
Correo ficticio <span class="text-cyan-400">→</span> Parser validado
<br/> <span class="text-cyan-400">↓</span>
<br/> Transacción normalizada
<br/> <span class="text-cyan-400">↓</span>
<br/> CSV con control de duplicados
</div>

<div class="mt-7 text-sm opacity-70">Sin acceso a correos privados. Sin asumir integraciones listas.</div>

---
layout: center
---

# ¿Dónde entra la IA local?

**Ollama:** ejecuta el modelo en nuestro equipo.

**OpenCode:** asistente para diseñar, generar y revisar código.

**Ingeniero:** decide, valida y prueba.

<div class="mt-8 text-cyan-300">La IA no decide qué monto guardar si no hay evidencia.</div>

---
layout: center
---

# El contrato mínimo

`fecha` · `comercio` · `monto` · `moneda`

`autorizacion` · `id_unico` · `origen`

<div class="mt-8">**Criterio de éxito:** un correo válido genera una fila correcta.</div>

---
layout: center
---

# Primer experimento en vivo

1. Crear un correo ficticio en pantalla.
2. Escribir y ejecutar el parser.
3. Comprobar el resultado.

**Si falla, investigamos por qué.**

---
layout: center
---

# La prueba que más importa

**Ejecutar dos veces no debe duplicar una misma transacción.**

Y un formato no reconocido debe ir a error o revisión, **nunca inventar montos**.

---
layout: center
---

# Hacia dónde crece este proyecto

**N2:** más formatos y bancos

**N3:** lectura Gmail con permisos acotados

**N4:** SQLite + conciliación bancaria

**N5:** IA local para análisis y anomalías

**N6:** alertas, observabilidad y producto

---
layout: center
---

# Arquitectura que queremos alcanzar

<div class="text-xl text-center">
Fuentes (Gmail / archivos)
<br/> ↓
<br/> Extractores por banco → Validación → Persistencia
<br/> ↓
<br/> Reglas de alerta / análisis local → Notificaciones
</div>

<div class="mt-8 text-sm opacity-70">Inspirada conceptualmente en nuestro proyecto previo; código nuevo en este laboratorio.</div>

---
layout: center
---

# ¿Lo construimos?

**Volvemos a terminal y editor.**

La presentación nos sirve de mapa; el aprendizaje está en las decisiones y las pruebas.

---
layout: center
---

# Gracias por acompañarme

**Marco Cerda Veas** · NERQIA SpA

YouTube · TikTok · Instagram: **@bodegafresh_dev**

GitHub: **github.com/bodegafresh**

**¿Qué tarea repetitiva te gustaría automatizar?**

<div class="mt-8 text-sm opacity-65">Código, guion y roadmap en github.com/bodegafresh/lab-automatizacion-local</div>
