# Comandos comprobados contra la CLI documentada de `ai-local-clipping-`

**Repositorio fuente:** https://github.com/bodegafresh/ai-local-clipping-  
**Rutas:** ajusta `VIDEO` al archivo real generado por OBS. Los comandos se ejecutan **después de grabar**, excepto verificación de herramientas. No presuponen videos ni transcripciones existentes. Estos flags corresponden al README y al parser de `clipper/cli.py` inspeccionados; la validación final se hará en tu máquina Fedora.

## A. Comprobar e instalar CLI (una vez, fuera de la grabación si deseas)

```bash
cd ~/git/ai-local-clipping-
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e .
clips --help
ffmpeg -version
ffprobe -version
ollama list
```

Si ya tienes un `.venv` propio, úsalo en vez de sobreescribirlo. No instales dependencias por segunda vez sin necesidad.

## B. Verificar el original de OBS

```bash
cd ~/git/ai-local-clipping-
source .venv/bin/activate
VIDEO="$HOME/Videos/grabacion_n1.mkv"  # CAMBIAR por el archivo REAL
ffprobe -v error -show_entries format=duration:stream=index,codec_type,codec_name,width,height -of json "$VIDEO"
```

## C. Primera pasada recomendada — clips directamente del original

```bash
cd ~/git/ai-local-clipping-
source .venv/bin/activate
VIDEO="$HOME/Videos/grabacion_n1.mkv"  # CAMBIAR
mkdir -p "$HOME/Videos/n1/clips-original"
clips "$VIDEO" \
  --style educar --clips 8 \
  --min-duration 25 --max-duration 55 \
  --diagram-zoom auto --split-webcam auto \
  --render-dir "$HOME/Videos/n1/clips-original" \
  -o "$HOME/Videos/n1/clips-original/clips.json" \
  --resume
```

**Si conoces la URL pública del original más adelante:** agregar `--source-url 'https://youtu.be/ID_REAL'` solo si corresponde a esta línea temporal. No usar un ID inventado ni para el original ni para el editado.

## D. Alternativa de encuadre cuando código/diapositivas se recortan

```bash
clips "$VIDEO" \
  --style educar --clips 8 --min-duration 25 --max-duration 55 \
  --framing fit --diagram-zoom auto --split-webcam auto \
  --render-dir "$HOME/Videos/n1/clips-fit" \
  -o "$HOME/Videos/n1/clips-fit/clips.json" \
  --resume
```

El modo `fit` puede dejar texto pequeño. Comparar video vertical en teléfono antes de publicarlo.

## E. Opcional: probar audio conservador y efectos menos intrusivos

```bash
clips "$VIDEO" \
  --style educar --clips 5 --min-duration 25 --max-duration 55 \
  --audio-mode studio --viral-fx off \
  --render-dir "$HOME/Videos/n1/clips-estudio" \
  -o "$HOME/Videos/n1/clips-estudio/clips.json" \
  --resume
```

## F. B10 · Edición opcional del video largo (NO sustituye revisión)

```bash
SESION="$HOME/Videos/n1/sesion-b10"
clips "$VIDEO" \
  --source-edit only --source-edit-session "$SESION" \
  --source-edit-profile conservative --resume
clips "$SESION" --source-edit review
clips "$SESION" --source-edit review --source-edit-action compare
```

Abre `edit_report.html` según la ruta informada por el programa y revisa visual/audio. **Solo si existe versión `v001`** y está validada para ti:

```bash
clips "$SESION" \
  --source-edit-session "$SESION" \
  --clip-source edited --source-edit-version v001 \
  --style educar --clips 8 --min-duration 25 --max-duration 55 \
  --render-dir "$HOME/Videos/n1/clips-editado" \
  -o "$HOME/Videos/n1/clips-editado/clips.json" \
  --resume
```

El modo editado cambia la cronología; conserva ambos manifiestos y no traslades automáticamente el `t=...` del original.

## G. Inspección de archivos generados

```bash
find "$HOME/Videos/n1/clips-original" -maxdepth 2 -type f | sort
python3 -m json.tool "$HOME/Videos/n1/clips-original/clips.json" | less
# revisar junto a cada clip .mp4, .srt, .txt y .json + *.run.json
```

Las rutas/archivos concretos dependen de qué terminó generándose; si falla la corrida, leer el informe y no asumir que existen MP4.

## H. B09 · Analítica editorial, solo tras revisión/publicación

```bash
clips-social --help
clips-social init
clips-social import --clips "$HOME/Videos/n1/clips-original/clips.json"
clips-social report --window 24h
clips-social dashboard
```

Para métricas reales importa un CSV exportado o armado desde datos observados; **no** reutilices `metrics.example.csv` como medición real ni asumas que TikTok entrega retención vía API.

## I. Edición manual de respaldo, si necesitas corregir cortes

Toma inicio y fin reales desde el reproductor, y recorta en una carpeta nueva con FFmpeg. Ejemplo de **sintaxis**, no de timestamps constatados:

```bash
ffmpeg -ss 00:53:00 -i "$VIDEO" -t 00:00:45 \
  -c:v libx264 -c:a aac "$HOME/Videos/n1/corte-manual-ejemplo.mp4"
```

Ajusta el tiempo de la grabación real antes de ejecutar. Este comando no realiza encuadre 9:16, subtítulos ni edición semántica.
