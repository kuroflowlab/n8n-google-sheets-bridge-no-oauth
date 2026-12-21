/**
 * Zero-Cost n8n to Google Sheets Bridge (Starter Edition)
 * Brand: KuroFlowLab
 * Setup:
 *   1. Replace SECRET_TOKEN below with your own strong password.
 *   2. Click Deploy -> New deployment -> Web app.
 *   3. Execute as: Me | Who has access: Anyone.
 *   4. Copy the Web app URL (must end with /exec).
 */

const SECRET_TOKEN = "CHANGE_ME_TO_A_STRONG_SECRET_KEY";
const SHEET_NAME = "Log";

function doGet() {
  return buildJsonResponse({
    ok: true,
    service: "KuroFlow n8n-Sheets Bridge",
    message: "Endpoint is active. Send a POST request with JSON body and valid token."
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return buildJsonResponse({ ok: false, error: "Empty request body." });
    }

    const payload = JSON.parse(e.postData.contents);

    if (!payload.token || payload.token !== SECRET_TOKEN) {
      return buildJsonResponse({ ok: false, error: "Unauthorized: Invalid secret token." });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["Timestamp", "Title", "Category", "Notes", "Status"]);
      sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
    }

    const row = [
      new Date().toISOString(),
      String(payload.title || "Untitled"),
      String(payload.category || "General"),
      String(payload.notes || ""),
      String(payload.status || "Logged")
    ];

    sheet.appendRow(row);

    return buildJsonResponse({
      ok: true,
      sheet: SHEET_NAME,
      rowAdded: sheet.getLastRow(),
      timestamp: row[0]
    });
  } catch (err) {
    return buildJsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    lock.releaseLock();
  }
}

function buildJsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
