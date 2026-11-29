/**
 * Elarumi Investigates — private application-sheet receiver.
 *
 * Deploy as a Google Apps Script Web App:
 * - Execute as: Me
 * - Who has access: Anyone (the shared secret below authenticates requests)
 *
 * Store SPREADSHEET_ID and SHARED_SECRET in Project Settings > Script Properties.
 * Do not put either value in the public GitHub repository.
 */
const TAB_NAME = "Applications";
const HEADERS = [
  "Submitted at", "Reference", "Status", "Discord username", "Preferred name",
  "Roles", "Introduction", "Skills", "Examples URL", "Availability",
  "Collaboration", "Standards agreed"
];

function doPost(e) {
  const properties = PropertiesService.getScriptProperties();
  const expected = properties.getProperty("SHARED_SECRET");
  const spreadsheetId = properties.getProperty("SPREADSHEET_ID");

  if (!expected || !spreadsheetId) return output({ ok: false, error: "Receiver is not configured." });
  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  } catch (_) {
    return output({ ok: false, error: "Invalid JSON." });
  }
  if (!body.token || body.token !== expected) return output({ ok: false, error: "Unauthorised." });

  const a = body.application || {};
  if (!a.reference || !a.discord_username || !a.introduction || !Array.isArray(a.roles)) {
    return output({ ok: false, error: "Required application fields are missing." });
  }

  try {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      let sheet = spreadsheet.getSheetByName(TAB_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(TAB_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      }

      const row = [
        a.submitted_at || "", a.reference, a.status || "pending",
        a.discord_username || "", a.preferred_name || "",
        (a.roles || []).join(", "), a.introduction || "", a.skills || "",
        a.examples_url || "", a.availability || "", a.collaboration || "",
        a.standards_agreed === true ? "Yes" : "No"
      ].map(asSafeText);

      const lastRow = sheet.getLastRow();
      let targetRow = 0;
      if (lastRow >= 2) {
        const refs = sheet.getRange(2, 2, lastRow - 1, 1).getDisplayValues();
        const index = refs.findIndex(r => r[0] === String(a.reference));
        if (index >= 0) targetRow = index + 2;
      }
      if (targetRow) {
        sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([row]);
      } else {
        sheet.appendRow(row);
        targetRow = sheet.getLastRow();
      }
      sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), HEADERS.length).setWrap(true);
      return output({ ok: true, reference: a.reference, row: targetRow });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    return output({ ok: false, error: "Could not write application to spreadsheet." });
  }
}

function asSafeText(value) {
  const text = String(value == null ? "" : value);
  // Prevent applicant-provided values from being interpreted as spreadsheet formulas.
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function output(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
