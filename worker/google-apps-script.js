/**
 * Elarumi Investigates — private Google Sheets application receiver.
 *
 * Deploy as a Google Apps Script Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Store SPREADSHEET_ID and SHARED_SECRET in:
 *   Apps Script > Project Settings > Script Properties
 *
 * Never commit spreadsheet IDs, tokens, or applicant records to GitHub.
 */
const TAB_NAME = "Applications";
const HEADERS = [
  "Submitted at", "Reference", "Status", "Discord username", "Preferred name",
  "Roles", "Introduction", "Skills", "Examples URL", "Availability",
  "Collaboration", "Standards agreed"
];
const ALLOWED_ROLES = [
  "Open-source Research",
  "Source Verification",
  "Research Writing",
  "Technical Research",
  "Website Development",
  "Editorial Review",
  "Community Support"
];

function doPost(e) {
  const properties = PropertiesService.getScriptProperties();
  const expectedSecret = properties.getProperty("SHARED_SECRET");
  const spreadsheetId = properties.getProperty("SPREADSHEET_ID");

  if (!expectedSecret || !spreadsheetId) {
    return output({ ok: false, error: "Receiver is not configured." });
  }

  let body;
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  } catch (_) {
    return output({ ok: false, error: "Invalid JSON." });
  }

  if (typeof body.token !== "string" || body.token !== expectedSecret) {
    return output({ ok: false, error: "Unauthorised." });
  }

  const a = body.application;
  const action = body.action || "upsert";
  if (action === "delete") {
    if (!a || typeof a.reference !== "string" || !/^EI-(?:[A-F0-9]{8}|[A-F0-9]{32})$/i.test(a.reference)) {
      return output({ ok: false, error: "Invalid application reference." });
    }
    return deleteApplication(spreadsheetId, a.reference);
  }
  if (action !== "upsert") return output({ ok: false, error: "Unsupported action." });
  const validationError = validateApplication(a);
  if (validationError) return output({ ok: false, error: validationError });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    let sheet = spreadsheet.getSheetByName(TAB_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(TAB_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    } else {
      const existingHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getDisplayValues()[0];
      if (HEADERS.some((header, index) => existingHeaders[index] !== header)) {
        return output({ ok: false, error: "Spreadsheet headers do not match the expected layout." });
      }
    }

    const row = [
      a.submitted_at || "",
      a.reference,
      a.status || "pending",
      a.discord_username,
      a.preferred_name || "",
      a.roles.join(", "),
      a.introduction,
      a.skills || "",
      a.examples_url || "",
      a.availability,
      a.collaboration || "",
      "Yes"
    ].map(asSafeText);

    // Upsert by the unique application reference so retries do not duplicate rows.
    const lastRow = sheet.getLastRow();
    let targetRow = 0;
    if (lastRow >= 2) {
      const references = sheet.getRange(2, 2, lastRow - 1, 1).getDisplayValues();
      const index = references.findIndex(value => value[0] === a.reference);
      if (index !== -1) targetRow = index + 2;
    }

    if (targetRow) {
      sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([row]);
    } else {
      sheet.appendRow(row);
      targetRow = sheet.getLastRow();
    }

    sheet.getRange(targetRow, 1, 1, HEADERS.length).setWrap(true);
    return output({ ok: true, reference: a.reference, row: targetRow });
  } catch (error) {
    console.error("Application spreadsheet write failed:", error);
    return output({ ok: false, error: "Could not write application to spreadsheet." });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function deleteApplication(spreadsheetId, reference) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(TAB_NAME);
    if (!sheet || sheet.getLastRow() < 2) return output({ ok: true, deleted: false });
    const references = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getDisplayValues();
    const index = references.findIndex(value => value[0] === reference);
    if (index === -1) return output({ ok: true, deleted: false });
    sheet.deleteRow(index + 2);
    return output({ ok: true, deleted: true });
  } catch (error) {
    console.error("Application spreadsheet deletion failed:", error);
    return output({ ok: false, error: "Could not delete spreadsheet record." });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function validateApplication(a) {
  if (!a || typeof a !== "object" || Array.isArray(a)) {
    return "Application payload is missing.";
  }
  if (typeof a.reference !== "string" || !/^EI-(?:[A-F0-9]{8}|[A-F0-9]{32})$/i.test(a.reference)) {
    return "Invalid application reference.";
  }
  if (typeof a.discord_username !== "string" || !a.discord_username.trim() || a.discord_username.length > 100) {
    return "Invalid Discord username.";
  }
  if (typeof a.introduction !== "string" || !a.introduction.trim() || a.introduction.length > 2000) {
    return "Invalid introduction.";
  }
  if (!Array.isArray(a.roles) || a.roles.length < 1 || a.roles.some(role => !ALLOWED_ROLES.includes(role))) {
    return "Invalid roles.";
  }
  if (typeof a.availability !== "string" || !a.availability.trim() || a.availability.length > 80) {
    return "Invalid availability.";
  }
  if (a.standards_agreed !== true) return "Standards agreement is required.";

  const optionalLimits = {
    preferred_name: 100,
    skills: 1500,
    collaboration: 500
  };
  for (const [field, limit] of Object.entries(optionalLimits)) {
    if (a[field] != null && (typeof a[field] !== "string" || a[field].length > limit)) {
      return "Invalid " + field + ".";
    }
  }
  if (a.examples_url != null && a.examples_url !== "") {
    if (typeof a.examples_url !== "string" || a.examples_url.length > 2048 ||
        !/^https?:\/\//i.test(a.examples_url)) {
      return "Invalid examples URL.";
    }
  }
  if (a.status != null && !["pending", "reviewing", "waitlisted", "accepted", "declined"].includes(a.status)) {
    return "Invalid application status.";
  }
  return null;
}

function asSafeText(value) {
  const text = String(value == null ? "" : value);
  // Prefix formula-like applicant text so Sheets stores it as text, not a formula.
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function output(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
