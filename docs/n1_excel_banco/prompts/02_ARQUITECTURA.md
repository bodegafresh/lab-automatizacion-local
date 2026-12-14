# Prompt 02 — Decisión de arquitectura EN VIVO

Sin crear archivos: compara (A) Gmail + Google Apps Script + Sheets, (B) Python local + archivos .eml + CSV y (C) Python + Gmail API OAuth + SQLite. Evalúa demostrabilidad desde cero, privacidad, permisos, complejidad y siguiente iteración. Recomienda el primer incremento más pequeño que tenga valor observable; hoy elegimos Python local + .eml + CSV, con interfaz de origen que en futuras sesiones permita conectar Gmail.

Diseña un contrato `Transaction` (fecha ISO, comercio, monto entero en CLP, moneda, origen, id_unico), entradas/salidas y errores explícitos. Propón 3 módulos como máximo y 4 pruebas. No generes todavía código. Incluye diagrama ASCII y define cómo detectar un duplicado sin confundir dos compras verdaderamente distintas. Si faltan identificadores fiables en el correo, plantea riesgo de falsos duplicados.
