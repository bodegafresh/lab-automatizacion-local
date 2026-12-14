# Lab Automatización Local — N1 v3 / Dirección para AI Local Clipping

**Este ZIP se aplica a la raíz del repositorio `bodegafresh/lab-automatizacion-local`. No trae carpeta contenedora.** Conserva los archivos del repo que no están en este ZIP. **No incluye una solución ya construida**, el `live_workspace` sigue reservado para desarrollarse durante la transmisión.

## Comenzar por aquí

1. `docs/n1_excel_banco/slides.md`: presentación con portada, nombre, redes y arquitectura.
2. `docs/n1_excel_banco/GUION_DETALLADO_N1.md`: guion maestro completo, tiempos y ocho momentos de clipping condicionados a la ejecución real.
3. `docs/n1_excel_banco/MAPA_DE_CLIPS.md`: matriz de cortes, prioridades y descarte.
4. `docs/n1_excel_banco/COMANDOS_CLIPPING.md`: original → AI Local Clipping → render 9:16 → B10 opcional → B09.
5. `docs/n1_excel_banco/PLAN_POSTPRODUCCION.md`: revisión manual y publicación.
6. `docs/n1_excel_banco/PLANTILLA_MARCAS_CLIPS.csv`: rellenar con timestamps del video final.
7. `COMANDOS.md`: para implementar N1 en vivo, no confundir con postproducción.

## Invariantes

- Portada profesional y bienvenida al comienzo del **directo**.
- Todo el desarrollo, datos ficticios y pruebas se crean en la grabación.
- Utilizar OpenCode + Ollama como asistentes de ingeniería; Python con parser determinista es el MVP del episodio.
- Nunca confundir horarios estimados del guion con tiempos exactos de la grabación.
- Nunca publicar clips que inventen resultados, montos o integraciones.
- `ai-local-clipping-` es un proyecto distinto y no se modifica aquí; se consume mediante su CLI.

## Aplicación local (ejemplo si el ZIP está en Descargas)

```bash
cd ~/git/lab-automatizacion-local
git status --short
unzip -o ~/Descargas/lab-automatizacion-local-N1-v3-clipping.zip -d .
git status --short
```

Si hay cambios locales no respaldados, inspecciona antes de usar `-o`. No realizar `git add .` a ciegas si aparecen archivos privados en `live_workspace`. El guion no reemplaza la comprobación de CLI/OBS en Fedora.
