# GUION MAESTRO N1 · PRODUCCIÓN MULTIFORMATO / AI LOCAL CLIPPING

**Versión:** 3.0 · **Presentador:** Marco Cerda Veas · **Identidad:** BodegaFresh Dev / NERQIA SpA · **Redes:** @bodegafresh_dev · **GitHub:** `bodegafresh/lab-automatizacion-local`.

**Título largo:** Construimos desde cero un extractor de gastos con Python, OpenCode y Ollama | Laboratorio N1.

**Promesa real:** comenzar con un proyecto vacío durante la grabación; definir el problema, crear un correo ficticio, construir un parser con validación, guardar CSV, probar idempotencia. No prometer integración real Gmail, reconocimiento universal de bancos, ni autonomía perfecta del agente. El repo `gmail-transaction-extractor` es referencia previa para roadmap, no solución a copiar.

**Guion de dirección:** la presentación inicia con **portada, nombre, experiencia, redes, bienvenida y propósito**. Los clips nacen de momentos independientes *dentro* del desarrollo; el directo **no empieza con un gancho de TikTok**. La voz y las acciones deben ser auténticas, sin simular fallos ni resultados.

**Duración de planificación:** 115 minutos, elástica entre 80 y 150. Los tiempos son **metas relativas al inicio real de la grabación**, NO timestamps garantizados. Registra los tiempos reales en `PLANTILLA_MARCAS_CLIPS.csv`. En cada escena: A = cámara/portada, B = Slidev, C = escritorio/editor/OpenCode, D = evidencia (terminal + archivo/CSV). Cambios de escena preferiblemente durante una frase puente, **nunca cortando palabras**.

## Protocolo obligatorio para clips sin arruinar el directo

- **Antes del candidato:** termina la idea anterior; si puedes, deja **1–1,5 s de silencio natural**; mira al lente y formula una pregunta **con contexto autosuficiente**. Nunca digas «como vimos recién» ni «en la siguiente diapositiva» en el tramo a recortar.
- **Entrada / gancho (0–3 s):** pregunta específica o afirmación verificable, con sujeto y problema. **No** mostrar título, nombre o repositorio en cada mini-clímax; reservarlos para la portada y CTA orgánico.
- **Desarrollo (3–35 s):** una sola idea; define la situación y muestra evidencia legible, o prepara la acción que terminará en pantalla. No leer largos prompts ni stack traces en el núcleo del clip.
- **Revelación / payoff (hasta 55–60 s):** prueba en terminal, fallo real explicado o decisión técnica contundente. Completar la frase antes de terminar la toma.
- **Cierre (últimos 3–6 s):** moraleja + **solo un CTA** cuando tenga sentido. Dejar **1–2 s de cola limpia**, sin música o sonido de sistema sobre la última sílaba.
- **En la sesión completa:** continúa enseñando sin pausas coreografiadas si son artificiales; cada candidata dura típicamente **25–55 segundos**. AI Local Clipping admite 15–60 s por defecto y no garantiza extraer exactamente los candidatos propuestos.
- **Privacidad:** datos ficticios, ventana de captura recortada, sin tokens ni correos privados, sin notificaciones del SO. Evita también nombrar en voz alta datos personales: el editor no los censura automáticamente.
- **Separación de estilos:** para clips que enseñan usa `--style educar`; para uno que plantea un servicio empresarial podría probarse `--style vender` en una pasada independiente, sin presentar un MVP como producto terminado.

## Mapa de realización: macrobloques y objetivos de captura

| Tiempo meta | Escena | Acción y propósito | Candidato | Fuente visual preferida |
|---|---|---|---|---|
| 00:00–04:00 | A | Portada, saludo, experiencia, redes y tesis | No recortar intro para feed | rostro + portada |
| 04:00–09:00 | B | Problema cotidiano + alcance auténtico | C1 06:45 aprox. | diapositiva simple |
| 09:00–20:00 | B→C | Descubrimiento, requisitos y criterio de éxito | C2 15:30 aprox. | cámara + 3 requisitos |
| 20:00–31:00 | B→C | Diseño, IA como copiloto y contrato | C3 24:30 aprox. | modelo y terminal grandes |
| 31:00–43:00 | C | Instalación/diagnóstico, proyecto vacío y fixture en directo | candidato contingente | terminal sin secretos |
| 43:00–61:00 | C→D | Parser, ejecución y revisión del resultado | C4 53:00 aprox. | salida/CSV legibles |
| 61:00–75:00 | D | Duplicados / idempotencia real | C5 67:00 aprox. | conteo antes/después |
| 75:00–87:00 | D | Fallos de datos y política segura | C6 80:00 aprox. | test/error legible |
| 87:00–98:00 | C | Revisión del código generado por IA y test | C7 92:00 aprox. | diff y salida de test |
| 98:00–107:00 | B | Roadmap, privacidad y extrapolación profesional | C8 101:00 aprox. | diagrama corto |
| 107:00–115:00 | A→B | Recap, GitHub, próxima sesión y despedida | cierre largo, no short automático | cámara + cierre |

**Colchones:** 31–43 min es elástico si falta modelo. Si un bloque tarda más, desplaza los demás; protege siempre la **recapitulación real** de al menos 4 min. Si solo alcanzas parser y una prueba, el directo termina declarando el avance; no inventar CSV ni idempotencia.

---
## 00:00–04:00 — 01 · Portada y bienvenida profesional

**Escena:** A · cámara + portada Slidev. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Director:** 2 s de silencio inicial solo para nivelar grabación; no es clip. Mantén la portada íntegra en 16:9, rostro visible sin tapar nombre ni redes. Evita transición animada ruidosa.

**Texto literal sugerido:**

> «Hola, ¿qué tal? Bienvenidos a un nuevo directo de BodegaFresh Dev. Soy Marco Cerda Veas, ingeniero de software. Durante más de quince años he trabajado creando soluciones para problemas distintos, y este laboratorio nace con una idea: llevar esa experiencia a herramientas útiles para la vida diaria.»
>
> «Hoy vamos a empezar un proyecto completamente nuevo. No vamos a ejecutar una aplicación que ya dejé funcionando: vamos a definir qué queremos hacer, diseñarlo, escribirlo y probarlo aquí mismo. Me acompañarán Python, OpenCode y Ollama; pero voy a revisar cada decisión y cada resultado.»
>
> «El código y los materiales de la serie quedarán en GitHub, y en YouTube, TikTok e Instagram me encuentras como @bodegafresh_dev. También comparto mi trabajo profesional a través de NERQIA SpA. Vamos primero a entender el problema y después construimos.»

**Cámara:** mirada al lente en las tres frases de identidad; respiración tranquila. **Transición:** «¿Qué proceso repetitivo vamos a intentar eliminar?» → escena B. **Edición:** este tramo es capítulo de YouTube, no exigirlo como short; AI Local Clipping filtra clips pobres al inicio.

---

## 04:00–09:00 — 02 · Problema reconocible y primera promesa

**Escena:** B · slides 2–4, opcional rostro en esquina. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Relato (4–6 min):** «Imagina que compras algo y recibes una notificación por correo. Hay monto, comercio y fecha, pero esa información se pierde entre mensajes. Si quisieras hacer un historial, tendrías que copiar todo a mano. A escala pequeña parece simple; repetido cien veces, aparecen errores y duplicados». Explica por qué la primera demostración usará un correo inventado y un CSV. Señala que el antiguo `gmail-transaction-extractor` inspira la dirección de producto, pero **no** habrá copia de su implementación.

**C1 · Clip potencial ‘Tu correo ya tiene tus gastos’ (meta 06:45, objetivo 33–43 s).** Antes: espera silencio natural ~1 s, mira a cámara. **Inicio de clip sugerido (no un prólogo del directo):**

> «Cada compra puede dejar un correo con monto, comercio y fecha. ¿Por qué terminamos copiando esos datos a mano? Hoy vamos a construir un programa que convierta un correo ficticio en una fila, sin pedirle a la IA que invente el importe.»

**Acción visual:** mostrar slide 4 con flujo correo → fila; 1–2 frases explicando que *hoy* no hay Gmail real. **Cierre autónomo:** «El primer objetivo no es magia: es que un dato real del mensaje termine bien escrito y podamos comprobarlo». **Postcola:** 1.5 s antes de avanzar. **CTA:** ninguno, priorizar claridad. **Editor:** seleccionar tramo hablado completo, no portada; evitar meter diapositiva larga sin rostro si se pierde el contexto.

---

## 09:00–20:00 — 03 · Descubrimiento de requisitos en directo

**Escena:** B (slide 5) → C (notas + OpenCode). **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 09–11:** en slide 5 preguntar «¿Qué necesita saber un programa para diferenciar una compra de un texto cualquiera?». Anotar problemas en vivo: monto, comercio, fecha, moneda, referencia, formato inválido, repetición. **Min 11–14:** explicar la diferencia entre *entrada, criterio de éxito y error*.

**Min 14–18:** abrir `prompts/01_DESCUBRIMIENTO.md` y consultar a OpenCode **en cámara**: primero que formule preguntas, no que escriba código. Rechazar deliberadamente requisitos de conciliación, OAuth, múltiples bancos y panel web porque exceden N1. Decir «una IA que propone diez funcionalidades no decide el alcance del producto».

**C2 · Clip ‘El error de pedirle todo a la IA’ (meta 15:30; 35–50 s).** Preparar el reinicio verbal:

> «Antes de escribir código con IA, tengo que resolver algo: ¿qué significa que un gasto sea válido? Si el correo no tiene monto o fecha, no quiero que el programa adivine. La IA me puede proponer un diseño, pero la regla de aceptación la voy a definir yo.»

**Evidencia:** enfocar en una nota en pantalla con `fecha válida / monto positivo / comercio explícito` y *un* ejemplo de dato incompleto. **Cierre:** «Una automatización confiable también sabe cuándo no procesar». **CTA suave:** «¿Qué otra regla agregarías?». Pausa breve.

**Min 18–20:** resumir requisitos: `.eml` ficticio → transacción validada → CSV, repetición sin duplicados; tomar nota. Si OpenCode no funciona, leer el prompt y seguir el análisis manual. **Cambio de escena:** desde C hacia slide 6 cuando ya haya una decisión.

---

## 20:00–31:00 — 04 · Arquitectura elegida y el papel real de Ollama

**Escena:** B slides 6–9 → C OpenCode. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 20–24:** comparar en vivo Apps Script, Python local y Gmail API: elegir Python para comenzar sin credenciales. Traza cuatro cajas en slide 7. **Min 24–27:** slide 8, enseñar la diferencia crítica: Ollama ejecuta un modelo local para *asistir a programar*; OpenCode coordina trabajo; el parser será explícito/determinista.

**C3 · Clip ‘La IA no debería decidir tus montos’ (meta 24:30, 30–45 s).**

> «Hay una decisión importante: puedo usar Ollama para ayudarme a desarrollar un extractor, pero no quiero que un modelo invente cuánto gasté. En información financiera, el monto debe venir del mensaje y pasar validaciones comprobables. La IA ayuda a construir; la evidencia decide qué se guarda.»

**Evidencia:** mostrar gráfico de tres roles `OpenCode → Código Python → Test`, y flecha de dato ficticio al validador. **Remate:** «Ese límite es parte de una buena arquitectura, no una desventaja de la inteligencia artificial». Sin CTA.

**Min 27–31:** contrato de campos y clave para deduplicación. **Nunca** afirmar que una clave simple detecta duplicados de todos los bancos. Prompt 02 por separado; pedir proyecto **mínimo**. Transición al código: «Diseño suficiente; vamos a construir y ver qué se rompe».

---

## 31:00–43:00 — 05 · Verificar entorno, iniciar carpeta vacía y crear el mensaje

**Escena:** C · terminal/editor y OpenCode. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 31–35:** comandos `python3 --version`, `command -v ollama`, `command -v opencode`, `ollama list`; mostrar si el proveedor es realmente local. Si falta algo: captura **un solo** diagnóstico claro, decide corregir con límite editorial o pasar a Python estándar. No perder 25 minutos leyendo logs silenciosamente.

**Min 35–40:** `cd .../live_workspace`; `mkdir -p src tests samples out`; crear entorno con `python3 -m venv .venv`. **Todo el código y el `.eml` se generan ahora, durante la grabación.** Presentar el correo ficticio y señalar fecha, comercio, monto, moneda, autorización. No usar tu Gmail personal.

**Min 40–43:** usar prompt 03 para solicitar *un parser pequeño y testeable*, no todo el programa. Leer los cambios antes de aceptarlos. **Candidato contingente:** si hay un error genuino de configuración con una solución inteligible en 20–55 s, puede ser un extra; **no fabricarlo** ni obligar al editor a incluirlo. **Corte técnico:** si la pantalla necesita instalación, cambiar a escena C con texto visible; evitar exposición de tokens, historiales o directorios privados.

---

## 43:00–61:00 — 06 · Escribir parser y producir primera evidencia real

**Escena:** C → D · código, archivo ficticio y CSV. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 43–49:** prompt implementador para parsear correo. Explicar por qué la biblioteca estándar `email`, la normalización y las excepciones merecen tests. Revisar: qué pasa con montos inválidos, fecha imposible, código de autorización vacío.

**Min 49–54:** ejecutar la primera prueba **de verdad**; no afirmar éxito antes de mirar salida. Si el código falla, capturar mensaje, formular hipótesis y corregir con un test. **Min 54–61:** si ya funciona, mostrar el CSV con encabezados, verificar que el monto y el comercio coinciden con el `.eml` y leer una fila con el público.

**C4 · Clip ‘De un correo a una fila’ (meta 53:00; 35–55 s).** **Solo grabar como candidato cuando haya prueba real.** Entrada original desde contexto completo:

> «Vamos a comprobar si un correo ficticio puede convertirse en un gasto ordenado. Aquí dice [monto ficticio] y [comercio ficticio]. Ejecuto el parser, reviso la salida y el resultado tiene que coincidir exactamente, no aproximarse.»

**Acción:** correo sample → terminal ejecución → resaltar la fila real del CSV. **Frase final condicionada:** si es correcto, «El monto coincidió con el correo. Este es nuestro primer incremento comprobado». Si falla, «Todavía no coincide. Por eso probamos, en vez de confiar solo en el código generado». **No uses ambas frases; solo la verdadera.** Cola limpia 1,5–2 s.

**Dirección vertical:** usa fuente de 22–28 px en terminal; CSV con 3–5 columnas clave visibles y webcam pequeña si no tapa. Si salen datos a los extremos, el editor puede aplicar diagram-zoom, pero es mejor centrarlos desde OBS.

---

## 61:00–75:00 — 07 · Idempotencia: ¿dos ejecuciones registran dos gastos?

**Escena:** D · terminal y CSV. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 61–64:** explicar el escenario con palabras comunes: «si ejecuto dos veces una tarea, no debería cobrarme dos veces ni escribir dos filas del mismo gasto». Describir la estrategia de ID y sus límites. **Min 64–69:** ejecutar entrada una vez; mostrar número de filas; repetir exactamente; volver a contar. **Min 69–75:** si se duplica, corregir y repetir las pruebas.

**C5 · Clip ‘La prueba del duplicado’ (meta 67:00; 35–55 s).** Gancho:

> «Hay un fallo muy común en las automatizaciones: ejecutas el programa dos veces y el mismo gasto aparece duplicado. Voy a hacer la prueba ahora. Mira la cantidad de movimientos antes de ejecutar y compárala con la cantidad después.»

**Visual:** contador en primer plano / primer CSV → segunda ejecución → contador final. **Cierre verdadero si funciona:** «Seguimos con una sola transacción: esta operación es idempotente para este ejemplo». **Si no:** «Duplicó el gasto: encontramos una condición que debemos corregir antes de confiar en el historial». **CTA:** «¿Te ha pasado al automatizar procesos?». 1–2 s de silencio.

**No decir:** «bloqueamos todos los duplicados». Este MVP solo demuestra una condición específica; el extractor anterior y bancos reales tienen casos más complejos.

---

## 75:00–87:00 — 08 · Error de formato: el programa no debe inventar datos

**Escena:** D · dos entradas ficticias + pruebas. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 75–78:** plantear que una automatización útil falla de forma controlada. **Min 78–83:** escribir durante el directo un segundo `.eml` inválido, o modificar una copia para omitir monto o fecha; ejecutar y observar. **Min 83–87:** verificar que el CSV **no** recibió una transacción incorrecta; explicar las ventajas de revisión manual posterior.

**C6 · Clip ‘Si un banco cambia su correo’ (meta 80:00; 35–50 s).**

> «¿Qué debería hacer un programa financiero si el mensaje no trae un monto claro? Podría intentar adivinarlo, pero sería peligroso. Prefiero que me diga “no pude validar este correo” y que el historial quede intacto. Vamos a comprobarlo.»

**Evidencia:** ejecutar caso inválido; observar error útil y CSV sin modificación. **Remate condicionado:** «Aquí no se inventó un monto y el historial no se alteró», solo si la prueba pasó. Si falló, explicar exactamente qué pasó y dejarlo como bug. **CTA:** ninguno. **Nota para clipping:** mantener el error **breve y legible**, no desplazarse por cien líneas de trace sin contexto.

---

## 87:00–98:00 — 09 · Revisar al agente en vez de creerle: test y código

**Escena:** C · diff / test runner. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 87–91:** pedir a OpenCode revisión de seguridad y diseño desde prompt 04. No aceptar propuestas sin leerlas. **Min 91–95:** `python -m unittest discover -s tests -v`; leer el número de pruebas y resultados solo si se vieron. **Min 95–98:** resumir decisión aceptada y una rechazada (si ocurrió); mostrar diferencia visible en código.

**C7 · Clip ‘No copies todo lo que genera un agente’ (meta 92:00; 30–45 s).**

> «OpenCode puede generar código muy rápido, pero eso no significa que esté correcto. Antes de aceptar un cambio, voy a buscar qué función valida los montos, qué pasa con un dato inválido y si hay una prueba que lo demuestre. La revisión humana también es parte de programar con IA.»

**Acción:** resaltar validación o test y ejecutar una prueba. **Cierre:** «La velocidad ayuda; la evidencia es lo que permite confiar». **CTA:** «¿Qué siempre revisas cuando usas un agente de código?». No prometer que revisión equivale a auditoría profesional.

---

## 98:00–107:00 — 10 · Roadmap y aplicación en empresas pequeñas

**Escena:** B · slides 12–14, cámara chica. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 98–101:** explicar alcance logrado realmente y qué queda pendiente; apuntar al repo existente como inspiración técnica, no repositorio de la demo. **Min 101–104:** discutir modularidad futura (otros formatos, Gmail OAuth, SQLite, conciliación, alertas, privacidad). **Min 104–107:** para pymes, hablar de diagnóstico de procesos y entregables sin vender un MVP listo para manejar finanzas.

**C8 · Clip ‘Automatización para una pyme’ (meta 101:00; 35–50 s).**

> «Este ejercicio empezó con una sola fila de gastos, pero la idea sirve para muchos negocios pequeños: llegan órdenes, boletas o correos y alguien los copia a una planilla todas las semanas. El primer paso no es comprar una plataforma enorme; es entender el proceso, definir reglas y automatizar una tarea verificable.»

**Evidencia:** enseñar un mapa de mejora `correo → reglas → registro → revisión`. **Cierre / CTA comercial suave:** «Si tu negocio tiene una tarea repetitiva así, cuéntame cuál es». **Precisión:** decir que es un patrón reutilizable, no que se construyó un producto B2B terminado.

---

## 107:00–115:00 — 11 · Resultado honesto, recapitulación y cierre

**Escena:** A → B · cámara + portada final. **Reloj:** tiempo planificado, anotar hora real del inicio y final.

**Min 107–110:** mostrar estado real de la sesión (qué pasó / qué falló / qué se decidió). No marcar como cumplido lo que no se ejecutó. **Min 110–113:** roadmap, repositorio `bodegafresh/lab-automatizacion-local`, próximas transmisiones y preguntas que quedaron. **Min 113–115:** despedida profesional mirando al lente.

**Texto si se completó el MVP:** «Partimos de cero, definimos el problema, elegimos una arquitectura simple, escribimos código apoyados en IA local y comprobamos qué ocurre con un registro correcto, uno repetido y otro inválido. El resultado todavía no lee Gmail real ni es un producto bancario, pero ahora tenemos un fundamento verificable».

**Texto si NO se completó:** «Hoy avanzamos hasta [hito visto en pantalla]. Dejamos pendiente [siguiente hito concreto]. No voy a presentarlo como terminado, porque aprender a construir también implica saber qué se probó y qué falta».

**Despedida:** «Gracias por acompañarme en el laboratorio de BodegaFresh Dev. Soy Marco Cerda Veas. En GitHub encontrarán el material y la evolución real del proyecto. Si quieren ver cómo conectamos este prototipo con más fuentes y formatos, acompáñenme en el siguiente episodio. ¡Que estén muy bien!».

**Corte de emisión:** dejar 2 s de cola tras la última frase; luego detener grabación. Si hubo espectadores nuevos: no repetir toda la introducción. **No usar créditos largos como short.**

---

## Matriz de cortes: validación de cada candidato antes de publicarlo

| ID | Pregunta | Duración objetivo | Debe verse/escucharse | Solo publicar si… | Prioridad |
|---|---|---:|---|---|---|
| C1 | ¿Por qué copiar gastos a mano? | 33–43 s | problema + alcance ficticio | la promesa no sugiere integración real | alta |
| C2 | ¿Qué define un gasto correcto? | 35–50 s | regla + caso inválido | se entiende sin intro | alta |
| C3 | ¿Puede la IA inventar tus montos? | 30–45 s | límites claros de IA | explicación no atribuye fiabilidad absoluta | alta |
| C4 | ¿Funciona nuestro parser? | 35–55 s | fuente + ejecución + fila | el resultado existe realmente | máxima |
| C5 | ¿Duplica en dos ejecuciones? | 35–55 s | 2 ejecuciones + conteo | ambos conteos son verificables | máxima |
| C6 | ¿Qué hace con datos incompletos? | 35–50 s | error + CSV intacto | prueba realizada | alta |
| C7 | ¿Cómo supervisar agentes de código? | 30–45 s | diff y test | test real y narración correcta | media |
| C8 | ¿Cómo sirve a pymes? | 35–50 s | mapa del proceso + limitaciones | ninguna oferta de producto no construido | media |

No es obligatorio obtener ocho clips; **cuatro excelentes tienen más valor que ocho confusos**. El modelo puede elegir distintos intervalos; revisa exactitud de cortes y sentido antes de publicar. **Los tiempos no son un contrato de extracción automático.**

## Escenas, encuadre y audio para recorte posterior 9:16

**OBS A / Bienvenida:** 16:9, portada, tu rostro razonablemente grande. **OBS B / Presentación:** texto grande concentrado en el centro (evita 3 columnas diminutas), diagramas completos y webcam en esquina; `--diagram-zoom auto` hará un recorrido cuando detecte gráfico, pero no puede reparar texto ilegible. **OBS C / Desarrollo:** ventana de editor centrada, terminal con 22–28 px y un solo panel protagonista; ocultar sidebars y notificaciones. **OBS D / Evidencia:** la salida del test, el `.eml` ficticio o el CSV ocupan la mayor parte del centro. Evita poner el resultado en un lateral oculto por el encuadre vertical.

Grabar **MKV en OBS**, conservar original, audio de voz claro y sin música de fondo. Si tienes varias pistas, confirmar que el archivo final realmente contiene la voz para la transcripción. Evitar ASR perjudicado por hablar mientras suenan terminales o sonidos de alerta. Pausas naturales cortas en límites de candidatos y preferir cierres semánticos completos. **No** pronunciar «clip uno», «corte aquí», «gancho» ni los marcadores de esta guía; son instrucciones internas.

## Reglas de selección para AI Local Clipping

1. Procesar **el video original** primero con `--style educar`, `--clips 8`, `--min-duration 25`, `--max-duration 55`, `--render-dir` separado y `--resume`. El sistema busca autonomía semántica; no necesita marcas manuales.
2. Si el 9:16 corta código o diagramas, intentar `--framing fit --diagram-zoom auto --split-webcam auto`; comparar MP4 reales antes de decidir. `--framing fit` conserva el cuadro pero reduce detalle; una vista completa no garantiza legibilidad.
3. No usar `--source-edit on` en la primera corrida si deseas cortes con timestamps del original. La edición B10 es **opcional**: `only → review → compare/approve → clips desde edited`, separando rutas de salida. Si el plan tiene cero cortes, es un resultado posible, no prueba de fallo.
4. Leer `clips.json`, los `.txt` generados, `.srt`, metadata y `*.run.json`; revisar los avisos de `FALLBACK_CALIDAD` o `RESULTADO_DEGRADADO` antes de publicar.
5. Si el resumen/copy inventa funciones o alcance, corregirlo editorialmente. Una descripción automática no verifica las afirmaciones del video.
6. Para YouTube con capítulos o links al original, registrar **tiempos reales** después del directo; nunca usar minutos planificados. Si la fuente del clip es una versión editada, no afirmar que sus timestamps equivalen a los del original.

## Checklist en vivo y contingencias

- [ ] Portada y nombre/redes en slide 1.
- [ ] Requisitos y límites claros.
- [ ] Cada candidato incluye inicio autónomo y una conclusión.
- [ ] Se usan datos ficticios y ninguna ventana expone secretos.
- [ ] Al mostrar código, la línea importante queda en el centro legible.
- [ ] Se registran tiempos reales aproximados en `PLANTILLA_MARCAS_CLIPS.csv` **sin interrumpir la grabación**.
- [ ] Ningún clip presupone que un resultado funcionó antes de probar.
- [ ] Al terminar, se conserva el original y se hace copia de seguridad.
- [ ] Si el directo se corta: no fingir continuidad; nuevo capítulo con recap de 15–25 s y nuevo registro de tiempos.

Si un error tarda demasiado: explica hipótesis, prueba un diagnóstico, decide si es razonable dedicar el resto de la sesión a resolverlo. Puede convertirse en un clip **solo si hubo resolución real** o aprendizaje autónomo. Si hay silencio prolongado mientras instalas dependencias, B10 puede proponer cortes, pero **no garantiza** su eliminación automática. Antes de publicar siempre revisa continuidad y audio.

## Publicación y aprendizaje

**Orden sugerido de candidatos, condicionado a que existan:** C4 resultado visible → C5 duplicados → C3 frontera IA → C6 seguridad → C2 requisitos → C7 supervisión → C1 contexto → C8 pymes. No publicar un clip con «segunda parte mañana» si no hay continuación comprometida. Para crecimiento, alterna demostración y criterio profesional; **un CTA por video**: comentar su proceso, guardar para replicar o seguir la serie. Los enlaces externos van mejor en perfil o comentario donde la plataforma lo permita; no prometas alcance por esa decisión.

**Indicadores:** impresión y retención 1–3 s si plataforma la ofrece, tiempo medio de reproducción, porcentaje finalizado, guardados/compartidos, seguidores ganados, comentarios que piden la próxima funcionalidad y clics al repositorio. Comparar videos con ventanas de edad parecidas (24/72 h y 7 días), no comparar 10 horas con 4 semanas. B09 `clips-social` admite importar manualmente métricas observadas; datos ausentes son «desconocidos», no cero.

**Siguiente paso:** seguir `COMANDOS_CLIPPING.md`, abrir `MAPA_DE_CLIPS.md` y completar el registro real. Ver también `PLAN_POSTPRODUCCION.md`.
