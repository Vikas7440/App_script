function sendApprovalEmail(id, data) {
  const webAppUrl = ScriptApp.getService().getUrl();

  const approveUrl = webAppUrl + "?action=approved&id=" + id;
  const rejectUrl = webAppUrl + "?action=rejected&id=" + id;

  const body = `
New Leave Request:

Employee: ${data.name}
From: ${data.from}
To: ${data.to}
Reason: ${data.reason}

Approve: ${approveUrl}
Reject: ${rejectUrl}
`;

  GmailApp.sendEmail(MANAGER_EMAIL, "New Leave Request", body);
}
