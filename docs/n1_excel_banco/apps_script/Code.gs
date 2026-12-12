/**
 * N1 · Automatización de gastos bancarios desde Gmail hacia Google Sheets
 * Autor: Marco Cerda (@bodegafresh_dev) · NERQIA SpA
 *
 * Requisitos en Gmail:
 * 1. Crear etiquetas:
 *    - Auto-Banco/Por-Procesar
 *    - Auto-Banco/Procesados
 *    - Auto-Banco/Revision-Manual
 * 2. Crear un filtro en Gmail que asigne "Auto-Banco/Por-Procesar" a los avisos bancarios.
 */

const CONFIG = {
  LABEL_PENDIENTE: 'Auto-Banco/Por-Procesar',
  LABEL_PROCESADO: 'Auto-Banco/Procesados',
  LABEL_REVISION: 'Auto-Banco/Revision-Manual',
  HOJA_GASTOS: 'Gastos',
  HOJA_REVISION: 'Revision',
  MAX_HILOS_POR_EJECUCION: 30
};

function procesarCorreosBancarios() {
  const labelPendiente = obtenerOCrearEtiqueta_(CONFIG.LABEL_PENDIENTE);
  const labelProcesado = obtenerOCrearEtiqueta_(CONFIG.LABEL_PROCESADO);
  const labelRevision = obtenerOCrearEtiqueta_(CONFIG.LABEL_REVISION);

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hojaGastos = prepararHoja_(ss, CONFIG.HOJA_GASTOS, [
    'ID_Unico', 'Fecha_Compra', 'Comercio', 'Monto_CLP', 'Autorizacion', 'Asunto', 'Fecha_Registro'
  ]);
  const hojaRevision = prepararHoja_(ss, CONFIG.HOJA_REVISION, [
    'Fecha_Revision', 'Asunto', 'Remitente', 'Motivo'
  ]);

  const idsExistentes = cargarIdsExistentes_(hojaGastos);
  const threads = labelPendiente.getThreads(0, CONFIG.MAX_HILOS_POR_EJECUCION);

  let agregados = 0;
  let duplicados = 0;
  let aRevision = 0;

  threads.forEach(thread => {
    const messages = thread.getMessages();
    let hiloTieneError = false;

    messages.forEach(msg => {
      const cuerpo = msg.getPlainBody();
      const asunto = msg.getSubject();
      const remitente = msg.getFrom();

      const datos = extraerDatosCorreo_(cuerpo);
      if (!datos) {
        hiloTieneError = true;
        hojaRevision.appendRow([new Date(), asunto, remitente, 'Formato no reconocido - requiere revisión manual']);
        aRevision++;
        Logger.log(`[A REVISION] ${asunto}`);
        return;
      }

      const idUnico = generarHashCorto_(`${datos.autorizacion}|${datos.fecha}|${datos.monto}`);
      if (idsExistentes.has(idUnico)) {
        duplicados++;
        Logger.log(`[OMITIDO DUPLICADO] ${datos.comercio} ($${datos.monto}) -> ${idUnico}`);
        return;
      }

      idsExistentes.add(idUnico);
      hojaGastos.appendRow([
        idUnico,
        datos.fecha,
        datos.comercio,
        datos.monto,
        datos.autorizacion,
        asunto,
        new Date()
      ]);
      agregados++;
      Logger.log(`[AGREGADO] ${datos.fecha} | ${datos.comercio} | $${datos.monto}`);
    });

    // Actualizar máquina de estados en Gmail
    thread.removeLabel(labelPendiente);
    if (hiloTieneError) {
      thread.addLabel(labelRevision);
    } else {
      thread.addLabel(labelProcesado);
    }
  });

  Logger.log(`Resumen -> Agregados: ${agregados} | Duplicados bloqueados: ${duplicados} | A revisión: ${aRevision}`);
}

function extraerDatosCorreo_(cuerpo) {
  const mMonto = cuerpo.match(/Monto:\s*\$?([\d\.]+)/i);
  const mComercio = cuerpo.match(/Comercio:\s*(.+)/i);
  const mFecha = cuerpo.match(/Fecha:\s*([\d/]+\s[\d:]+)/i);
  const mAuth = cuerpo.match(/Codigo de autorizacion:\s*([A-Z0-9-]+)/i);

  if (!mMonto || !mComercio || !mFecha || !mAuth) {
    return null;
  }

  return {
    monto: parseInt(mMonto[1].replace(/\./g, ''), 10),
    comercio: mComercio[1].trim(),
    fecha: mFecha[1].trim(),
    autorizacion: mAuth[1].trim()
  };
}

function generarHashCorto_(texto) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8);
  return digest
    .map(b => ('0' + (b & 0xff).toString(16)).slice(-2))
    .join('')
    .substring(0, 12);
}

function obtenerOCrearEtiqueta_(nombre) {
  return GmailApp.getUserLabelByName(nombre) || GmailApp.createLabel(nombre);
}

function prepararHoja_(ss, nombre, encabezados) {
  let hoja = ss.getSheetByName(nombre);
  if (!hoja) {
    hoja = ss.insertSheet(nombre);
    hoja.appendRow(encabezados);
    hoja.getRange(1, 1, 1, encabezados.length).setFontWeight('bold');
  }
  return hoja;
}

function cargarIdsExistentes_(hoja) {
  const ids = new Set();
  const ultimaFila = hoja.getLastRow();
  if (ultimaFila < 2) return ids;

  const valores = hoja.getRange(2, 1, ultimaFila - 1, 1).getValues();
  valores.forEach(fila => {
    if (fila[0]) ids.add(String(fila[0]).trim());
  });
  return ids;
}
