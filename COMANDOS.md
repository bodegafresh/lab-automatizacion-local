# Comandos para grabar N1 en Fedora — ejecutar EN VIVO

## A. Integrar este paquete (antes de transmitir, solo instalación del material editorial)

> El ZIP incluye rutas relativas directamente a la raíz; no añade otra carpeta raíz.

```bash
cd ~/git/lab-automatizacion-local
git status --short
# Si el ZIP está en ~/Descargas:
unzip -o ~/Descargas/lab-automatizacion-local-N1-v2.zip -d .
git diff --stat
```

Esto instala diapositivas, guiones y prompts; **no crea ni ejecuta** la solución. No elimines los materiales que ya tenías. Opcional: `git diff` para inspeccionar. Si hay cambios locales importantes, no uses `-o` sin respaldo.

## B. Presentación (inicio del directo)

```bash
cd ~/git/lab-automatizacion-local/docs/n1_excel_banco
npx --yes @slidev/cli slides.md --open
```

Si Slidev reporta problemas de estilos, basta el contenido de `slides.md`; no se requiere CSS separado. Para mostrar en OBS: compartir ventana del navegador; ocultar notificaciones y credenciales.

## C. Primer bloque técnico: verificar herramientas (en cámara)

```bash
cd ~/git/lab-automatizacion-local
pwd
python3 --version
git --version
command -v ollama || true
command -v opencode || true
curl -fsS http://127.0.0.1:11434/api/tags || true
```

Si falta Ollama: **consulta el instalador oficial y explica lo que ejecutas**. En Fedora puede instalarse desde paquetes compatibles, según versión, o con `curl -fsSL https://ollama.com/install.sh | sh`; **no pegar código remoto sin inspección**. En equipos ya configurados, solo levantar/verificar servicio. Si falta OpenCode, instala siguiendo https://opencode.ai/docs y comprueba `opencode --version`. Esta instalación puede requerir red.

```bash
ollama --version
ollama list
# Solo si no hay modelo local apropiado: descarga uno de programación que tu equipo soporte.
# Ejemplo orientativo, confirma nombre y memoria disponible antes de iniciar:
ollama pull qwen2.5-coder:7b
ollama run qwen2.5-coder:7b
```

Ollama no necesariamente utilizará GPU. Verifica `ollama ps` y los logs antes de afirmar aceleración. Un modelo pequeño puede tener limitaciones para herramientas/agentes.

## D. OpenCode con Ollama

La integración recomendada por Ollama se puede iniciar, si tu versión la soporta, con:

```bash
ollama launch opencode
```

Si no funciona: abre OpenCode (`opencode`), consulta `/models` y configura proveedor Ollama siguiendo https://opencode.ai/docs/providers y https://docs.ollama.com/integrations/opencode. En local, el servicio suele utilizar `127.0.0.1:11434`. **Comprueba modelo y proveedor en pantalla**; no asumas que el agente está usando IA local si seleccionaste un proveedor remoto. Nunca expongas un API key en OBS.

## E. Crear el workspace desde CERO (en cámara)

```bash
cd ~/git/lab-automatizacion-local/docs/n1_excel_banco/live_workspace
mkdir -p src tests samples out
python3 -m venv .venv
source .venv/bin/activate
python --version
printf 'venv/\n.venv/\nout/\n.env\n' > .gitignore
```

Nota: no necesitas dependencias de terceros para el primer MVP. El programa y las pruebas se escribirán durante la transmisión con ayuda de OpenCode. Pide un `pyproject.toml` solo si aparece una razón concreta.

## F. Prompts de descubrimiento (en cámara)

```bash
cat ../prompts/01_DESCUBRIMIENTO.md
cat ../prompts/02_ARQUITECTURA.md
cat ../prompts/03_IMPLEMENTACION.md
cat ../prompts/04_PRUEBAS_Y_REVISION.md
```

Pega un prompt a la vez en OpenCode, revisa su propuesta y limita el alcance. Si la interacción con el modelo falla, construye manualmente `src/parser.py` y `src/main.py` siguiendo `GUIA_IMPLEMENTACION_MANUAL.md`. No ejecutar comandos generados por IA sin leerlos.

## G. Verificación visible durante la grabación

```bash
python -m unittest discover -s tests -v
python src/main.py --help
# Después de que hayas creado un correo de ejemplo en samples/:
python src/main.py samples/compra.eml --output out/movimientos.csv
cat out/movimientos.csv
# Repetir comando para demostrar idempotencia (el número de filas no aumenta).
python src/main.py samples/compra.eml --output out/movimientos.csv
cat out/movimientos.csv
```

Los comandos de `src/main.py` son **contrato objetivo**, no archivos preexistentes. Si OpenCode eligió otros nombres, ajusta las rutas en directo y muestra la razón. No muevas datos privados al repositorio.

## H. Publicación consciente

```bash
cd ~/git/lab-automatizacion-local
git status
git diff --check
git diff --stat
# Solo después de revisar el contenido y asegurar que no hay secretos:
git add README.md COMANDOS.md docs/ROADMAP_PRESENTACIONES.md docs/n1_excel_banco
git status --short
git commit -m 'docs(n1): live build from scratch with Ollama and OpenCode'
git push origin main
```

Si `live_workspace` contiene gastos reales, `.env` o secretos, NO publicar. Git rastrea archivos agregados de manera explícita; inspecciona `git diff --cached` antes de confirmar. No se requiere hacer push durante el directo.


## I. Después del directo: extraer clips con `ai-local-clipping-`

No se ejecuta durante la grabación. Consultar [`docs/n1_excel_banco/COMANDOS_CLIPPING.md`](docs/n1_excel_banco/COMANDOS_CLIPPING.md) para los comandos contrastados con el CLI actual (`--style educar`, B10 opcional, B09) y [`PLAN_POSTPRODUCCION.md`](docs/n1_excel_banco/PLAN_POSTPRODUCCION.md) para la revisión obligatoria.
