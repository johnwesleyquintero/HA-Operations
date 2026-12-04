# Reports — Priority Summary & Daily Tracker

> **Purpose:** One lightweight landing page for current operational priorities and a repeatable daily work log. Detailed case/project records and live trackers remain the source of truth.

**Workbook architecture:** [HA Reporting Hub — Workbook Architecture & Change History](./workbook-operations-architecture.md) — documents the workbook's 14 logged changes, functional layers, governance conventions, and verified sidebar actions. The live [HA Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460) remains the source for its current tabs and Change Log.

**Weekly presentation workflow:** [Weekly Operations Report — Export & Archive Workflow](./weekly-operations-report-workflow.md) — refresh and review SH-01, export the PDF and validated JSON snapshot, email the PDF for review, and archive both dated artifacts. The [Apps Script source, implementation notes, and JSON snapshots](./weekly-report/) are maintained in the `weekly-report/` directory.

**Last reviewed:** December 5, 2026 (workbook architecture and weekly-report implementation documentation updated; live sidebar actions manually tested by Wesley; operational priority rows below not revalidated)  
**Owner:** Wesley Quintero

## Current Priority Summary

Work from the highest operational risk first. Recheck live Seller Center, Asana, email/Slack, and source trackers before changing a status; this summary is a navigation aid, not a replacement for those records.

| Priority | Workstream | Current status | Next action | Detail |
|---|---|---|---|---|
| **P2 — Canada capacity / replenishment** | Canada FBA capacity and 126-unit replenishment | Keep Classic (108 units) and Premium (18 units) shipments in draft. Demand is projected to decline in November/December and current inventory was assessed as sufficient through January; no paid capacity request submitted. Premium monthly forecast should be revalidated when the locked source filter is available. | Monitor actual sales, available FBA/Proline stock, and forecast; reopen the capacity decision only if coverage deteriorates. Do not incur capacity fees without Justin's approval. | [Decision record](../inventory/canada-fba-capacity-review-2026-10-31.md) · [HA Inventory Plan](https://docs.google.com/spreadsheets/d/1pzVXLu4Woje4T-nETeaNULH0pPAdaMJ1infnsxzyy7E/edit?gid=1155215638#gid=1155215638) |
| **P1 — Inventory guardrail** | Amazon US stock protection / channel allocation | Amazon US takes priority over optional TikTok/Walmart replenishment when stock is constrained. Pause additional UK seasonal shipments until around May 2027 and reserve Canning Kit inventory for Amazon US only. Check the planning sheet before reallocating stock and escalate conflicts to Justin. | Review the live stock and replenishment plan; flag stockout risk before any non-US-Amazon send. | [Stock health](../inventory/stock-health-by-product-channel.md) · [Inventory Plan](https://docs.google.com/spreadsheets/d/1pzVXLu4Woje4T-nETeaNULH0pPAdaMJ1infnsxzyy7E/edit?gid=1155215638#gid=1155215638) · [Weekly ops meeting](./weekly-ops-meeting.md) |
| **Closed — reporting control** | Walmart phantom inbound — 918 Premium Food Mill units (shipment 8862220WFA) | Walmart closed case #16866157 and declined cancellation. HA has stopped the support escalation; Wesley added a shipment-specific exclusion formula and validation check to keep the 918 phantom units out of reporting. The Seller Center record remains; Walmart-side correction is not confirmed. | Continue routine validation that this shipment remains excluded and legitimate inbound remains included. Reopen only if the control fails, operational impact returns, or Walmart offers a new actionable path. | [Case record](../inventory/walmart-wfs-phantom-inbound-8862220wfa.md) · [Walmart case #16866157](https://seller.walmart.com/supporthub/your-cases/case-details?caseNumber=16866157) · [Asana](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220010725209075) |
| **P1 — High** | Amazon UK identity verification | Canada reportedly fixed; UK bill document submitted and approval pending. Keep the overall issue open until UK access is confirmed. | Monitor the review; follow up through the existing case if no response arrives within the expected window. | [Case 22710018171](../issues/amazon/22710018171.md) · [Asana](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1219691863404595) |
| **Resolved** | Walmart seller-fulfillment suppression | Walmart lifted the suppression badge; seller-fulfilled listings are active and case 16739258 is closed. No active follow-up remains. | Continue routine marketplace health checks; reopen/escalate only if suppression recurs or Walmart requests more information. | [Case 16739258](../issues/walmart/16739258.md) · [Asana](https://app.asana.com/1/1211857003594679/project/1218837550901608/task/1219444097923296?focus=true) |
| **P1 — High** | TikTok FBT / Estes appointment | Support clarified the process; the specific shipment appointment and SOP update remain open. | Verify appointment with Estes for reference AMC0015150, then update the FBT inbound SOP. | [Ticket & follow-up](../issues/tiktok-shop/202610211812500237.md) · [Estes tracking](https://www.estes-express.com/myestes/shipment-tracking/?type=PO&query=AMC0015150) |
| **P1 — Milestone** | R6 logistics optimization | Initial outreach started; workbook audit is complete. Need comparable itemized quotes and verified shipment/destination costs; October 29 meeting also identified Rivera Air Freight as an AGL alternative and DDP locations as pending Global response. | Check existing correspondence, follow up only where needed, request Rivera quote, collect destination/customs/DDP/3PL costs, and update the comparison workbook with verified values. | [R6 brief](../projects/R6-logistics-optimization/R6-logistics-optimization.md) · [R6 recovery](../projects/R6-logistics-optimization/R6-recovery.md) · [RFQ Knowledge Base](../knowledge-based/rfq-kb.md) · [Live Comparison Workbook](https://docs.google.com/spreadsheets/d/1kHKgk26CfQT1QtTZmA09Qf7l5dMD5mijonewIB6E1Ug/edit?gid=100#gid=100) |
| **P2 — Medium** | TikTok auto-created inbound reconciliation | Support traced order creation to merchant-configured automation; inventory discrepancy remains unresolved. | Review original inbound order and NCI ticket; reconcile 18 planned, 0 FC-received, and 12 additionally reconciled units before taking shipment/appointment action. | [Ticket record](../issues/tiktok-shop/202610221812500220.md) · [Asana](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1219792372853538?focus=true) |
| **P2 — Time-sensitive** | Listing Change Calendar / MYE title tests | Classic MYE is scheduled pending Amazon validation; Compact is submitted pending content approval; neither is confirmed LIVE. Premium current experiment is active (12 days left as shown Oct 30), so hold the next test until completion and eligibility confirmation. Justin approved proceeding toward Nov 2, pending Muk’s final title review and Amazon approval/actual start. | Verify Classic/Compact status and actual start dates; share title proposals with Muk; coordinate the US premium-tag/potato image refresh and R2 CTR/CPR tracking; resolve T-003/T-004 vs. R2 CTR window and T-005 coupon/listing overlap. Do not mark tests LIVE until Seller Central confirms. | [A/B planning guide](../ab-test/README.md) · [Calendar draft](../ab-test/listing-change-calendar.md) · [Live calendar](https://docs.google.com/spreadsheets/d/1L5jMrKAYBrO1Q6lrg1fdAKKjkiDS3jgxw6F9STgmD7g/edit?gid=101#gid=101) |
| **P2 — Creative / CTR** | Food Mill images and R2 CTR/CPR | Updated Classic, Premium, and Compact images with US premium/brand tag and potato visuals are pending Justin's asset handoff. Image test should be coordinated with the R2 CTR window; check whether May already maintains a CPR tracker before creating another. | Obtain Drive link, organize image inventory, confirm approved versions, and log the image-change date and results. | [Creative & Brand Assets](https://drive.google.com/drive/folders/1cuNij3bOBUQ1-3rsA_3Z6zwgFA2TZTOu) · [Listing Change Calendar](https://docs.google.com/spreadsheets/d/1L5jMrKAYBrO1Q6lrg1fdAKKjkiDS3jgxw6F9STgmD7g/edit?gid=101#gid=101) · [Weekly ops meeting](./weekly-ops-meeting.md) |
| **Recurring** | Weekly Operations Report | Monday reporting cadence; confirm the team's expected deadline because prior notes reference both 8 AM and 9 AM EST. | Refresh marketplace health, inventory, cases, A/B tests/creative, logistics, and decisions needed; confirm deadline with Victoria if still unclear. | [Weekly ops meeting/report template](./weekly-ops-meeting.md) · [Reporting Hub](https://docs.google.com/spreadsheets/d/14RJd1ChEe8JbpyNPA4x30BNR7VysFLEpLHQUpjElOKs/edit?gid=926197460#gid=926197460) |

### Calendar / listing change priorities

- [ ] **T-001 / T-002 — Launch verification:** The planned October 19, 2026 start has passed. Confirm whether the Classic and Premium title tests actually launched. If not, agree revised dates and document the reason.
- [ ] **T-003 / T-004 — Measurement-window conflict:** The planned November 2 A+ work overlaps the R2 Classic CTR measurement window through November 15. Resolve the timing and measurement plan before launch.
- [ ] **T-010 / P-001 — Compact creative and inventory timing:** Confirm the drawer-storage A+ creative is ready and schedule against current restock/inbound information so the update timing is evaluated against the 7,080 AWD units. Compact has no sales, so use a before/after read rather than treating it as an A/B test.
- [ ] **T-011 / P-002 and T-012 / P-003 — Seasonal assets:** Obtain and approve the Classic and Premium Thanksgiving mashed-potato image sets before scheduling. Brief the two products together; keep the Premium silicone handle visible. Resolve the R2 measurement-window conflict as part of scheduling.
- [ ] **T-005 — Coupon/listing overlap:** Resolve the price/coupon vs. listing-change conflict before scheduling; coordinate against the Promo & Pricing Tracker.
- [ ] **P-001–P-003 — Queue discipline:** Keep all three items **Queued** until dependencies and dates are confirmed. Assign the Calendar ID and change status to **Scheduled** only after scheduling is agreed.
- [ ] **T-013 / T-014:** Confirm cranberry creative and reconcile December timing with Black Friday/Cyber Monday and pricing activity.
- [ ] **T-008 / T-009:** June 2027 tomato-season timing is an assumption; confirm it before treating the dates as committed.

**Listing-change guardrails:** one listing change per product at a time; do not overlap price/coupon changes with listing changes; do not launch asset-dependent work before creative approval. Nox-suggested dates are proposals, not commitments. Record baseline, result, lift, decision, learning, and proof link.

## Daily Tracker

Add one dated row per working day. Keep entries short and outcome-focused; link to the detailed record instead of copying the full investigation here. Use **Blocked** when an external response or decision is required, and distinguish work completed from work merely planned.

| Date | Today's top priorities | Completed / outcome | Blocker or decision needed | Next action / owner | Status |
|---|---|---|---|---|---|
| YYYY-MM-DD | 1.  2.  3. |  |  |  | In progress |
| YYYY-MM-DD | 1.  2.  3. |  |  |  | In progress |
| YYYY-MM-DD | 1.  2.  3. |  |  |  | In progress |

### Daily close-out checklist

- [ ] Check urgent marketplace/account-health alerts and active high-priority cases.
- [ ] Review inbound shipments, receiving movement, inventory discrepancies, and required appointments.
- [ ] Check Amazon US stockout risk before allocating inventory to TikTok/Walmart; observe the UK seasonal pause and Canning Kit US-only restriction.
- [ ] Check time-sensitive listing tests, creative dependencies, and price/promo conflicts.
- [ ] Move the most important R6 logistics follow-up forward and update the project log only when progress or a blocker materially changes.
- [ ] Record completed outcomes, decisions needed, owner, and next action.
- [ ] Update linked source trackers/case files where the underlying status changed.

### Weekly reporting checklist

- [ ] Account health and listing suppressions across relevant marketplaces.
- [ ] Inventory cover, inbound shipment status, receiving/check-in exceptions, and stranded/unfulfillable items.
- [ ] Support case status, aging, and decisions or evidence needed.
- [ ] A/B test status, creative readiness, and documented results/learnings.
- [ ] Forwarder outreach, comparable quotes, logistics risks, and R6 milestone status.
- [ ] Clear requests for GM/CEO decisions.

## Source-of-Truth Rules

1. **Live trackers and platform records outrank this summary.** Verify before acting.
2. **Do not guess or silently resolve gaps.** Mark data as unknown/unconfirmed and identify who can confirm it.
3. **A support reply is not always operational closure.** Verify the real-world outcome (access restored, suppression lifted, appointment booked, units reconciled).
4. **Avoid duplicate records.** Keep detailed evidence in the relevant case/project file and link to it here.
5. **Update this page when priorities or next actions materially change**, not for every minor message.
