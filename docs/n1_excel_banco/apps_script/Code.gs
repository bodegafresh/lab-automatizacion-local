// Referencia para construir durante el directo. Solo correos ficticios LAB-N1.
const PEND = 'Auto-Banco/Por-Procesar';
const DONE = 'Auto-Banco/Procesados';
const REVIEW = 'Auto-Banco/Revision-Manual';
function etiqueta(n) { return GmailApp.getUserLabelByName(n) || GmailApp.createLabel(n); }
function hoja(ss,n,headers) { const h=ss.getSheetByName(n)||ss.insertSheet(n); if(!h.getLastRow()) h.appendRow(headers); return h; }
function extraer(body) {
  const m=body.match(/^Monto:\s*\$?([\d.]+)\s*$/im), c=body.match(/^Comercio:[ \t]*(.+)$/im), f=body.match(/^Fecha:[ \t]*(\d{2}\/\d{2}\/\d{4} \d{2}:\d{2})[ \t]*$/im), a=body.match(/^Codigo de autorizacion:[ \t]*([A-Z0-9-]+)[ \t]*$/im);
  if(!m||!c||!f||!a||! /^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(m[1])) return null;
  const monto=Number(m[1].replace(/\./g,''));
  const [d,mo,y,h,mi]=f[1].split(/[\/ :]/).map(Number); const date=new Date(y,mo-1,d,h,mi);
  if(!Number.isSafeInteger(monto)||monto<=0||date.getFullYear()!==y||date.getMonth()!==mo-1||date.getDate()!==d||date.getHours()!==h||date.getMinutes()!==mi) return null;
  return {fecha:f[1],mes:`${y}-${String(mo).padStart(2,'0')}`,comercio:c[1].trim(),monto,auth:a[1].toUpperCase()};
}
function hash(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8).map(b=>('0'+(b&255).toString(16)).slice(-2)).join(''); }
function seguro(s) { return /^[=+\-@]/.test(s)?"'"+s:s; }
function filas(h) { return h.getLastRow()>1?h.getRange(2,1,h.getLastRow()-1,h.getLastColumn()).getValues():[]; }
function totalMes(h,mes) { return filas(h).filter(r=>String(r[4])===mes).reduce((s,r)=>s+Number(r[2]),0); }
function procesarCorreosBancarios() {
  const lock=LockService.getScriptLock(); if(!lock.tryLock(5000)) return;
  try {
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    const g=hoja(ss,'Gastos',['Fecha','Comercio','Monto_CLP','Estado','Mes','ID','Autorizacion']);
    const r=hoja(ss,'Revision',['Fecha','Asunto','Motivo','ID mensaje']);
    g.getRange('A:A').setNumberFormat('@'); g.getRange('E:F').setNumberFormat('@');
    const ids=new Set(filas(g).map(x=>String(x[5]))), revisados=new Set(filas(r).map(x=>String(x[3])));
    const p=etiqueta(PEND), done=etiqueta(DONE), rev=etiqueta(REVIEW);
    for(const t of p.getThreads(0,30)) {
      let error=false;
      for(const msg of t.getMessages()) {
        if(!msg.getSubject().includes('LAB-N1')) continue;
        const x=extraer(msg.getPlainBody());
        if(!x) { error=true; if(!revisados.has(msg.getId())) { r.appendRow([new Date(),seguro(msg.getSubject()),'Formato no reconocido',msg.getId()]); revisados.add(msg.getId()); } continue; }
        const id=hash([x.auth,x.fecha,x.monto].join('|'));
        if(ids.has(id)) { console.log('Duplicado omitido'); continue; }
        g.appendRow([x.fecha,seguro(x.comercio),x.monto,'OK',x.mes,id,x.auth]); ids.add(id); SpreadsheetApp.flush();
        try { alerta(x,totalMes(g,x.mes)); } catch(e) { console.warn('Alerta no entregada; gasto registrado'); }
      }
      t.addLabel(error?rev:done); t.removeLabel(error?done:rev); t.removeLabel(p);
    }
  } finally { lock.releaseLock(); }
}
function alerta(x,total) {
  const p=PropertiesService.getScriptProperties(), token=p.getProperty('TELEGRAM_BOT_TOKEN'), chat=p.getProperty('TELEGRAM_CHAT_ID'); if(!token||!chat)return;
  const res=UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'post',contentType:'application/json',payload:JSON.stringify({chat_id:chat,text:`Gasto: ${x.comercio}\nMonto: $${x.monto}\nTotal ${x.mes}: $${total}`}),muteHttpExceptions:true});
  if(res.getResponseCode()!==200) throw new Error('Telegram no disponible');
}
function eliminarTrigger(){ ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='procesarCorreosBancarios').forEach(t=>ScriptApp.deleteTrigger(t)); }
function instalarTrigger(){ eliminarTrigger(); ScriptApp.newTrigger('procesarCorreosBancarios').timeBased().everyMinutes(15).create(); }
