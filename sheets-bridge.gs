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
  'leadTelegram',
  'leadEmail',
  'leadLinks',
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

function appendApplication_(data) {
  data = data || {};
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  ensureHeaders_(sheet);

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
  if (Array.isArray(formats)) formats = formats.join(', ');

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.leadName || '',
    data.leadTelegram || '',
    data.leadEmail || '',
    data.leadLinks || '',
    data.characterId || '',
    members,
    data.developmentStage || '',
    formats,
    data.formatOther || '',
    data.roomConcept || '',
    data.ritualDescription || '',
    data.wishName || '',
    data.wishMood || '',
    data.wishMeaning || '',
    data.wishSample || data.wishPreset || data.wishShape || '',
    data.wishPalette || '',
    data.wishPrompt || '',
    data.extraNotes || '',
    data.wishImage || ''
  ]);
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
