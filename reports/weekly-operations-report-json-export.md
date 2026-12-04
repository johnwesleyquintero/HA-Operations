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
