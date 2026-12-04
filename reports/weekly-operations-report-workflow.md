# Weekly Operations Report — Export & Archive Workflow

**Workbook:** HA Reporting Hub — `Weekly Operations Report` tab (`SH-01`)  
**Apps Script source:** [`reports/weekly-report/`](./weekly-report/)  
**Workbook architecture and change history:** [HA Reporting Hub — Workbook Architecture](./workbook-operations-architecture.md)  
**PDF archive:** `reports/weekly-operations/`  
**JSON archive:** `reports/weekly-report/data/`  
**Purpose:** Produce one reviewed weekly operations presentation, export it as a PDF and structured JSON snapshot, and preserve both without manually capturing screenshots.

## Weekly workflow

1. **Refresh the report**
   - Update the underlying operational source tabs and linked source workbooks.
   - Allow live formulas and external imports to refresh.
   - Check for loading errors, missing source data, stale values, and broken references.

2. **Review the presentation**
   - Confirm the reporting period and report metadata.
   - Review open/high-priority cases, pending approvals, inventory and supply, account/channel health, listing updates, A/B tests, and priorities.
   - Verify important figures against their source tabs or systems.
   - Clearly label unknown, pending, estimated, or unverified information. Do not silently treat missing data as zero.
   - Confirm shipment states distinguish at-port, in-transit, shipped onward, received, and available inventory.

3. **Export PDF and JSON**
   - Use **HA Ops Tools → Open Ops Sidebar → Download Weekly Report (PDF)**.
   - Check that the PDF is readable, complete, correctly paginated, and includes the intended reporting period.
   - Use **Download JSON (GitHub)** to export the structured snapshot.
   - Confirm the JSON filename uses the ISO Week Of date and that the file parses as valid JSON.
   - The JSON export preserves displayed cell values as strings; it is a presentation snapshot, not a normalized numeric data feed.
   - Export both artifacts from the same reviewed report state.

4. **Email for review**
   - Email the PDF to the **Wesley Ops** inbox each week.
   - Use a clear subject containing the report period, for example: `Weekly Operations Report — YYYY-MM-DD`.
   - The emailed PDF is the review copy. ChatGPT can review it when Wesley shares or forwards it in the conversation; delivery to the inbox does not imply automatic inbox monitoring.

5. **Archive**
   - Save the PDF under `reports/weekly-operations/` as `weekly-operations-report-YYYY-MM-DD.pdf`.
   - Save the JSON under `reports/weekly-report/data/` as `weekly-operations-report-YYYY-MM-DD.json`.
   - Keep the Markdown weekly record concise: summarize material changes, risks, blockers, decisions needed, and next actions; link to both artifacts rather than embedding screenshots.
   - Preserve earlier weekly artifacts. Do not silently overwrite an issued report.

## Snapshot and history rules

- The live report is for current operational visibility; it may change as source data changes.
- The dated PDF is the preserved visual presentation for that reporting period.
- The dated JSON is the structured representation of the displayed report values.
- A snapshot is a historical record, not a replacement for live source trackers.
- If a figure is corrected after a report is issued, preserve the original artifact and document the correction in the relevant weekly Markdown record or create a clearly labeled revised copy.

## Source-of-truth and quality controls

- Use the live operational workbook, source dashboards, marketplace systems, and case records as the sources of truth for their respective data.
- The report is a presentation layer; it must not become a second manually maintained operational database.
- Distinguish confirmed facts from estimates, assumptions, and unresolved items.
- Do not claim that an approval, shipment, listing change, or case resolution occurred unless the underlying source confirms it.
- Check that external imports have refreshed before exporting. If a source is unavailable, identify the gap rather than presenting stale data as current.
- Treat the JSON export's error/loading scan as a safeguard, not a substitute for reviewing source freshness, mapped ranges, and business meaning.

## Implementation status and live verification

The Apps Script source is maintained in [`reports/weekly-report/`](./weekly-report/), and dated JSON snapshots are committed under its `data/` subdirectory.

On **December 5, 2026**, Wesley manually tested all three actions in the live Google Sheets sidebar and confirmed that each worked:

- **Download Weekly Report (PDF)**
- **Cache / Backup Feed**
- **Download JSON (GitHub)**

This confirms a live functional test of the sidebar actions, in addition to repository-level source inspection and JSON parsing. It does not claim a separate audit of every workbook formula, source mapping, or underlying data value. The workbook's recorded changes and functional layers are summarized in [HA Reporting Hub — Workbook Architecture](./workbook-operations-architecture.md).

One code-level limitation remains documented in the [Apps Script README](./weekly-report/README.md): the current date normalizer falls back to today's date when Week Of is blank or unparseable. This should be changed to fail-closed validation before relying on the filename as a guaranteed reporting-period identifier.

## Related resources

- [HA Ops Tools Apps Script source and JSON snapshots](./weekly-report/)
- [HA Reporting Hub — Workbook Architecture & Change History](./workbook-operations-architecture.md)
- [HA Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460)
- [Weekly operations meeting/report template](./weekly-ops-meeting.md)
- [Reports index](./README.md)
