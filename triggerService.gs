function sendPendingReminder() {
  try {
    const sheet = SpreadsheetApp.openById(SHEET_LINK).getSheetByName("Sheet1");

    const data = sheet.getDataRange().getValues();
    let pendingList = [];

    for (let i = 1; i < data.length; i++) {
      if (data[i][6] === "PENDING") {
        pendingList.push(
          `Employee: ${data[i][1]}
From: ${data[i][3]}
To: ${data[i][4]}
`
        );
      }
    }

    if (pendingList.length > 0) {
      const body =
        "Pending Leave Requests:\n\n" +
        pendingList.join("\n-----------------\n");

      GmailApp.sendEmail(MANAGER_EMAIL, "Daily Pending Leave Reminder", body);
    }
  } catch (error) {
    Logger.log("Error in sendPendingReminder: " + error);
  }
}
