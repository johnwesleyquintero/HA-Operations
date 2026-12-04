# Weekly Operations Report — JSON Export for GitHub

**Workbook:** HA Reporting Hub — `Weekly Operations Report` tab (`SH-01`)  
**Interface:** Google Apps Script project attached to the workbook; `HA Ops Tools` sidebar  
**Purpose:** Export the reviewed weekly report as a structured JSON presentation snapshot, alongside the existing PDF export.

## Intended user workflow

1. Refresh and review SH-01 using the [weekly report workflow](./weekly-operations-report-workflow.md).
2. Open **HA Ops Tools → Open Ops Sidebar**.
3. Select **Download JSON (GitHub)**.
4. Confirm the downloaded filename uses the report's `Week Of` date, for example:
   `weekly-operations-report-2026-11-30.json`.
5. Inspect the JSON briefly, then add it to the repository's weekly archive alongside the corresponding PDF and Markdown record.

The JSON is a structured companion to the PDF:
- **PDF:** human-readable, visual record of the report as presented.
- **JSON:** sectioned, machine-readable representation of the displayed report values.
- **Markdown:** concise narrative of material changes, risks, blockers, decisions, and next actions.

None of these replaces the live operational workbook or underlying source systems.

## Export structure

The proposed `exportWeeklyReportJson()` Apps Script function reads the `Weekly Operations Report` tab and returns a payload with these top-level sections:

| Section | Intended contents |
|---|---|
| `metadata` | Report title, reporting period, Week Of date, preparer, report date, export timestamp |
| `kpis` | Open cases, overdue/stale cases, pending approvals, inventory/supply status, account/listing health |
| `inventory_and_supply` | Replenishment/PO actions, stockout projection, PO checks, inbound arrivals, inbound pipeline summary |
| `account_and_channel_health` | Marketplace and channel health table |
| `listing_updates_and_ab_tests` | Listing summary, experiment rows, main-image impact note and table |
| `open_cases` | Open case table |
| `pending_approvals` | Approval queue |
| `priorities` | This-week and next-week priorities |

The proposed implementation uses `getDisplayValue()` and `getDisplayValues()`. This preserves the report's displayed formatting (including date, currency, percentage, and status text), but it also means exported cell values are strings rather than typed numeric/date values. Treat this as a presentation snapshot, not a normalized analytical data feed.

## Apps Script and sidebar changes

The proposed change adds one server-side function to the workbook's existing Apps Script project:

- `exportWeeklyReportJson()` reads the report tab, maps the known report ranges into the sections above, and returns a JSON string plus a date-based filename.
- The existing `onOpen()`, `showOpsSidebar()`, PDF export, and Feed backup functions remain part of `Code.gs`.
- `Sidebar.html` gains a third card, **Download JSON (GitHub)**. It calls the server function through `google.script.run`, creates a browser Blob, and triggers a local `.json` download.

**Important:** Do not replace the live Apps Script files until the current project has been inspected and the complete replacement has been reconciled with all existing functions. Preserve any functions or customizations not represented in a proposed code sample.

## Validation before treating the feature as operational

The supplied code is a proposed implementation, not proof that the live workbook has been changed or tested. Before marking this workflow active, verify:

1. **Date-safe filename:** Normalize the `Week Of` cell to ISO `YYYY-MM-DD` before constructing the filename. A display value such as `11/30/2026` can otherwise produce an unsuitable filename.
2. **Range and header mapping:** Confirm every hard-coded A1 range against the current SH-01 layout, including the header row for each table and the dedicated A/B test mapping.
3. **Empty and formula-driven cells:** Confirm blank rows are omitted without dropping meaningful zero values, and check how formula errors or loading states are represented.
4. **Section completeness:** Compare each exported section against the visible report and ensure no report section is silently omitted.
5. **JSON validity:** Parse the downloaded file as JSON and confirm the filename's Week Of date matches `metadata.week_of`.
6. **Formatting and meaning:** Confirm displayed dates, percentages, currencies, emojis, and status labels remain readable. Remember that display-formatted numbers are strings.
7. **Browser download:** Test the sidebar action in the actual Google Sheets environment and confirm the file downloads successfully.
8. **Snapshot consistency:** Export the PDF and JSON from the same reviewed report state. If either is corrected after issue, preserve the original artifacts and clearly label the revised versions.

Do not claim the Apps Script feature is implemented, tested, or deployed until these checks have been completed in the live workbook.

## Archive convention

Store both artifacts under `reports/weekly-operations/` using the same Week Of date:

- `weekly-operations-report-YYYY-MM-DD.pdf`
- `weekly-operations-report-YYYY-MM-DD.json`

Keep the weekly Markdown record concise and link both artifacts. Preserve prior weeks; do not overwrite historical snapshots.

## Related resources

- [Weekly Operations Report — Export & Archive Workflow](./weekly-operations-report-workflow.md)
- [HA Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460)
- [Reports index](./README.md)


## Proposed Apps Script source (reference copy)

The following code is preserved here as an editable reference for a later implementation session. It is **not** confirmed as the live Apps Script source. Before applying it, inspect the current Apps Script project and merge the additions rather than blindly replacing files.

### `Code.gs`

```javascript
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('HA Ops Tools')
    .addItem('Open Ops Sidebar', 'showOpsSidebar')
    .addToUi();
}

function showOpsSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('HA Ops Tools')
    .setWidth(300);
  SpreadsheetApp.getUi().showSidebar(html);
}

/**
 * Returns a direct PDF download URL for Weekly Operations Report
 * (Landscape, Fit to 1 page wide, no gridlines).
 */
function getWeeklyReportPdfUrl() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Weekly Operations Report');
  if (!sheet) throw new Error('Tab "Weekly Operations Report" not found.');

  const ssId = ss.getId();
  const gid = sheet.getSheetId();

  return (
    'https://docs.google.com/spreadsheets/d/' + ssId + '/export' +
    '?format=pdf' +
    '&gid=' + gid +
    '&size=letter' +
    '&portrait=false' +
    '&fitw=true' +
    '&sheetnames=false' +
    '&printtitle=false' +
    '&pagenumbers=true' +
    '&gridlines=false' +
    '&fzr=false'
  );
}

/**
 * Caches static values from "Feed" into "Feed Backup".
 * Blocks backup if key IMPORTRANGE cells are in error or loading.
 */
function backupFeedTab() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const feed = ss.getSheetByName('Feed');
  if (!feed) throw new Error('Tab "Feed" not found.');

  const anchorValues = [
    feed.getRange('A4').getDisplayValue(),
    feed.getRange('I4').getDisplayValue(),
    feed.getRange('Q4').getDisplayValue(),
    feed.getRange('X5').getDisplayValue()
  ];

  const badState = anchorValues.some(v =>
    !v || v.startsWith('#') || v.toLowerCase().includes('loading')
  );
  if (badState) {
    return {
      ok: false,
      message: 'Backup skipped: one or more Feed imports are loading or showing an error (#REF!/#N/A). Your previous backup was preserved.'
    };
  }

  let backup = ss.getSheetByName('Feed Backup');
  if (!backup) {
    backup = ss.insertSheet('Feed Backup');
  } else {
    backup.clearContents();
  }

  const dataRange = feed.getDataRange();
  const values = dataRange.getValues();

  if (values.length > 0 && values[0].length > 0) {
    backup.getRange(1, 1, values.length, values[0].length).setValues(values);
  }

  const timestamp = Utilities.formatDate(
    new Date(),
    ss.getSpreadsheetTimeZone(),
    'yyyy-MM-dd HH:mm:ss'
  );
  backup.getRange('A1').setNote('Last cached from Feed: ' + timestamp);

  return {
    ok: true,
    message: 'Feed cached to "Feed Backup" at ' + timestamp + ' (' + values.length + ' rows).'
  };
}

/**
 * Exports Weekly Operations Report as structured JSON for GitHub archiving.
 */
function exportWeeklyReportJson() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Weekly Operations Report');
  if (!sheet) throw new Error('Tab "Weekly Operations Report" not found.');

  const val = (a1) => sheet.getRange(a1).getDisplayValue().trim();

  // Helper: converts a table range (first row = headers) into an array of objects
  const readTable = (a1Range) => {
    const rows = sheet.getRange(a1Range).getDisplayValues();
    if (rows.length < 2) return [];
    const headers = rows[0].map(h => h.trim());
    return rows.slice(1)
      .filter(r => r.some(cell => cell.trim() !== ''))
      .map(r => {
        const obj = {};
        headers.forEach((h, idx) => {
          if (h) obj[h] = (r[idx] || '').trim();
        });
        return obj;
      });
  };

  // A/B Tests table (rows B43:J53 have no separate header row in the sheet)
  const abRows = sheet.getRange('B43:J53').getDisplayValues()
    .filter(r => r[0].trim() !== '')
    .map(r => ({
      experiment_name: r[0].trim(),
      status: r[1].trim(),
      type: r[2].trim(),
      start_date: r[3].trim(),
      initial_results_date: r[4].trim(),
      conv_a: r[5].trim(),
      conv_b: r[6].trim(),
      diff_a_b: r[7].trim(),
      notes: r[8].trim()
    }));

  // Inbound Pipeline Summary key-value pairs (I21:J25)
  const pipelineSummary = {};
  sheet.getRange('I21:J25').getDisplayValues().forEach(r => {
    const k = r[0].replace(':', '').trim();
    if (k) pipelineSummary[k] = r[1].trim();
  });

  const weekOf = val('G3') || Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd');

  const payload = {
    metadata: {
      title: val('B2'),
      reporting_period: val('C3'),
      week_of: weekOf,
      prepared_by: val('I3'),
      report_date: val('K3'),
      exported_at: new Date().toISOString()
    },
    kpis: {
      open_cases: val('B6'),
      overdue_stale_cases: val('D6'),
      pending_approvals: val('F6'),
      inventory_supply_status: val('H6'),
      account_listing_health: val('J6')
    },
    inventory_and_supply: {
      replenishment_and_po_actions: readTable('B11:K17'),
      stock_out_projection: val('C18'),
      po_checks: val('I18'),
      inbound_arrivals: readTable('B20:H28'),
      inbound_pipeline_summary: pipelineSummary
    },
    account_and_channel_health: readTable('B33:I39'),
    listing_updates_and_ab_tests: {
      summary: val('B42'),
      experiments: abRows,
      main_image_impact_note: val('B54'),
      main_image_impact: readTable('B55:K61')
    },
    open_cases: readTable('B65:K70'),
    pending_approvals: readTable('B72:I78'),
    priorities: {
      this_week: readTable('B81:K91'),
      next_week: readTable('B94:K104')
    }
  };

  return {
    filename: 'weekly-operations-report-' + weekOf + '.json',
    json: JSON.stringify(payload, null, 2)
  };
}
```

### `Sidebar.html`

```html
<!DOCTYPE html>
<html>
  <head>
    <base target="_top">
    <style>
      body {
        font-family: 'Roboto', Arial, sans-serif;
        margin: 16px;
        color: #1f2933;
        background: #f8faf9;
      }
      .header {
        background: #495450;
        color: #ffffff;
        padding: 12px 14px;
        border-radius: 8px;
        margin-bottom: 16px;
      }
      .header h3 {
        margin: 0;
        font-size: 15px;
      }
      .header p {
        margin: 4px 0 0;
        font-size: 11px;
        opacity: 0.85;
      }
      .card {
        background: #ffffff;
        border: 1px solid #d9e0dc;
        border-radius: 8px;
        padding: 12px;
        margin-bottom: 12px;
      }
      .card h4 {
        margin: 0 0 6px;
        font-size: 13px;
        color: #495450;
      }
      .card p {
        margin: 0 0 10px;
        font-size: 12px;
        color: #52606d;
        line-height: 1.4;
      }
      button {
        width: 100%;
        padding: 9px 12px;
        border: none;
        border-radius: 6px;
        background: #495450;
        color: #ffffff;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      button:hover {
        background: #3a4340;
      }
      button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .status {
        margin-top: 8px;
        font-size: 11px;
        line-height: 1.35;
      }
      .ok { color: #1b6e3c; }
      .err { color: #b42318; }
    </style>
  </head>
  <body>
    <div class="header">
      <h3>HA Ops Tools</h3>
      <p>Weekly Report &amp; Feed Safeguard</p>
    </div>

    <div class="card">
      <h4>1. Download Weekly Report (PDF)</h4>
      <p>Exports the Weekly Operations Report tab as a landscape, fit-to-width PDF.</p>
      <button id="btnPdf" onclick="downloadPdf()">Download PDF</button>
      <div id="pdfStatus" class="status"></div>
    </div>

    <div class="card">
      <h4>2. Cache / Backup Feed</h4>
      <p>Saves static values of <strong>Feed</strong> into <strong>Feed Backup</strong>. Skips automatically if any import has an error.</p>
      <button id="btnBackup" onclick="runBackup()">Backup Feed Now</button>
      <div id="backupStatus" class="status"></div>
    </div>

    <div class="card">
      <h4>3. Download JSON (GitHub)</h4>
      <p>Exports the full Weekly Operations Report as a structured <code>.json</code> file for your repo.</p>
      <button id="btnJson" onclick="downloadJson()">Download JSON</button>
      <div id="jsonStatus" class="status"></div>
    </div>

    <script>
      function downloadPdf() {
        const btn = document.getElementById('btnPdf');
        const status = document.getElementById('pdfStatus');
        btn.disabled = true;
        status.className = 'status';
        status.textContent = 'Preparing PDF link...';

        google.script.run
          .withSuccessHandler(function(url) {
            btn.disabled = false;
            window.open(url, '_blank');
            status.className = 'status ok';
            status.textContent = 'PDF download started in a new tab.';
          })
          .withFailureHandler(function(err) {
            btn.disabled = false;
            status.className = 'status err';
            status.textContent = 'Error: ' + err.message;
          })
          .getWeeklyReportPdfUrl();
      }

      function runBackup() {
        const btn = document.getElementById('btnBackup');
        const status = document.getElementById('backupStatus');
        btn.disabled = true;
        status.className = 'status';
        status.textContent = 'Caching Feed values...';

        google.script.run
          .withSuccessHandler(function(res) {
            btn.disabled = false;
            status.className = res.ok ? 'status ok' : 'status err';
            status.textContent = res.message;
          })
          .withFailureHandler(function(err) {
            btn.disabled = false;
            status.className = 'status err';
            status.textContent = 'Error: ' + err.message;
          })
          .backupFeedTab();
      }

      function downloadJson() {
        const btn = document.getElementById('btnJson');
        const status = document.getElementById('jsonStatus');
        btn.disabled = true;
        status.className = 'status';
        status.textContent = 'Generating JSON...';

        google.script.run
          .withSuccessHandler(function(res) {
            btn.disabled = false;
            const blob = new Blob([res.json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = res.filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            status.className = 'status ok';
            status.textContent = 'Downloaded ' + res.filename;
          })
          .withFailureHandler(function(err) {
            btn.disabled = false;
            status.className = 'status err';
            status.textContent = 'Error: ' + err.message;
          })
          .exportWeeklyReportJson();
      }
    </script>
  </body>
</html>
```

**Reference-code caveat:** This is the code sample supplied for the proposed feature. It still needs the validation above before use. In particular, the sample currently concatenates the displayed `Week Of` value directly into the filename; normalize that value to ISO `YYYY-MM-DD` before implementation. Also verify the hard-coded report ranges and header rows against the live SH-01 layout.
