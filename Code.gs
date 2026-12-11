// SurokkhaTEX orders backend (Google Apps Script).
// Saves every B2B and B2C pre-order to this Google Sheet and returns live totals.
// Setup: see README.md, step 2.

const ORDERS = "Preorders";
const HEAD = ["Time", "ID", "Buyer", "Hospital / clinic", "Beds", "Role", "Name", "Phone", "Address", "Items", "Pieces", "Total (Tk)", "Payment", "bKash TrxID", "Verified", "Show name", "Buyer type"];

function sheet_(name, header) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(header); sh.setFrozenRows(1); }
  return sh;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const items = (d.items || []).map(function (i) { return i.name + " x" + i.qty; }).join(", ");
    sheet_(ORDERS, HEAD).appendRow([new Date(), d.id, d.buyer, d.org || "", d.beds || "", d.role || "", d.name, "'" + d.phone, d.address, items, d.units, d.total, d.pay, d.trx || "", "NO", d.showname === "yes" ? "YES" : "NO", d.buyer === "B2B" ? (d.role || "Hospital") : (d.who || "Individual")]);
  } finally { lock.releaseLock(); }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

// Live counter: counts only rows you marked "YES" in the Verified column
// (after you check the TrxID in your bKash merchant app, or confirm a cash order by phone).
function doGet(e) {
  const rows = sheet_(ORDERS, HEAD).getDataRange().getValues().slice(1).filter(function (r) { return String(r[14]).toUpperCase() === "YES"; });
  const out = { orders: rows.length, units: rows.reduce(function (s, r) { return s + Number(r[10] || 0); }, 0), taka: rows.reduce(function (s, r) { return s + Number(r[11] || 0); }, 0),
    b2b: rows.filter(function (r) { return r[2] === "B2B"; }).length, b2c: rows.filter(function (r) { return r[2] === "B2C"; }).length,
    // Supporters wall: verified buyers who ticked "show my name". First name only, newest first.
    wall: rows.filter(function (r) { return String(r[15]).toUpperCase() === "YES"; }).reverse().slice(0, 24).map(function (r) {
      return { name: String(r[6]).trim(), total: r[11], date: r[0], who: r[2] === "B2B" ? (r[3] || "Hospital") : (r[16] || "Individual"), items: r[9] }; }) };
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
