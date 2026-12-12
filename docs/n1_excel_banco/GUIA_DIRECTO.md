# Escaleta de los 5 Momentos Recortables — Directo N1

**Regla central:** Cada demostración debe dejar **un clip que se entienda por sí solo** y **una razón concreta para seguirte**.  
**Orden obligatorio en cada bloque:** Problema cotidiano -> Resultado visible en pantalla -> Explicación técnica.

## Checklist de Pantalla (Diseño para Celular & OBS)
- [ ] **Pantalla dividida en vivo:** Correo de prueba a un lado (izquierda) y Google Sheets al otro (derecha).
- [ ] **Zoom grande:** Navegador al `130 %` o `150 %`. Si en el celular tienes que hacer zoom con los dedos para leer el monto o la fila, agrándalo antes de grabar.
- [ ] **Pocas columnas visibles en Sheets:** Solo 4 columnas en pantalla (`Fecha`, `Comercio`, `Monto`, `Estado`).
- [ ] **Webcam fija en OBS:** Ubicada en una esquina donde **jamás** tape la fila nueva de Sheets, el botón Ejecutar ni la alerta de Telegram.
- [ ] **Reinicio de contexto + pausa de 1,5 s:** Antes de cada bloque, cállate 1,5 s, mira al lente y arranca como si fuera el primer video que ve el espectador (nunca digas *"como vimos antes"*).

---

## Los 5 Momentos Recortables (Lunes a Viernes)

| Parte | Propósito del Clip | Frase de Apertura (0–3 s, mirando a cámara) | Acción / Prueba en Pantalla (Sin depender de audio) | Cierre Verbal (Últimos 3 s + Pausa 1,5 s) |
| :--- | :--- | :--- | :--- | :--- |
| **Parte 1**<br>*El correo crea una fila* | **Abrir conversación** | «Si cada compra te llega por correo, ¿por qué sigues copiándola a Excel? Mira lo que pasa cuando llega esta compra de prueba.» | Envía/etiqueta el correo de prueba a la izquierda -> ejecuta -> señala con el cursor la fila nueva apareciendo en Sheets a la derecha. | «La fila apareció sola apenas llegó el aviso. ¿Qué correo te gustaría dejar de copiar a mano?» |
| **Parte 2**<br>*Un reenvío no duplica el gasto* | **Ganar seguidores** | «Si reenvío este correo del banco, el gasto podría quedar registrado dos veces. ¿Crees que lo va a duplicar? Probemos qué pasa.» | Reenvía el mismo correo -> ejecuta -> señala en pantalla que sigue habiendo **una sola fila** y el log marca duplicado bloqueado. | «Reenvié el correo y sigue habiendo una sola fila. Sígueme si quieres ver cómo envío una alerta a Telegram cuando llega un cargo.» |
| **Parte 3**<br>*Alerta llega a Telegram* | **Ganar seguidores** | «De nada sirve anotar gastos si te enteras a fin de mes. Mira cómo mi propio sistema me avisa por Telegram apenas entra un cargo.» | Procesa un cargo nuevo -> muestra la fila en Sheets y en paralelo la notificación llegando en Telegram con el monto y acumulado. | «Así te enteras al segundo sin abrir el banco. Sígueme, en el próximo video probamos qué pasa cuando el banco cambia el formato.» |
| **Parte 4**<br>*Formato cambia y lo detecta* | **Ganar seguidores** | «¿Qué pasa si mañana tu banco cambia el texto del correo? Probemos este aviso con formato distinto a ver si rompe la planilla.» | Procesa un correo con formato cambiado -> muestra que **no** ensucia la tabla de gastos y pasa limpio a la pestaña `Revision` + label `Revision-Manual`. | «No adivinó ningún número y lo separó para revisar. Sígueme para ver cómo queda el cierre del mes listo.» |
| **Parte 5**<br>*Cierre del mes listo* | **Atraer clientes (NERQIA)** | «Pasamos de correos sueltos a tener el cierre del mes ordenado y auditado sin tocar una celda a mano.» | Muestra la tabla final con el total del mes calculado, los duplicados frenados y las etiquetas de Gmail limpias (`Procesados`). | «Si en tu pyme alguien pasa correos a planillas cada semana, cuéntame qué proceso es.» |
