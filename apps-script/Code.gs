// Choir BBQ RSVP -> Google Sheet
// Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone).

const SHEET_NAME = 'Responses';
const NOTIFY_EMAIL = '';   // optional: put your email here to get a message for every new response

const COLUMNS = [
  ['time',    'समय'],
  ['name',    'नाम'],
  ['status',  'स्थिति'],
  ['partner', 'जीवनसाथी'],
  ['kids',    'छोराछोरी'],
  ['parents', 'बुबा/आमा'],
  ['total',   'कुल जना'],
  ['food',    'नखाने खाना'],
  ['bring',   'ल्याउन सक्ने'],
  ['note',    'सन्देश']
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const p = (e && e.parameter) || {};
    if (p.website) return out({ ok: true });            // hidden spam-trap field: real people leave it empty
    if (!p.name || !String(p.name).trim()) return out({ ok: false, error: 'name required' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(COLUMNS.map(c => c[1]));
      sh.setFrozenRows(1);
    }
    sh.appendRow(COLUMNS.map(c => c[0] === 'time' ? new Date() : clean(p[c[0]])));

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New BBQ response: ' + clean(p.name),
        COLUMNS.slice(1).map(c => c[1] + ': ' + clean(p[c[0]])).join('\n'));
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, message: 'RSVP endpoint is running' }); }

// Trim, cap the length, and stop text that starts with = + - @ from being read as a spreadsheet formula.
function clean(v) {
  v = v == null ? '' : String(v).slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
