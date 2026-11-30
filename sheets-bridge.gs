/**
 * Tanits Toon 2026 — Room of Wishes
 * Google Apps Script bridge for the application game.
 *
 * SETUP (one-time):
 * 1. Open the spreadsheet:
 *    https://docs.google.com/spreadsheets/d/1c6eFs2ZeNwCqYBo7SYYyXtlDpdT2bw8NVlXF88CKAkw/edit
 * 2. Extensions → Apps Script
 * 3. Paste this entire file, save
 * 4. Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL
 * 6. Paste it into index.html as SHEETS_WEBAPP_URL
 *
 * The script creates a header row automatically on first submit.
 */

var SHEET_NAME = 'Applications';

function doPost(e) {
  try {
    var data = {};
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    }

    var ss = SpreadsheetApp.openById('1c6eFs2ZeNwCqYBo7SYYyXtlDpdT2bw8NVlXF88CKAkw');
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    ensureHeaders_(sheet);

    sheet.appendRow([
      new Date().toISOString(),
      data.leadName || '',
      data.leadPhone || '',
      data.leadTelegram || '',
      data.leadLinks || '',
      data.teamMembers || '',
      data.developmentStage || '',
      data.projectDescription || '',
      data.wishName || '',
      data.wishMood || '',
      data.wishMeaning || '',
      data.formatTags || data.formatTag || '',
      data.roomConcept || '',
      data.ritualDescription || '',
      data.wishPreset || '',
      data.wishShape || '',
      data.wishPalette || '',
      data.wishPrompt || '',
      data.kidsQuest || '',
      data.extraNotes || '',
      data.wishImage || ''
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({
    ok: true,
    service: 'Tanits Toon Room of Wishes bridge',
    ready: true
  });
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() > 0) return;
  sheet.appendRow([
    'timestamp',
    'leadName',
    'leadPhone',
    'leadTelegram',
    'leadLinks',
    'teamMembers',
    'developmentStage',
    'projectDescription',
    'wishName',
    'wishMood',
    'wishMeaning',
    'formatTags',
    'roomConcept',
    'ritualDescription',
    'wishPreset',
    'wishShape',
    'wishPalette',
    'wishPrompt',
    'kidsQuest',
    'extraNotes',
    'wishImage'
  ]);
  sheet.setFrozenRows(1);
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
