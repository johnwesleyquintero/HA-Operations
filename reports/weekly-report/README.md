# HA Ops Tools — Weekly Report Apps Script

Source files for the container-bound Apps Script project attached to **HA Case | Ops Tracker** / HA Reporting Hub.

This directory contains the Apps Script source and the structured JSON report snapshots exported from the `Weekly Operations Report` tab (`SH-01`). The wider workbook structure and its 14-entry change history are documented in [HA Reporting Hub — Workbook Architecture](../workbook-operations-architecture.md).

## Project files

- `Code.gs` — Menu registration, sidebar launcher, PDF export URL, guarded Feed backup, JSON export, and export validation helpers.
- `Sidebar.html` — HA Ops Tools sidebar with PDF, Feed backup, and JSON download actions.
- `data/` — Dated JSON snapshots exported from the reviewed weekly report.

The Apps Script manifest is not currently included in this repository directory. The documentation file is this `README.md`; there is no separate `README.gs`.

## Sidebar workflow

1. In the spreadsheet, open **HA Ops Tools → Open Ops Sidebar**.
2. **Download Weekly Report (PDF)** calls `getWeeklyReportPdfUrl()` and opens the landscape, fit-to-width PDF export for the report tab.
3. **Cache / Backup Feed** calls `backupFeedTab()`. It checks the Feed import anchors `A4`, `I4`, `Q4`, `X4`, `AR6`, and `A91` before replacing `Feed Backup`. If any anchor is blank, begins with `#`, or begins with `loading` (case-insensitive), the backup is skipped and the previous backup is preserved. A successful backup copies Feed values and records its timestamp in the note on `Feed Backup!A1`.
4. **Download JSON (GitHub)** calls `exportWeeklyReportJson()`, validates the export payload, and downloads a formatted JSON file using the normalized Week Of date.

## JSON structure and range mapping

The export is a **presentation snapshot**, not a normalized analytics feed. It uses `getDisplayValue()` / `getDisplayValues()`, so displayed numbers, dates, percentages, currencies, and status labels are represented as strings.

| JSON section | Source on `Weekly Operations Report` |
|---|---|
| `metadata` | `B2`, `C3`, `G3`, `I3`, `K3`, plus export timestamp |
| `kpis` | `B6`, `D6`, `F6`, `H6`, `J6` |
| `inventory_and_supply` | `B11:K17`, `C18`, `I18`, `B20:H28`, `I21:J25` |
| `account_and_channel_health` | `B33:I39` |
| `listing_updates_and_ab_tests` | `B42`, `B43:J53` (mapped without a header row), `B54`, `B55:K61` |
| `open_cases` | `B65:K70` |
| `pending_approvals` | `B72:I78` |
| `priorities` | `B81:K91` (this week), `B94:K104` (next week) |

Table ranges use the first row as headers, except the A/B experiment range, which is mapped field-by-field.

## Validation currently in the source

- `findInvalidExportValues_()` recursively scans the assembled export payload for common Sheets formula errors (`#REF!`, `#N/A`, `#VALUE!`, `#NAME?`, `#ERROR!`, `#DIV/0!`, `#NUM!`, `#NULL!`) and `Loading` / `Loading...` values.
- The raw Week Of display value is included in that scan before the filename is created.
- `normalizeIsoDate_()` formats date values for an ISO `YYYY-MM-DD` filename and `metadata.week_of`.
- Feed backup has a separate import-anchor guardrail that preserves the previous backup when imports are not ready.

### Known validation limitation to address

The current date normalizer falls back to the current date when the Week Of cell is blank or cannot be parsed. A blank value is not currently treated as an error by `findInvalidExportValues_()`, so an export could receive a plausible but incorrect date-based filename. The export should eventually **fail closed** when Week Of is missing or invalid rather than silently substituting today's date.

The validator also checks values included in the assembled payload; it does not independently prove that every mapped range, header, or report section matches the live workbook layout. The live sidebar actions have been manually tested, but that is not a separate audit of every mapping or business value.

## Snapshot archive

Store JSON snapshots in `reports/weekly-report/data/` with the date in the filename:

`weekly-operations-report-YYYY-MM-DD.json`

Keep each dated snapshot immutable once issued. If a correction is required, preserve the original and create a clearly identified revised snapshot or document the correction in the corresponding weekly record.

The committed snapshot is [weekly-operations-report-2026-11-30.json](./data/weekly-operations-report-2026-11-30.json). Its eight top-level sections include metadata, KPIs, inventory and supply, account/channel health, listing updates and A/B tests, open cases, pending approvals, and priorities.

## Verification status

On **December 5, 2026**, Wesley manually clicked and tested all three actions in the live Google Sheets sidebar and confirmed they worked:

- **Download Weekly Report (PDF)**
- **Cache / Backup Feed**
- **Download JSON (GitHub)**

This user-confirmed live test supplements the repository checks: the committed JSON parses as valid JSON and contains all eight expected top-level sections. It verifies the three sidebar actions, not every workbook formula, source range, header mapping, or underlying business value.

For the weekly review, export the PDF and JSON from the same reviewed report state. The PDF is the visual record; the JSON is its structured companion. See the [weekly export and archive workflow](../weekly-operations-report-workflow.md).
