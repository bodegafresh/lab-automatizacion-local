# GUION MAESTRO N1 — CONSTRUIR EN VIVO, DESDE CERO

**Presentador:** Marco Cerda Veas · Ingeniero de Software · NERQIA SpA  
**Canal:** @bodegafresh_dev · **Repositorio del material:** `bodegafresh/lab-automatizacion-local`  
**Título del directo:** *Construimos un extractor de gastos desde cero con Python, Ollama y OpenCode*  
**Formato:** bienvenida profesional → exposición del problema → descubrimiento participativo → arquitectura → construcción → pruebas → aprendizajes → evolución y cierre.  
**Meta primaria verificable:** a partir de un correo `.eml` ficticio creado durante el directo, extraer información de una compra, validar, registrar en CSV y comprobar que una segunda ejecución no repite la fila. **No** afirmar Gmail real, bancos reales, alertas Telegram o conciliación como entregados en N1.  
**Tiempo total sugerido:** 80 a 120 minutos; libre de extenderse. Los bloques pueden dividirse en otra transmisión sin fingir que se terminó.

> **Regla de producción:** Antes de grabar solo existe este material editorial: presentación, guion, prompts y comandos. La solución se crea y prueba durante la grabación. No leas literalmente el guion entero; úsalo como estructura para enseñar de modo natural. Donde diga «en cámara», es una acción que debe realizarse de verdad.

---

## 0. Escenas de OBS y disciplina antes de presionar «Iniciar transmisión»

**Sin desarrollar la solución antes:** abre OBS y verifica micrófono, volumen, cámara, pantalla y que notificaciones no revelen nada. Tener guion abierto fuera de la captura está permitido. Los videos previos al directo de «ya funciona» no existen. No dejar Gmail personal, el historial del terminal ni tokens abiertos.

**Escena A — Bienvenida:** tu cámara en cuadro, portada visible, nombre y redes legibles. **Escena B — Slides:** presentación en pantalla. **Escena C — Construcción:** terminal y editor con tipografía grande. **Escena D — Evidencia:** terminal junto a muestra ficticia y CSV, jamás banco real.

**Regla narrativa:** cuando cambies de pantalla, anuncia qué pregunta vas a responder. Si aparece un error, nómbralo y decide si corregirlo o acotar el alcance; no improvises un éxito inexistente.

---

## 1. 00:00–04:00 — Portada, saludo y bienvenida (slide 1)

**Cámara + portada completa. No comenzar con una pregunta comercial.** Deja 1–2 segundos para estabilizar el audio y arranca:

**Texto sugerido, natural:**

«Hola a todos, ¿cómo están? Bienvenidos a un nuevo directo de BodegaFresh Dev. Soy Marco Cerda Veas, ingeniero de software, y llevo más de quince años trabajando en desarrollo de soluciones para distintos tipos de empresas y problemas. Hoy quiero mostrarles una forma distinta de aprender tecnología: vamos a construir algo útil desde cero, con herramientas abiertas y con ayuda de inteligencia artificial que podemos ejecutar en nuestro computador».

«Este es el laboratorio de automatización local. La idea es tomar tareas cotidianas que la mayoría hace manualmente, entenderlas, y poco a poco transformarlas en herramientas reales. Voy a compartir el proceso completo: cómo pensar el problema, cómo diseñar una solución, cómo implementar, cómo probar, dónde nos equivocamos y qué podríamos mejorar».

«No tengo aquí un producto terminado que voy a mostrar como si recién lo estuviera creando. Vamos a hacer el desarrollo en esta misma transmisión. Por eso también puede haber errores, ajustes o decisiones que cambien en el camino. Esa es una parte valiosa del trabajo profesional».

**Pausa corta.** «Si llegas desde TikTok, Instagram o YouTube, puedes encontrarme como @bodegafresh_dev. El repositorio abierto de esta serie está en GitHub, bajo `bodegafresh/lab-automatizacion-local`. Y desde NERQIA SpA también estamos explorando cómo convertir estas ideas en soluciones útiles para personas y pequeñas empresas».

**Dirección:** mostrar el título, tu nombre y redes sin taparlos con la cámara. No pedir tres veces like/suscripción al comienzo; un recordatorio breve basta.

**Transición verbal:** «Primero les explico el problema y hacia dónde puede crecer. Después nos vamos directamente al código».

---

## 2. 04:00–07:00 — Qué es el laboratorio (slide 2)

«Hay muchas herramientas que prometen automatizar todo, pero suelen exigir suscripciones, datos en servicios de terceros o que uno aprenda productos completos. Mi intención acá es partir de algo pequeño, entendible y que podamos ejecutar nosotros mismos».

«En cada episodio construiremos un incremento. En lugar de tener una lista infinita de ideas, nos haremos una pregunta específica y tendremos una forma clara de comprobar si la resolvimos».

**Interacción con la audiencia:** «¿Qué tarea repiten ustedes en el computador todas las semanas? ¿Copiar facturas, renombrar archivos, consolidar planillas, registrar gastos? Déjenlo en comentarios, porque de ahí saldrán futuras sesiones».

**Nota editorial:** no vender todavía. La utilidad concreta debe estar clara antes de presentar servicios.

---

## 3. 07:00–11:00 — Objetivos y limitaciones honestas (slides 3–4)

**Texto:** «El problema de hoy es simple. Cada vez que una persona realiza una compra, muchas veces recibe un correo con un monto, un comercio y una fecha. Esa información termina dispersa. Si intentamos ordenarla a mano, es fácil omitir un gasto o registrarlo dos veces».

«La visión del producto es algo como el repositorio `gmail-transaction-extractor`, un desarrollo anterior en el que ya exploré extractores por banco, transacciones, persistencia y notificaciones. Ese repositorio nos da una dirección técnica, pero hoy vamos a empezar una implementación nueva, mucho más pequeña, y construirla paso a paso».

«La primera meta no es conectarnos a todos los bancos. Es tomar un correo ficticio que vamos a escribir aquí mismo, reconocer sus campos, validar lo que entendimos y escribir un movimiento. También vamos a intentar una prueba de duplicados. Si eso funciona, tenemos una base que podemos ampliar con confianza».

**En pantalla:** enfatiza «correo ficticio» y «archivo CSV» en slide. **No mostrar el repositorio antiguo como prueba de este nuevo código**. Si lo muestras brevemente, decir explícitamente que es una referencia arquitectónica previa.

**Transición:** «Antes de abrir OpenCode, necesitamos saber qué estamos resolviendo. Si partimos por la tecnología sin requisitos, podemos terminar construyendo una solución impresionante a un problema mal entendido».

---

## 4. 11:00–22:00 — Descubrimiento real, sin crear código (slide 5 → terminal)

**Primer miniobjetivo:** definir una transacción válida y el criterio de éxito. Comienza en slide 5:

«Cuando una empresa recibe información, la pregunta importante no es solamente de dónde viene. Hay que saber qué campo representa, en qué formato llega y cuándo podemos confiar en él. ¿Qué pasa si faltan montos? ¿Si el banco cambia el texto? ¿Si el mismo correo llega dos veces?».

**Cambiar a terminal y abrir OpenCode, manteniendo visible el prompt 01.** Puedes narrar:

«Voy a usar OpenCode como asistente para que nos cuestione el problema. Ollama ejecuta el modelo de manera local, y OpenCode organiza la interacción de desarrollo. Yo voy a revisar sus sugerencias; no tomaré las respuestas como una especificación infalible».

**Ejecutar en vivo** comandos del bloque C de `COMANDOS.md`. Si el modelo no está disponible, explicarlo y elegir la ruta manual. **Pegar el prompt 01**.

**Preguntas que debes responder en voz alta, aunque el asistente proponga otras:**

1. «¿Quién necesita esto?» Una persona que desea registrar gastos sin copiarlos a mano. No hace falta que sepa programar.
2. «¿Qué entra?» Un correo de ejemplo, con fecha, comercio, monto y código de autorización.
3. «¿Qué sale?» Un CSV con una fila normalizada que luego pueda convertirse en un registro de base de datos.
4. «¿Qué significa correcto?» Monto entero positivo, fecha válida, comercio explícito; si falta un dato, error visible.
5. «¿Qué significa duplicado?» No repetir el mismo identificador de movimiento; advertir que los bancos y formatos reales presentan más dificultad.

**Dinámica de descubrimiento:** convierte cada respuesta en una decisión pequeña. Puedes anotar en un archivo `NOTAS_SESION.md` dentro de `live_workspace` o en terminal. **No aceptes generar el proyecto entero aquí.**

**Frase útil:** «La IA me ha dado una lista de posibilidades, pero el alcance lo decidimos nosotros. Hoy solo necesitamos una línea de procesamiento que podamos demostrar y probar».

**Pausa para clip opcional:** «Antes de programar, definimos qué información sería un gasto válido. Sin esta regla, el código puede escribir datos incorrectos con mucha confianza».

---

## 5. 22:00–31:00 — Elegir arquitectura en público (slides 6–9)

**Volver a slides 6–7:** «Tenemos tres caminos. Apps Script puede integrarse con Gmail y Sheets, pero exige cuentas, permisos y decisiones de plataforma. Python con Gmail API nos acerca a un sistema más flexible, aunque introduce OAuth y la gestión de credenciales. Y tenemos un camino inicial más controlado: leer un archivo `.eml` ficticio con Python y escribir un CSV local».

**Decision log narrado:** «Elegimos Python local porque podemos aislar la lógica de extracción sin mezclarla todavía con la autenticación ni el banco. En el siguiente incremento conectaremos fuentes reales, con consentimiento y permisos acotados».

**Explicar el flujo en slide 7:** «Fuente de datos → parser → transacción validada → almacenamiento. Lo importante es que cada paso tenga una responsabilidad y que podamos probarlo por separado».

**Slide 8:** «¿Por qué usar Ollama y OpenCode? No porque el modelo tenga que leer todos mis movimientos bancarios. Hoy el modelo ayuda a diseñar y programar. La decisión de aceptar un monto siempre dependerá del parser y sus validaciones. Esto es una separación importante entre IA como herramienta de ingeniería e IA como componente del producto».

**Slide 9, contrato mínimo:** «Fecha, comercio, monto, moneda, autorización e identificador único. Si no tenemos una autorización fiable, debemos decir que la deduplicación es aproximada. El nombre de un comercio o el monto no bastan para asegurar que dos compras sean la misma».

**Cambiar a OpenCode y pegar prompt 02.** Contrasta su propuesta con la elección hecha. Si propone microservicios, Kafka o base de datos compleja: «Esas tecnologías podrían ser útiles a otra escala, pero hoy serían sobreingeniería. Nos quedamos con tres módulos o menos».

**Criterio de salida de este bloque:** arquitectura aprobada en una frase: «Un CLI Python que toma un `.eml`, obtiene una transacción válida y la guarda en CSV sin repetir identificadores».

---

## 6. 31:00–39:00 — Crear el workspace delante de la audiencia (slide 14 → terminal)

**Mostrar slide 14 «¿Lo construimos?» solo unos segundos y volver al terminal.** Narrar:

«Ahora sí empezamos. Voy a crear el espacio de trabajo, sin plantillas empresariales ni quince dependencias. La idea es que alguien viendo esta transmisión pueda repetirlo con Python y herramientas gratuitas».

**Ejecutar bloque E de `COMANDOS.md`:** crear `src`, `samples`, `tests`, `out`, entorno virtual. Verificar `python --version`. Si usarás OpenCode, mantener el directorio `live_workspace` como raíz de ejecución y recordar al asistente que **solo edite esa carpeta**.

**Crear archivo ficticio** delante de la cámara, con contenido de compra inventado. Mencionar: «No estoy utilizando correos de mi cuenta ni datos de clientes. Todo lo que verán es de prueba».

**Narración didáctica:** «La extensión `.eml` representa un correo en formato que podemos leer localmente. Así probamos nuestro núcleo antes de conectarlo a Gmail».

**No acelerar artificialmente:** explicar brevemente por qué `src`, `tests` y `samples` existen; el público general verá organización, el público técnico verá separación de responsabilidades.

---

## 7. 39:00–57:00 — Primer parser con OpenCode (terminal/editor)

**Pegar prompt 03, exclusivamente etapa 1.** «Le voy a pedir al asistente que implemente el parser, pero por partes. No quiero un programa entero que no podamos revisar».

**Revisar salida:** señalar expresiones regulares y validaciones, y explicar en español llano:

- «Una expresión regular permite localizar el monto y otros campos dentro del texto».
- «Convertimos $12.345 a un número 12345, no a un texto».
- «La fecha debe ser válida, no simplemente parecer una fecha».
- «Si el formato cambia y falta autorización, no rellenamos el campo con un dato inventado».

**Ejecutar primer parseo:** si falla, leer el error y localizar si es problema del correo, el regex, la ruta o encoding. Hablar mientras diagnosticas: «Este es el punto donde un equipo profesional pone a prueba una suposición, no donde esconde el error».

**Minuto de interacción:** «¿Qué otros campos les interesaría registrar? ¿Cuotas, moneda, tarjeta, tipo de gasto? Los guardaremos para el diseño de próximas sesiones, pero hoy no queremos romper el MVP agregando todo de golpe».

**Si modelo genera demasiado:** recortar: «Vamos a separar lo imprescindible del resto. Primero entrada, parseo y salida en consola».

---

## 8. 57:00–72:00 — Persistencia CSV y una ejecución visible

**Pedir etapa 2 del prompt 03.** «Ya tenemos un dato normalizado. Ahora necesitamos que sobreviva a la ejecución. Un archivo CSV es suficiente para aprender la persistencia; luego lo cambiaremos por SQLite sin reescribir el parser».

**En pantalla:** ejecutar `python src/main.py --help` y después comando sobre `samples/compra.eml`. Abrir `out/movimientos.csv` con `cat`. Preguntar:

«¿Aparece exactamente una fila? ¿El monto es el que pusimos en el correo? ¿La fecha tiene sentido? ¿El comercio está completo? ¿Podríamos importar ese archivo a una planilla sin confundimos en las columnas?».

**Si se muestran errores por ejecutar `src/main.py`:** revisar si OpenCode generó el CLI según contrato. Si no, corregirlo antes de continuar. **No simular que existe**.

**Advertencia importante:** «CSV es útil, pero tiene límites: escritura simultánea, consistencia, formatos de moneda y caracteres especiales. No vamos a presentarlo como una base de datos bancaria».

**Opcional para clip:** silencio breve, mostrar pantalla partida: correo ficticio a la izquierda, CSV a la derecha. «Un correo de prueba acaba de convertirse en una fila organizada; no copiamos ni pegamos el gasto».

---

## 9. 72:00–84:00 — Duplicados y confianza (slide 11 → terminal)

**Volver slide 11:** «Parece que funciona, pero hagamos una pregunta de ingeniería. ¿Qué pasa si ejecuto el mismo proceso dos veces?».

**Terminal:** primero contar filas, correr CLI por segunda vez, volver a contar. Mostrar claramente el estado «duplicado» o equivalente. Si duplica, no ocultarlo: «Acabamos de descubrir un defecto: guardar correctamente una vez no significa soportar reintentos. Vamos a corregirlo».

**Explicación:** «Esto se relaciona con la idempotencia: repetir una operación no debería crear efectos indeseados nuevos. Es esencial en integraciones, pagos y sistemas distribuidos».

**Aclaración técnica crítica:** «Usar autorización+fecha+monto reduce duplicados, pero no garantiza identificadores universales. Dos transacciones distintas podrían compartir campos o el banco podría omitir autorización. El contrato final deberá contemplarlo».

**Dar un cierre autónomo para clip:** «Primer intento: una fila. Segundo intento: la misma fila, no dos. Ese es el comportamiento que queremos verificar, no solo suponer».

---

## 10. 84:00–99:00 — Pruebas, errores y revisión (terminal)

**Pegar prompt 03 etapa 3 y luego prompt 04.** «Ahora viene una parte menos vistosa, pero fundamental: demostrar que el programa no hace cosas peligrosas cuando recibe datos malos».

**Demostraciones que debes intentar:**

1. Correo correcto → registro.
2. Monto ausente → error, no registro con cero inventado.
3. Fecha imposible → rechazo.
4. Ejecución repetida → mismo número de movimientos.
5. Texto con `=`, `+`, `-` o `@` al inicio en un campo de CSV → escape apropiado, sin fórmula ejecutable.

**Si uno de los tests falla, leer la causa.** «Que falle una prueba es buena información: definimos una expectativa y acabamos de comprobar que el código todavía no la cumple. Lo responsable es corregir o dejar anotada la limitación».

**Preguntar a la audiencia:** «¿Se dan cuenta de la diferencia entre una automatización de ejemplo y una herramienta que podría usarse cada día? La segunda necesita decisiones sobre datos erróneos, duplicados y trazabilidad».

**Límite:** no intentar procesar HTML bancario complejo, adjuntos PDF ni múltiples bancos hoy. Dejarlo como backlog explícito.

---

## 11. 99:00–108:00 — Retomar la visión del producto (slides 12–13)

**Mostrar slides 12–13:** «Con este MVP hemos construido el primer tramo del camino. La versión más ambiciosa podría recibir correos mediante una cuenta autorizada, tener extractores distintos por banco, almacenar en SQLite, comparar contra cartolas y emitir alertas».

«El repositorio que inspiró este laboratorio ya exploraba parte de esa estructura. Hoy nos hemos concentrado en reconstruir el fundamento de manera comprensible: datos de entrada, contrato, parser, persistencia y pruebas».

«En los próximos episodios incorporaremos múltiples formatos, conectividad con Gmail mediante OAuth y almacenamiento más sólido. Mucho después, Ollama podría ayudarnos a clasificar descripciones o sugerir anomalías. Pero una IA no será la fuente de verdad de los montos».

**Conexión profesional sin venta agresiva:** «Este mismo enfoque sirve para muchas empresas pequeñas: correos que alguien copia a una planilla, facturas que alguien ordena a mano, reportes que se arman todos los meses. Primero comprendemos el proceso; después elegimos la automatización adecuada».

**Mostrar roadmap:** «El episodio siguiente, N2, responderá cómo soportar distintos formatos y bancos sin romper lo que ya funciona».

---

## 12. 108:00–115:00 — Recapitulación y despedida (slide 15)

**Cierre cuando todo funcionó:**

«Hoy partimos de cero, descubrimos los requisitos, escogimos una arquitectura pequeña, trabajamos con ayuda de IA local y construimos una primera herramienta que convierte un correo ficticio en una transacción estructurada. También comprobamos qué pasa cuando repetimos una ejecución y cuando la entrada no es válida. Lo importante no fue escribir más código: fue definir qué comportamiento podemos confiar y demostrar».

**Cierre alternativo si algo quedó incompleto:**

«Hoy avanzamos hasta [describir únicamente lo comprobado]. No voy a decir que quedó listo si todavía falta [paso concreto]. Dejamos registrado el problema y lo retomaremos de manera transparente en la próxima sesión. Eso también es construir software profesional».

**CTA principal:** «Si te resultó útil, puedes encontrar el material y la evolución en GitHub: `bodegafresh/lab-automatizacion-local`. Sígueme como @bodegafresh_dev para ver cómo seguimos ampliándolo, y cuéntame en los comentarios qué trabajo repetitivo te gustaría automatizar».

**Despedida:** «Muchas gracias por acompañarme y por las ideas que fueron dejando. Soy Marco Cerda Veas y esto fue un nuevo laboratorio de BodegaFresh Dev. Nos vemos en el próximo directo. Que estén muy bien».

**Pausa de dos segundos. Cortar transmisión.**

---

## 13. Árbol de decisiones si el directo se complica

| Situación real | Acción concreta en vivo | Qué decir | Qué no prometer |
|---|---|---|---|
| OpenCode no está instalado | Mostrar diagnóstico, explicar opción manual, continuar con Python stdlib | «La herramienta de IA es un apoyo, no una dependencia del producto» | «El modelo está funcionando» |
| Ollama no responde | Revisar `ollama list` / servicio, decidir si solucionarlo o usar ruta manual | «No vamos a gastar la sesión completa en instalación» | «Todo corrió offline» |
| Modelo genera código excesivo | Detener, ajustar prompt y solicitar un módulo a la vez | «Estamos acotando el alcance» | «La IA lo resolvió sola» |
| Parser extrae monto incorrecto | Escribir test para la muestra, corregir parser | «El dato contable debe pasar validación» | «Sirve con todos los bancos» |
| CSV duplica movimientos | Guardar evidencia, ajustar ID y reintentar | «Descubrimos un problema de idempotencia» | «Detectamos todos los duplicados posibles» |
| Menos de una hora disponible | Llegar al parser y una prueba, cerrar explicando siguiente paso | «El primer incremento es este» | «El sistema quedó terminado» |
| Más de dos horas | Terminar con recap, dejar mejoras en backlog | «La próxima etapa merece una sesión propia» | «Una prueba hace al sistema productivo» |
| Un espectador solicita mostrar cuenta bancaria | Negarse cordialmente y usar correo ficticio | «No expondremos información financiera» | «No hay riesgo al compartir datos» |
| IA propone almacenar tokens en archivo público | Rechazar y explicar secretos/variables de entorno | «Las credenciales nunca se publican» | «Este token es seguro si no se ve completo» |

## 14. Preguntas comunes preparadas

**¿Por qué Python y no Rust?** «Python permite un primer incremento rápido y tiene una biblioteca estándar de lectura de correo y CSV. Rust puede ser interesante después si hay requisitos reales de distribución, rendimiento o seguridad de memoria».

**¿Es realmente local?** «El parser y CSV pueden correr localmente. Ollama usa un modelo local solo si verificamos ese proveedor. Las instalaciones y descargas requieren red; Gmail real implicaría comunicarse con Google. No confundamos privacidad local con aislamiento absoluto».

**¿Por qué no integrar Gmail de inmediato?** «Para primero probar el núcleo sin mezclar OAuth, permisos, correos privados y formatos bancarios reales. En N3 integraremos Gmail con permisos controlados».

**¿Se puede usar en producción?** «N1 es un MVP educativo; requeriría validación de formatos reales, manejo de secretos, monitoreo, seguridad, backups y pruebas antes de confiarle finanzas».

**¿La IA interpreta gastos?** «Hoy ayuda a programar. No la usamos para inventar o decidir montos. Más adelante puede sugerir clasificación o patrones, pero las reglas de validación siguen siendo deterministas».

**¿Y cómo se gana dinero con esto?** «El código educativo es abierto. El valor profesional está en diagnosticar procesos específicos y adaptar, desplegar, soportar y auditar una solución para un negocio con necesidades concretas».

## 15. Hoja de control de hitos durante la transmisión

- [ ] Portada con nombre/redes y bienvenida.
- [ ] Contexto de laboratorio y objetivo de hoy.
- [ ] Alcance y NO objetivos definidos en voz alta.
- [ ] Prompt 01 y decisiones de requisitos.
- [ ] Prompt 02, alternativas y arquitectura mínima.
- [ ] Entorno de trabajo creado en cámara.
- [ ] Correo ficticio creado en cámara.
- [ ] Parser creado y ejecutado realmente.
- [ ] CSV creado y resultado revisado.
- [ ] Reintento ejecutado y número de filas comprobado.
- [ ] Pruebas de error ejecutadas; fallas reportadas.
- [ ] Roadmap, repositorio y despedida.

**Tiempos aproximados y dependientes del directo.** No marques un hito si no hay evidencia. Para capítulos YouTube usar marcas de tiempo reales al editar.
