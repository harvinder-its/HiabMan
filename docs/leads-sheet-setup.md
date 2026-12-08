# HiabMan Leads sheet: one-time setup

The site posts every real lead action (Call now click, Text click, quote form submit, form fallback) to `/api/track`, which appends a row to the shared "HiabMan Leads" Google Sheet. The sheet doubles as the Excel file: File > Download > Microsoft Excel (.xlsx), or share it and work in Google Sheets directly.

Setup takes about 10 minutes. Once `LEADS_WEBHOOK_URL` is in Vercel, every lead is recorded automatically.

## 1. Create the sheet

1. In a Google account (client or ours), open https://sheets.new
2. Name it `HiabMan Leads`
3. Keep one sheet, name it `Leads` (any name works; the appends below go to the first sheet)

Columns will be created automatically on the first row.

## 2. Add the Apps Script

In the sheet: Extensions > Apps Script, paste this, then Save:

```javascript
// Apps Script Web Apps receive POSTs at doPost(e) - the name must be exactly doPost.
function doPost(e) {
  // The event object only exists on an HTTP POST to the Web App.
  if (!e || !e.postData) return;
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var b = JSON.parse(e.postData.contents);
  // If the sheet predates the Source column, insert it so every row lines up.
  if (sheet.getLastRow() === 0) {
    var headers = ["Time (NZT)", "Event", "Page", "Source", "CTA", "Name", "Phone", "Email", "Job type", "Suburb", "Details"];
    sheet.appendRow(headers);
  } else {
    var first = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getDisplayValues()[0];
    if (first.indexOf("Source") === -1) {
      sheet.insertColumn(4);
      sheet.getRange(1, 4).setValue("Source");
    }
  }
  sheet.appendRow([
    new Date().toLocaleString("en-NZ", { timeZone: "Pacific/Auckland" }),
    b.event || "",
    b.page || "",
    b.source || "",
    b.label || "",
    b.name || "",
    b.phone || "",
    b.email || "",
    b.jobType || "",
    b.location || "",
    b.details || "",
  ]);
  return ContentService.createTextOutput("ok").setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput("HiabMan lead tracker is armed").setMimeType(ContentService.MimeType.PLAIN);
}
```

Then:

1. Runtime > Scroll to top: Project settings
2. **Execute as:** Me
3. **Time zone:** New Zealand
4. Save

## 3. Deploy the Web App

Still in Apps Script:

1. Deploy > New deployment > Web app
2. Execute as: **Me**
3. Who has access: **Anyone** (it only accepts POST with a random URL, so anyone can read it but only the site knows the URL)
4. Deploy, copy the Web app URL (ends in `/exec`)

### Updating the code later (same URL)

If you change `Code.gs`, the deployed Web App keeps the old version until you redeploy. The `/exec` URL does not change:

1. Save the new `Code.gs`
2. Deploy > Manage deployments > pencil (Edit) icon on the existing deployment > Version: **New version**
3. Deploy. The same `/exec` URL now serves the new code.

## 4. Confirm it works

After deploying, two checks:

- GET the Web app URL in a browser tab. It should say "HiabMan lead tracker is armed".
- The site POSTs to it on every lead action. The first real lead (a Call now tap or a form submit) appends the first row with headers.

## 5. Point Vercel at the Web App

1. Vercel dashboard > hiabman > Settings > Environment Variables
2. Add `LEADS_WEBHOOK_URL` = the `/exec` URL (All environments)
3. Add `QUOTE_CC_EMAIL` = your email, so every quote lead lands in your inbox too (All environments)
4. Redeploy. Quick check: open the Web app URL in a browser tab, it should say "HiabMan lead tracker is armed". Then tap "Call now" on the live site; within a minute a new row appears at the top of the sheet.

## What gets recorded

| Event | Meaning |
|---|---|
| `call_click` | Visitor tapped a Call button (header, sticky bar, footer, form fallback) |
| `text_click` | Visitor tapped a Text button |
| `form_submit` | Quote form submitted successfully (name, phone, email, job, suburb, details, page) |
| `form_fallback` | Form failed, visitor handed a pre-filled text/email (same fields, so no lead is lost) |

The `Source` column says where the lead came from. The site works it out from the
referrer and any `utm_source` parameter: `google` (search), `google maps`
(the GBP knowledge panel link), `instagram`, `facebook`, `direct` (typed or
bookmark), or the referring host. Offline channels are just UTM links the
client appends to the site URL, e.g. on a vehicle decal or flyer:
`https://hiabman.co.nz/?utm_source=vehicle` shows up as `vehicle`. The 410
handler already lets `utm_*` through on the home page, so those links work
with no code change.

The sheet is live: rows land as they happen. To work offline, File > Download > .xlsx.
