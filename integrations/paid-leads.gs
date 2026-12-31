// Deploy from a dedicated Google Apps Script project. Call from the CRM worker.
function doPost(e) {
  const config = PropertiesService.getScriptProperties()
  const lead = JSON.parse(e.postData.contents)
  const secret = config.getProperty('SECRET')
  if (!secret || lead.secret !== secret || !lead.id ||
      !['Google Ads','Meta Ads'].includes(lead.visit.source)) throw Error('Invalid request')
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const book = SpreadsheetApp.openById(config.getProperty('SHEET_ID'))
    const sheet = book.getSheetByName('Paid') || book.insertSheet('Paid')
    if (!sheet.getLastRow()) {
      sheet.appendRow(['Lead ID','Day (IST)','Source','Patient','Mobile','Email','Landing page','Campaign'])
      sheet.setFrozenRows(1)
      sheet.getRange('A:H').setNumberFormat('@')
    }
    const daily = book.getSheetByName('Daily') || book.insertSheet('Daily')
    if (!daily.getRange('A1').getFormula()) {
      daily.getRange('A1').setFormula('=QUERY(Paid!A:C,"select B,count(A) where B is not null group by B pivot C label count(A) \'\'",1)')
    }
    if (!sheet.getRange('A:A').createTextFinder(lead.id).matchEntireCell(true).findNext()) {
      const day = Utilities.formatDate(new Date(lead.createdAt),'Asia/Kolkata','yyyy-MM-dd')
      const {name,phone,email} = lead.patient
      const {source,landingPage,campaign} = lead.visit
      sheet.appendRow([lead.id,day,source,name,phone,email,landingPage,campaign].map(v=>String(v||'').replace(/^([=+@-])/,"'$1")))
    }
    SpreadsheetApp.flush()
    return ContentService.createTextOutput('saved')
  } finally { lock.releaseLock() }
}
