# lab-automatizacion-local

Repositorio público de presentaciones, guiones y demos ejecutables en Python para los directos técnicos de **@bodegafresh_dev** y **NERQIA SpA**.

## Estructura del repositorio

```text
lab-automatizacion-local/
├── README.md
└── docs/
    └── n1_excel_banco/
        ├── README.md
        ├── slides.md
        ├── GUIA_DIRECTO.md
        └── demo/
            ├── procesar_gastos.py
            └── correos/
                ├── 01_compra_supermercado.eml
                ├── 02_compra_cafe.eml
                ├── 03_duplicado_reenviado.eml
                ├── 04_suscripcion_nube.eml
                └── 05_formato_nuevo_banco.eml
```

## Cómo exportar la presentación (`slides.md`) con Slidev

```bash
cd docs/n1_excel_banco
npx @slidev/cli slides.md
```
