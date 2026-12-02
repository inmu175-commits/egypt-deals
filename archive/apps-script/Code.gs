/**
 * Egypt Deals Guide - support + events endpoint.
 *
 * RECONSTRUCTION, not the original deployment source. Written from the payloads the app sends
 * (see README.md in this folder). Use it to rebuild the endpoint if the original is lost.
 *
 * Deploy: Web app, execute as "me", access "anyone". Then GET the /exec URL; it must answer "ok".
 */

var SHEET_ID = PropertiesService.getScriptProperties().getProperty('SHEET_ID') || '';
var NOTIFY_EMAIL = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '';
var SHEET_NAME = 'Reports';
var EVENTS_SHEET = 'Events';

function doGet() {
  return ContentService.createTextOutput('ok').setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body.kind === 'event') {
      appendRow(EVENTS_SHEET, ['time', 'event', 'id', 'ua'], [new Date(), clip(body.event, 40), clip(body.id, 80), clip(body.ua, 160)]);
    } else if (body.kind === 'report') {
      appendRow(SHEET_NAME,
        ['time', 'type', 'name', 'contact', 'message', 'ref', 'ua'],
        [new Date(), clip(body.type, 20), clip(body.name, 80), clip(body.contact, 120), clip(body.message, 2000), clip(body.ref, 300), clip(body.ua, 160)]);
      if (NOTIFY_EMAIL) {
        MailApp.sendEmail(NOTIFY_EMAIL, 'Egypt Deals: ' + clip(body.type, 20) + ' from ' + clip(body.name, 40),
          clip(body.message, 2000) + '\n\ncontact: ' + clip(body.contact, 120) + '\nref: ' + clip(body.ref, 300));
      }
    }
    return ContentService.createTextOutput('ok').setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService.createTextOutput('err').setMimeType(ContentService.MimeType.TEXT);
  }
}

function appendRow(name, headers, values) {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  sh.appendRow(values);
}

function clip(v, n) {
  return String(v == null ? '' : v).slice(0, n);
}
