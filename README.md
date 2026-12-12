# lab-automatizacion-local

Scripts, presentaciones y demos reproducibles en **Google Apps Script**, **Python** e **IA local** para automatizar finanzas personales, documentos y tareas diarias sin pagar suscripciones ni subir datos a la nube. Material de los directos de **@bodegafresh_dev** y **NERQIA SpA**.

## Estructura del repositorio

```text
lab-automatizacion-local/
├── README.md
└── docs/
    ├── ROADMAP_PRESENTACIONES.md
    └── n1_excel_banco/
        ├── README.md
        ├── slides.md
        ├── GUIA_DIRECTO.md
        ├── GUION_DETALLADO_N1.md
        ├── apps_script/
        │   └── Code.gs
        └── demo_python/
            ├── procesar_gastos.py
            └── correos/
                ├── 01_compra_supermercado.eml
                ├── 02_compra_cafe.eml
                ├── 03_duplicado_reenviado.eml
                ├── 04_suscripcion_nube.eml
                └── 05_formato_nuevo_banco.eml
```

## Cómo visualizar la presentación (`slides.md`) con Slidev

```bash
cd docs/n1_excel_banco
npx @slidev/cli slides.md --open
```
