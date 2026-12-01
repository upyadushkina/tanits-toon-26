/**
 * Tanits Toon 2026 — Room of Wishes
 * Google Apps Script bridge → spreadsheet Applications tab.
 *
 * SETUP (one-time — required for Cloudflare / GitHub Pages):
 * 1. Open:
 *    https://docs.google.com/spreadsheets/d/1c6eFs2ZeNwCqYBo7SYYyXtlDpdT2bw8NVlXF88CKAkw/edit
 * 2. Extensions → Apps Script
 * 3. Delete any old code, paste THIS entire file, Save (Ctrl/Cmd+S)
 * 4. Deploy → New deployment → Type: Web app
 *    - Description: tanits-toon-bridge
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Authorize, then copy the Web App URL
 *    (looks like https://script.google.com/macros/s/XXXX/exec)
 * 6. Paste that URL into shared.js as SHEETS_WEBAPP_URL
 * 7. Redeploy (New version) whenever you change this script
 *
 * The game queues failed submits in localStorage and retries on every page load.
 */

var SHEET_ID = '1c6eFs2ZeNwCqYBo7SYYyXtlDpdT2bw8NVlXF88CKAkw';
var SHEET_NAME = 'Applications';

var HEADERS = [
  'timestamp',
  'leadName',
  'leadPhone',
  'leadTelegram',
  'leadEmail',
  'leadLinks',
  'leadLocation',
  'characterId',
  'teamMembers',
  'developmentStage',
  'formatTags',
  'formatOther',
  'roomConcept',
  'ritualDescription',
  'wishName',
  'wishMood',
  'wishMeaning',
  'wishSample',
  'wishPalette',
  'wishPrompt',
  'extraNotes',
  'wishImage'
];

function doPost(e) {
  try {
    var data = parseBody_(e);
    appendApplication_(data);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** Also supports GET ?payload=... for retry beacons */
function doGet(e) {
  try {
    if (e && e.parameter && e.parameter.payload) {
      var data = JSON.parse(e.parameter.payload);
      appendApplication_(data);
      return json_({ ok: true, written: true });
    }
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);
    return json_({
      ok: true,
      service: 'Tanits Toon Room of Wishes bridge',
      ready: true,
      sheetName: SHEET_NAME,
      sheetUrl: ss.getUrl(),
      rows: sheet ? Math.max(0, sheet.getLastRow() - 1) : 0
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    return JSON.parse(e.postData.contents);
  }
  if (e && e.parameter) return e.parameter;
  return {};
}

function asText_(v) {
  if (v == null) return '';
  if (Object.prototype.toString.call(v) === '[object Array]') return v.join(', ');
  if (typeof v === 'object') {
    try { return JSON.stringify(v); } catch (err) { return String(v); }
  }
  return String(v);
}

function appendApplication_(data) {
  data = data || {};
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  ensureHeaders_(sheet);
  // Make the Applications tab easy to find
  try { sheet.showSheet(); ss.setActiveSheet(sheet); } catch (err) {}

  var members = data.members || data.teamMembers || [];
  if (typeof members !== 'string') {
    try {
      members = (members || []).map(function (m) {
        if (typeof m === 'string') return m;
        return [m.name, m.telegram].filter(Boolean).join(' ');
      }).join('; ');
    } catch (err) {
      members = String(members);
    }
  }

  var formats = data.formatTags || '';
  if (Object.prototype.toString.call(formats) === '[object Array]') formats = formats.join(', ');

  var mood = data.wishMood || data.wishMoods || '';
  if (Object.prototype.toString.call(mood) === '[object Array]') mood = mood.join(', ');

  sheet.appendRow([
    asText_(data.submittedAt || new Date().toISOString()),
    asText_(data.leadName),
    asText_(data.leadPhone),
    asText_(data.leadTelegram),
    asText_(data.leadEmail),
    asText_(data.leadLinks),
    asText_(data.leadLocation),
    asText_(data.characterId),
    asText_(members),
    asText_(data.developmentStage),
    asText_(formats),
    asText_(data.formatOther),
    asText_(data.roomConcept),
    asText_(data.ritualDescription),
    asText_(data.wishName),
    asText_(mood),
    asText_(data.wishMeaning),
    asText_(data.wishSample || data.wishPreset || data.wishShape),
    asText_(data.wishPalette || data.palette),
    asText_(data.wishPrompt),
    asText_(data.extraNotes),
    asText_(data.wishImage)
  ]);
  SpreadsheetApp.flush();
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    return;
  }
  var existing = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (String(existing[0]).toLowerCase() !== 'timestamp') {
    sheet.insertRowBefore(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
