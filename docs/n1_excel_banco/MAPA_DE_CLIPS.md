# MAPA DE CLIPS — N1 · objetivos editoriales y pruebas

Este es un **mapa de oportunidades**, no un listado de timestamps exactos. Completa la hoja CSV con la grabación real; el selector de `ai-local-clipping` puede proponer otros candidatos.

| Candidato | Meta minuto del directo | Gancho autosuficiente | Prueba o descubrimiento visible | Conclusión segura | CTA (máximo uno) | Plan B |
|---|---|---|---|---|---|---|
| C1 · Problema | 06:45 | «¿Por qué seguimos copiando gastos desde correos?» | diapositiva problema y entrada ficticia | definimos objetivo, aún no integración real | ninguno | frase de presentación sobre costos de trabajo manual |
| C2 · Requisitos | 15:30 | «Antes de usar IA hay que decidir qué dato es válido» | 3 reglas escritas / ejemplo inválido | rechazar vale más que adivinar | ¿qué regla falta? | explicación del contrato en slide 9 |
| C3 · IA segura | 24:30 | «La IA no debería inventar tus gastos» | roles del modelo / validador | IA asiste desarrollo, fuente de verdad verificable | ninguno | revisión de código generado |
| C4 · Primera fila | 53:00 | «¿Podemos convertir un correo en una fila?» | ejecución + CSV real | describir solo resultado confirmado | guarda este ejemplo | si falla, clip sobre corrección real |
| C5 · Duplicado | 67:00 | «¿Qué ocurre si ejecuto dos veces?» | 2 ejecuciones + conteo real | idempotencia de *este* caso, no universal | ¿te ha pasado? | clip del test antes de corrección |
| C6 · Formato roto | 80:00 | «¿Qué pasa cuando falta el monto?» | input inválido, error y CSV inalterado | no inventar datos | ninguno | si falla, bug auténtico y test de regresión |
| C7 · Agente | 92:00 | «¿Por qué no confiar ciegamente en OpenCode?» | diff, prueba o revisión | la IA se supervisa | ¿qué revisas tú? | criterio humano en arquitectura |
| C8 · Negocios | 101:00 | «¿Qué automatizaría primero en una pyme?» | proceso y evolución | sirve como patrón, no producto listo | cuéntame el proceso | cierre del directo |

## Criterios de descarte (revisión humana)

Descartar cuando faltan antecedentes, resultado o cierre; cuando el dato mostrado contradice lo hablado; cuando el video corta la prueba, hay pantalla ilegible, aparece información privada, el texto del hook inventa algo, el SRT cambia cifras, la voz comienza/cierra a mitad de palabra o no hay suficiente material verbal.

## Instrucción editorial para el equipo de clipping

Seleccionar tramos autónomos de 25–55 s, preferir una prueba visible por clip, clips con narrativa **problema → decisión/prueba → conclusión**. No juntar tres segmentos alejados como si fueran una sola prueba continua. No llamar «real» a un correo ficticio. No atribuir a Ollama la extracción de gastos si el parser es determinista. Mantener el rostro cuando aporta conexión y priorizar legibilidad del resultado sobre zoom cinematográfico.

## Cronometraje real

En el CSV registra el inicio/fin según reproductor OBS, no desde la hora del sistema. Ejemplo para anotar sin afirmar que existe: `C4,00:52:35,00:53:20,primera prueba,pendiente`. Haz revisión rápida escuchando 2 s antes y después. Títulos y duraciones definitivas se determinan tras render.
