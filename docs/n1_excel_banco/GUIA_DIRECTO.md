# Escaleta de Grabación — Directo N1 (60–75 minutos)

**Título YouTube / Facebook:**
`Tu Excel se llena solo cuando llega el correo del banco (Sin pagar apps ni dar tus claves) | Directo`

## Reglas antes de grabar en OBS
1. **Segundo 0:00 con acción visible:** Abre primero la terminal y LibreOffice Calc con zoom grande (`Ctrl + +` tres veces), no una lámina estática.
2. **Pausas limpias para `ai-local-clipping`:** Deja **1,5 segundos de silencio** antes de cada apertura y **1,5 segundos de silencio** después de cada cierre verbal.
3. **Escenas OBS:** Alterna cámara completa en las aperturas/cierres (3–5 s) y pantalla compartida con webcam en esquina inferior derecha durante las demos.

## Bloques de grabación

| Minuto | Bloque | Apertura (0–3 s) | Acción en pantalla | Cierre verbal (últimos 3 s) |
| :--- | :--- | :--- | :--- | :--- |
| **00–08** | Gancho + Antes/Después | «¿Sigues anotando tus gastos del banco a mano? Mira cómo se llena solo.» | Ejecuta `python3 procesar_gastos.py` con los primeros 2 correos y abre `gastos_ordenados.csv` en Calc. | «Si quieres armar este flujo desde cero sin pagar suscripciones, sígueme que te muestro cada parte.» |
| **08–22** | Anatomía del `.eml` y privacidad | «Tu correo ya tiene todo el registro de tus compras, pero lo dejas morir en la bandeja.» | Muestra `01_compra_supermercado.eml` y señala `Monto`, `Comercio`, `Fecha` y `Codigo de autorizacion`. | «Comenta BANCO si tú también tienes cientos de avisos sin revisar en tu correo.» |
| **22–38** | Bloqueo de duplicados (`SHA-256`) | «El error más común al automatizar gastos es que un correo reenviado te duplique la compra.» | Procesa `03_duplicado_reenviado.eml` y muestra `[OMITIDO DUPLICADO]` en consola. | «¿Alguna vez te cuadró mal el mes por anotar dos veces el mismo pago? Cuéntame abajo.» |
| **38–52** | Manejo de formatos nuevos | «¿Qué pasa si mañana tu banco cambia el correo? Así evitas que tu planilla se rompa.» | Procesa `05_formato_nuevo_banco.eml` y abre `revision_manual.csv`. | «En el siguiente video cruzamos esta tabla con la cartola bancaria. Sígueme para no perdértelo.» |
| **52–65** | Resumen + Oferta NERQIA SpA | «En menos de una hora pasamos de correos sueltos a un control financiero automático.» | Muestra el flujo completo limpio y explica cómo adaptarlo a pymes/profesionales con NERQIA SpA. | «Si quieres automatizar las planillas o correos de tu negocio, revisa el enlace de mi perfil.» |
