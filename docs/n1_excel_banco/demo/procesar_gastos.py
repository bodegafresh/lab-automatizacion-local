import csv
import email
import glob
import hashlib
import os
import re
from email import policy

CARPETA_CORREOS = "correos"
CSV_VALIDOS = "gastos_ordenados.csv"
CSV_REVISION = "revision_manual.csv"


def cargar_ids_existentes(ruta_csv: str) -> set[str]:
    ids: set[str] = set()
    if os.path.exists(ruta_csv):
        with open(ruta_csv, newline="", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                ids.add(row["id_unico"])
    return ids


def extraer_datos(ruta_eml: str):
    with open(ruta_eml, "rb") as f:
        msg = email.message_from_binary_file(f, policy=policy.default)
    cuerpo = msg.get_body(preferencelist=("plain",)).get_content()

    m_monto = re.search(r"Monto:\s*\$?([\d\.]+)", cuerpo)
    m_comercio = re.search(r"Comercio:\s*(.+)", cuerpo)
    m_fecha = re.search(r"Fecha:\s*([\d/]+\s[\d:]+)", cuerpo)
    m_auth = re.search(r"Codigo de autorizacion:\s*([A-Z0-9-]+)", cuerpo)

    if not (m_monto and m_comercio and m_fecha and m_auth):
        return None, {
            "archivo": os.path.basename(ruta_eml),
            "asunto": msg["subject"],
            "motivo": "Formato no reconocido - requiere revision humana",
        }

    monto = int(m_monto.group(1).replace(".", ""))
    comercio = m_comercio.group(1).strip()
    fecha = m_fecha.group(1).strip()
    auth = m_auth.group(1).strip()
    id_unico = hashlib.sha256(f"{auth}|{fecha}|{monto}".encode()).hexdigest()[:12]

    return {
        "id_unico": id_unico,
        "fecha": fecha,
        "comercio": comercio,
        "monto_clp": monto,
        "autorizacion": auth,
    }, None


def main() -> None:
    existentes = cargar_ids_existentes(CSV_VALIDOS)
    nuevos, revisiones, duplicados = [], [], 0

    for ruta in sorted(glob.glob(os.path.join(CARPETA_CORREOS, "*.eml"))):
        registro, error = extraer_datos(ruta)
        if error:
            revisiones.append(error)
            print(f"[A REVISION] {error['archivo']} -> {error['motivo']}")
            continue
        if registro["id_unico"] in existentes:
            duplicados += 1
            print(f"[OMITIDO DUPLICADO] {registro['comercio']} (${registro['monto_clp']}) -> {registro['id_unico']}")
            continue
        existentes.add(registro["id_unico"])
        nuevos.append(registro)
        print(f"[AGREGADO] {registro['fecha']} | {registro['comercio']} | ${registro['monto_clp']}")

    escribir_header = not os.path.exists(CSV_VALIDOS)
    with open(CSV_VALIDOS, "a", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["id_unico", "fecha", "comercio", "monto_clp", "autorizacion"])
        if escribir_header:
            writer.writeheader()
        writer.writerows(nuevos)

    with open(CSV_REVISION, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["archivo", "asunto", "motivo"])
        writer.writeheader()
        writer.writerows(revisiones)

    print(f"\nResumen -> Nuevos: {len(nuevos)} | Duplicados bloqueados: {duplicados} | A revision: {len(revisiones)}")


if __name__ == "__main__":
    main()
