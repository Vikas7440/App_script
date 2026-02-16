function doGet(e) {
  e = e || { parameter: {} };

  const action = e.parameter.action;
  const id = e.parameter.id;

  // If approve/reject clicked
  if (action && id) {
    const sheet = SpreadsheetApp.openById(SHEET_LINK).getSheetByName("Sheet1");

    const data = sheet.getDataRange().getValues();

    for (let i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        sheet.getRange(i + 1, 7).setValue(action.toUpperCase());
        break;
      }
    }

    return HtmlService.createHtmlOutput(
      `Request ${action.toUpperCase()} successfully`
    );
  } else {
    // If normal web app open → show form
    return HtmlService.createHtmlOutputFromFile("form");
  }
}
