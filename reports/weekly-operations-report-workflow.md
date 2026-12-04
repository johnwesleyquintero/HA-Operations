# Weekly Operations Report — Export & Archive Workflow

**Workbook:** HA Reporting Hub — `Weekly Operations Report` tab (`SH-01`)  
**Archive location:** `reports/weekly-operations/`  
**Purpose:** Produce one readable weekly operations presentation that can be exported as a PDF, emailed for review, and preserved in HA-Operations without relying on manually captured screenshots.

## Weekly workflow

1. **Refresh the report**
   - Update the underlying operational source tabs and linked source workbooks.
   - Allow the live formulas and external imports to refresh.
   - Check for loading errors, missing source data, stale values, and broken references.

2. **Review the presentation**
   - Confirm the reporting period and report metadata.
   - Review the executive KPI cards and all report sections:
     - Open and high-priority cases
     - Pending approvals
     - Inventory and supply
     - Account and channel health
     - Listing updates and A/B tests
   - Verify important figures against their source tabs or systems.
   - Clearly label unknown, pending, estimated, or unverified information. Do not silently treat missing data as zero.

3. **Export the PDF and JSON**
   - Export the finished `Weekly Operations Report` presentation as a PDF.
   - Check that the PDF is readable, complete, correctly paginated, and includes the reporting period.
   - Prefer a consistent landscape layout and print settings established in the workbook.
   - If the Apps Script JSON export is implemented and validated, use **HA Ops Tools → Open Ops Sidebar → Download JSON (GitHub)** to export the structured report snapshot.
   - Confirm the JSON filename uses the same ISO Week Of date as the PDF and Markdown record; inspect the file and verify it is valid JSON before archiving.
   - The JSON export preserves displayed cell values as strings; it is a presentation snapshot, not a normalized numeric data feed.

4. **Email for review**
   - Email the PDF to the **Wesley Ops** inbox each week.
   - Use a clear subject containing the report period, for example: `Weekly Operations Report — YYYY-MM-DD`.
   - The emailed PDF is the review copy. ChatGPT can review it when Wesley shares or forwards it in the conversation; delivery to the inbox does not imply automatic inbox monitoring.

5. **Archive in HA-Operations**
   - Save the verified PDF in `reports/weekly-operations/` using a date-based filename, for example:
     `weekly-operations-report-YYYY-MM-DD.pdf`.
   - When available, save the matching JSON file beside it as `weekly-operations-report-YYYY-MM-DD.json`.
   - Keep the Markdown weekly record concise: summarize material changes, risks, blockers, decisions needed, and next actions; link to both artifacts rather than embedding screenshots.
   - Preserve the PDF as the visual record and the JSON as its structured companion. Do not overwrite an earlier weekly report.

## Snapshot and history rules

- The live report is for current operational visibility; it may change as source data changes.
- The dated PDF is the preserved presentation for that reporting period.
- If the workbook's `Weekly Snapshots` tab is used, append a new dated snapshot; do not overwrite prior weeks.
- A snapshot or PDF is a historical record, not a replacement for the live source trackers.
- If a figure is corrected after a report is issued, preserve the original issued PDF and document the correction in the relevant weekly Markdown record or a clearly labeled revised copy.

## Source-of-truth and quality controls

- Use the live operational workbook, source dashboards, marketplace systems, and case records as the sources of truth for their respective data.
- The report is a presentation layer; it must not become a second manually maintained operational database.
- Distinguish confirmed facts from estimates, assumptions, and unresolved items.
- Do not claim that an approval, shipment, listing change, or case resolution occurred unless the underlying source confirms it.
- Check that external imports have refreshed before exporting. If a source is unavailable, identify the gap in the report rather than presenting stale data as current.

## Current implementation boundary

This document defines the intended reporting and archive workflow. It does **not** claim that the `SH-01` layout, formulas, external imports, snapshot tab, PDF export, or Apps Script JSON download have already been implemented or tested. The JSON export design and validation requirements are documented separately in [Weekly Operations Report — JSON Export for GitHub](./weekly-operations-report-json-export.md). Mark those steps complete only after they are verified in the live workbook.

## Related resources

- [Weekly Operations Report — JSON Export for GitHub](./weekly-operations-report-json-export.md)
- [HA Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460)
- [Weekly operations meeting/report template](./weekly-ops-meeting.md)
- [HA-Operations repository index](../README.md)
