# HA Reporting Hub — Workbook Architecture & Change History

**Workbook:** [HA Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460)  
**Live audit trail:** Workbook Change Log tab  
**Related implementation:** [HA Ops Tools — Weekly Report Apps Script](./weekly-report/)  
**Last reviewed:** December 5, 2026

## Purpose

The HA Reporting Hub is a connected operational workbook for daily execution, approvals, reporting, project visibility, and data consistency. Its tabs are designed to work together rather than function as isolated trackers.

The Google Sheet remains the live workbook and audit trail. This document explains the recorded structure and relationships; it does not replace the live tabs or independently verify every formula and range.

## Change-log baseline

The Workbook Change Log reported the following figures on December 5, 2026:

| Measure | Recorded value |
|---|---:|
| Total logged changes | 14 |
| Tabs / areas updated | 14 |
| Changes in the last 7 days | 14 |
| Pending / review items | 0 |

The log contains entries CL-001 through CL-014, dated December 1–5, 2026. Each entry records the affected tab or area, change type, summary, reason, contributor, approval field, status, and notes.

**Attribution and approval interpretation:** The entries identify Wesley as the contributor and list Justin in the `Approved By` column. The individual row status is the more precise recorded state: CL-004 is marked **Approved**; the other entries are marked **Completed**. Do not reinterpret a Completed status as a separately documented approval decision.

## Recorded workbook changes

| Change ID | Tab / area | Recorded change | Operational purpose |
|---|---|---|---|
| CL-001 | Need Approval | Created approval tracker | Centralize questions and items requiring Justin's sign-off |
| CL-002 | Case Register | Standardized columns, priority tags, and days-open formulas | Improve marketplace case tracking |
| CL-003 | Company Directives | Created directives log | Preserve active pricing, promotion, and policy guardrails |
| CL-004 | Sheets Style Kit | Established palette, typography, and status fills | Standardize workbook presentation |
| CL-005 | Sheets Hub | Created daily operations hub with 12 tracked links and scorecard | Provide a single navigation point |
| CL-006 | Change Log | Created live scorecard and input zone | Maintain an auditable workbook change history |
| CL-007 | Feed / Feed Backup | Connected live IMPORTRANGE feeds and static backup | Automate source-data pulls with a recovery fallback |
| CL-008 | Weekly Operations Report | Built formula-driven Monday report | Consolidate KPI, supply, and case visibility for review |
| CL-009 | Weekly Snapshots | Created append-only archive with live staging row | Preserve historical weekly metrics |
| CL-010 | TODO | Created master task log with KPI strip and weekly priorities | Track execution and feed the weekly report |
| CL-011 | Projects & Case Studies | Created initiative tracker PRJ-001 to PRJ-005 | Give visibility into multi-week projects and case studies |
| CL-012 | Monthly Sales Report Staging | Created reusable marketplace sales staging workflow | Reduce manual-copy errors into HA Inventory Plan Actuals |
| CL-013 | Product_Master_Key | Created centralized product identifier and reference table | Reduce SKU and marketplace-ID mismatches |
| CL-014 | README / HA Ops Tools | Updated playbook, tab directory, handoff guide, and Apps Script documentation | Improve onboarding and maintainability |

The CL-014 notes refer to a **15-tab directory**. That directory count is distinct from the change-log metric of 14 tabs / areas updated.

## Functional architecture

The recorded changes establish these connected layers:

1. **Navigation and standards** — Sheets Hub provides entry points; Sheets Style Kit provides shared visual conventions; the workbook README and playbook support onboarding.
2. **Governance and auditability** — Need Approval centralizes decision requests; Company Directives records operating guardrails; Change Log records workbook modifications.
3. **Reference and source data** — Product_Master_Key provides consistent product identifiers; Feed imports source data; Feed Backup preserves a static fallback when imports are not ready.
4. **Daily execution and issue management** — TODO tracks work and weekly priorities; Case Register tracks marketplace cases.
5. **Reporting and history** — Weekly Operations Report consolidates operational signals; Weekly Snapshots preserves historical weekly outputs; Monthly Sales Report Staging standardizes monthly marketplace actuals.
6. **Initiative visibility** — Projects & Case Studies tracks multi-week work, including the R6 3PL-versus-AWD case study.

These are functional relationships described by the workbook change log and implementation notes. They are not a claim that every dependency, formula, or source mapping has received a separate technical audit.

## Weekly report automation and live verification

The weekly reporting workflow is documented in [Weekly Operations Report — Export & Archive Workflow](./weekly-operations-report-workflow.md), with source code in [weekly-report/](./weekly-report/).

Wesley manually tested all three actions in the live Google Sheets sidebar on December 5, 2026:

- **Download Weekly Report (PDF)**
- **Cache / Backup Feed**
- **Download JSON (GitHub)**

Wesley confirmed that all three actions worked in the live workbook. This is a user-performed functional check of the sidebar actions, in addition to repository-level source and JSON review. It is not a substitute for a separate audit of every workbook formula, source mapping, or data value.

The dated JSON snapshot under [weekly-report/data/](./weekly-report/data/) is the structured companion to the reviewed report. Preserve dated snapshots as historical artifacts; do not overwrite issued snapshots silently.

## Maintenance rules

- Keep the Google Sheet as the live source for workbook state and its Change Log as the live modification history.
- Update the repository documentation when the workbook's structure, important dependencies, or verified automation behavior materially changes.
- Do not duplicate the entire live Change Log in multiple Markdown files; link to the workbook and summarize its architecture here.
- Distinguish **Completed** implementation from an explicitly recorded **Approved** status.
- Preserve dated report snapshots. Corrections should be documented without silently replacing an issued historical artifact.
- Verify live source data before changing operational statuses; repository documentation is not a replacement for the live workbook.
