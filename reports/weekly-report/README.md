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
   - Checks `Feed` `IMPORTRANGE` anchor cells (`A4`, `I4`, `Q4`, `X4`, `AR6`, `A91`) before overwriting `Feed Backup`.
   - Skips backup and preserves the existing `Feed Backup` tab if any anchor cell is empty, starts with `#`, or starts with `loading` (case-insensitive via `startsWith('loading')`, avoiding false positives on header text containing the word "loading").
   - Otherwise copies all values from `Feed` to `Feed Backup` and records the cache timestamp in a cell note on `Feed Backup!A1`.
4. **3. Download JSON (GitHub)** (`exportWeeklyReportJson()`):
   - Reads displayed values (`getDisplayValue()` / `getDisplayValues()`) from `Weekly Operations Report` as a presentation snapshot (numbers, dates, currencies, and percentages are preserved as formatted strings).
   - Normalizes `G3` (`Week Of`) to ISO `YYYY-MM-DD` via `normalizeIsoDate_()` for the filename (`weekly-operations-report-YYYY-MM-DD.json`) and `metadata.week_of`.
   - Validates `G3` and all exported payload values via `findInvalidExportValues_()`, blocking export with an error if any cell contains a Sheets formula error (`#REF!`, `#N/A`, `#VALUE!`, `#NAME?`, `#ERROR!`, `#DIV/0!`, `#NUM!`, `#NULL!`) or `Loading` / `Loading...`.
   - Triggers a browser `Blob` download in `Sidebar.html`.

## JSON Export Range Mapping (`Weekly Operations Report`)

- `metadata`: `B2` (title), `C3` (reporting_period), `G3` (week_of), `I3` (prepared_by), `K3` (report_date), plus `exported_at` ISO timestamp.
- `kpis`: `B6` (open_cases), `D6` (overdue_stale_cases), `F6` (pending_approvals), `H6` (inventory_supply_status), `J6` (account_listing_health).
- `inventory_and_supply`: `B11:K17` (replenishment_and_po_actions), `C18` (stock_out_projection), `I18` (po_checks), `B20:H28` (inbound_arrivals), `I21:J25` (inbound_pipeline_summary).
- `account_and_channel_health`: `B33:I39`.
- `listing_updates_and_ab_tests`: `B42` (summary), `B43:J53` (experiments, mapped without a header row), `B54` (main_image_impact_note), `B55:K61` (main_image_impact).
- `open_cases`: `B65:K70`.
- `pending_approvals`: `B72:I78`.
- `priorities`: `B81:K91` (`this_week`), `B94:K104` (`next_week`).

## Archive Convention
  
Store both exported artifacts from the same reviewed report state under `reports/weekly-operations/`:
- `weekly-operations-report-YYYY-MM-DD.pdf`
- `weekly-operations-report-YYYY-MM-DD.json`
*/
