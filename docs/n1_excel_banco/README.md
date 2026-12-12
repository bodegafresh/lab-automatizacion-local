# N1 · Tu Excel se llena solo cuando llega el correo del banco

Material de apoyo, diapositivas (`slides.md`), escaleta de directo (`GUIA_DIRECTO.md`) y entorno reproducible con datos 100 % ficticios (`demo/`) para extraer gastos desde avisos bancarios `.eml` hacia CSV/Calc sin entregar contraseñas ni subir datos financieros a la nube.

## Ejecutar la demo local

```bash
cd demo
python3 procesar_gastos.py
```

Salidas generadas:
- `gastos_ordenados.csv`: movimientos válidos deduplicados mediante hash SHA-256.
- `revision_manual.csv`: correos con formato distinto aislados para inspección humana.
