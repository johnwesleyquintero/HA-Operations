# HA Ops Tools — Apps Script Documentation

Container-bound Apps Script project for **HA Case | Ops Tracker** (`Weekly Operations Report` / `SH-01`, `Feed`, and `Feed Backup`).

## Project Files

- `appsscript.json` — Project manifest (`V8` runtime, `Asia/Singapore` time zone, `STACKDRIVER` exception logging).
- `Code.gs` — Menu registration, sidebar launcher, PDF export URL builder, `Feed` backup guardrail, and validated JSON export.
- `Sidebar.html` — Three-card **HA Ops Tools** sidebar UI using `google.script.run`.
- `README.gs` — Project documentation (this file).

## User Workflow (`HA Ops Tools` Sidebar)

1. Open **HA Ops Tools → Open Ops Sidebar** from the spreadsheet menu (registered by `onOpen()`).
2. **1. Download Weekly Report (PDF)** (`getWeeklyReportPdfUrl()`):
   - Exports `Weekly Operations Report` as a landscape, fit-to-1-page-wide PDF without gridlines.
3. **2. Cache / Backup Feed** (`backupFeedTab()`):
   - Checks `Feed` section anchor cells (`A4`, `I4`, `Q4`, `X4`, `AR7`, `CL4`, `DC8`, `A91`) and verifies `Feed` is non-empty before overwriting `Feed Backup`.
   - Skips backup, preserves the existing `Feed Backup` tab, and reports the failing anchor cell(s) if any anchor cell is empty, starts with `#`, or starts with `loading` (case-insensitive via `startsWith('loading')`, avoiding false positives on header text containing the word "loading").
   - Otherwise copies all values from `Feed` to `Feed Backup` and records the cache timestamp in a cell note on `Feed Backup!A1`.
4. **3. Download JSON (GitHub)** (`exportWeeklyReportJson()`):
   - Reads displayed values (`getDisplayValue()` / `getDisplayValues()`) from `Weekly Operations Report` as a presentation snapshot (numbers, dates, currencies, and percentages are preserved as formatted strings).
   - Filters out `"No active/open/pending ..."` placeholder rows so empty tables export as `[]`.
   - Normalizes `G3` (`Week Of`) to ISO `YYYY-MM-DD` via `normalizeIsoDate_()` for the filename (`weekly-operations-report-YYYY-MM-DD.json`) and `metadata.week_of`, with fallbacks for `metadata.title`, `metadata.report_date`, and `metadata.feed_backup_last_cached`.
   - Validates `G3` and all exported payload values via `findInvalidExportValues_()`, blocking export with an error if any cell contains a Sheets formula error (`#REF!`, `#N/A`, `#VALUE!`, `#NAME?`, `#ERROR!`, `#DIV/0!`, `#NUM!`, `#NULL!`) or `Loading` / `Loading...`.
   - Triggers a browser `Blob` download in `Sidebar.html`.

## Report Interaction Model

The **Weekly Operations Report** is a consolidated, read-oriented view of live operational information. It helps Wesley and management understand current conditions, spot exceptions, and identify where attention may be needed.

Use the report as a navigation and prioritization layer:

1. **Review the summary and section signals.** Identify the area that needs attention, such as inventory, inbound shipments, account health, listing tests, promotional alerts, open cases, or pending approvals.
2. **Follow the linked section headers or references.** Use the report's links to navigate to the relevant live source tab or operational record.
3. **Make the update in the source.** Update the owning live sheet or record with the verified status, notes, decision, or next action.
4. **Return to the report.** Review the consolidated view again after its data has refreshed or the report has been regenerated.

### Operating principles

- **Live source tabs remain the working records.** Make operational changes in the tab or system that owns the data, not by maintaining a duplicate version in the report.
- **The report provides visibility and navigation.** It consolidates information and highlights signals; it is not intended to replace the underlying trackers.
- **An alert is a prompt to verify, not automatically a task.** Check the linked source and relevant owner or system first. Create or update an action item when a follow-up, decision, or unresolved issue is confirmed.
- **Keep the workflow traceable.** Use links and references to move between the summary and the record where the work is performed.

## JSON Export Range Mapping (`Weekly Operations Report`)

- `metadata`: `schema_version` (`2.0`), `B2` (title), `C3` (reporting_period), `G3` (week_of), `I3` (prepared_by), `K3` (report_date), `exported_at` ISO timestamp, and `feed_backup_last_cached` (from `Feed Backup!A1` note).
- `kpis`: `B6` (open_cases), `D6` (overdue_stale_cases), `F6` (pending_approvals), `H6` (inventory_supply_status), `J6` (account_listing_health).
- `inventory_and_supply`: `B11:K17` (replenishment_and_po_actions), `C18` (stock_out_projection), `I18` (po_checks), `B20:I28` (inbound_arrivals, including `AWD Status`), `J21:K27` (inbound_pipeline_summary), `B33:K40` (replenishment_log_mcd).
- `account_and_channel_health`: `B43:K49`.
- `listing_updates_and_ab_tests`: `B53` (summary), `B55:J63` (experiments, headers in `B54:J54`), `B65` (main_image_impact_note), `B66:K70` (main_image_impact), `B72` (promotional_alerts_note), `B73:K83` (promotional_alerts).
- `open_cases`: `B86:K90`.
- `pending_approvals`: `B93:I99`.
- `priorities`: `B102:K113` (`this_week`), `B115:K125` (`next_week`).

## Archive Convention
  
Store both exported artifacts from the same reviewed report state under `reports/weekly-operations/`:
- `weekly-operations-report-YYYY-MM-DD.pdf`
- `weekly-operations-report-YYYY-MM-DD.json`
