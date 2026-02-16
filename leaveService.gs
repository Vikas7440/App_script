function submitLeave(data) {
  const sheet = SpreadsheetApp.openById(SHEET_LINK).getSheetByName("Sheet1");

  const id = new Date().getTime();

  sheet.appendRow([
    id,
    data.name,
    data.email,
    data.from,
    data.to,
    data.reason,
    "PENDING",
  ]);

  sendApprovalEmail(id, data);
}
