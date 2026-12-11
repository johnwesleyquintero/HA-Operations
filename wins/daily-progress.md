# Daily Progress Log

The primary daily update and activity record for Hungry Artisan operations. Add meaningful work here as it happens—even a small follow-up, check, request, decision, or completed action can be a concise bullet with a link to its supporting record. Keep detailed execution notes in the relevant tracker or project file; this log provides the quick status and evidence trail.

---

## 2026-12-12 — Compact Food Mill MCD destination-correction escalation

- **Estes reconsignment remains unresolved:** Documented the 96-unit Compact Food Mill MCD shipment created under Amazon shipment ID `repl-ship-7ff6dcfa-573e-4f50-a944-256432b2ebe0`, TikTok inbound order `IBR5770126130998710790`, Amazon tracking ID `AMC0017060`, Estes PRO `2972794257`, and BOL `60107301206013046`. The intended destination is TikTok FBT XD01_ONT1, 4560 Hamner Ave, Eastvale, CA 91752; the MCD order currently carries the incorrect Walmart WFS destination in McCordsville, IN.
- **Pre-pickup notice:** Wesley reports that Estes was contacted on Dec 1 about the incorrect ship-to address, before the Dec 7 pickup. Preserve the original Dec 1 email thread as evidence of advance notice; do not imply that Estes accepted or completed a reroute at that time.
- **Amazon AWD response:** On Dec 1, Amazon AWD (Case 23757823191) stated that an MCD ship-to address cannot be changed after order creation and advised coordination with the LTL carrier. Amazon supplied tracking ID `AMC0017060`. This is carrier-coordination guidance, not explicit authorization for Estes to amend the BOL or reconsign the freight.
- **Carrier escalation:** On Dec 11, Wesley requested that Estes redirect the shipment to TikTok FBT Eastvale. Estes personnel escalated the request internally; on Dec 12, OS&D asked for Amazon authorization because Amazon is the paying party, noted Wesley was not listed on the BOL, and requested confirmation that Hungry Artisan is part of Enriched Products, potentially supported by company letterhead.
- **Evidence supplied Dec 12:** Wesley replied with the Amazon AWD email and a screenshot showing the TikTok shipping label and inbound details. Wesley reports that the supplied TikTok label matches the label associated with the shipment. This supports the intended destination but does not itself establish authority to amend the BOL.
- **Current status:** **Reroute requested — not confirmed.** Estes has not yet confirmed that the shipment has been reconsigned or that delivery details have been changed. Authorization from Amazon and/or proof of the Hungry Artisan–Enriched Products relationship may still be required. Do not mark the shipment redirected or delivered to TikTok until Estes confirms the revised destination and final delivery evidence is available.
- **Next action:** Await Estes' response to the Dec 12 evidence. If authorization remains the blocker, request Amazon AWD to contact Estes directly and authorize the change; provide official Enriched Products letterhead confirming the Hungry Artisan relationship if requested. Confirm any reconsignment fee and obtain approval before accepting additional charges.
- **Source records:** Amazon AWD Case `23757823191` and Dec 1 email; Estes email thread for PRO `2972794257` / BOL `60107301206013046` (Dec 1–12), including the Dec 12 OS&D request and Wesley's evidence reply. Email content and attachments were supplied by Wesley; this repository entry is a timeline summary, not a carrier confirmation.

---


## 2026-12-05 — R6 closure and task-status reconciliation

- **R6 logistics optimization closed:** Updated task export records seven providers' rate cards collected, comparison prepared for Justin, and Justin's decision to retain AWD over the evaluated 3PL alternatives. Pending Matrix Fulfillment and PCLA follow-ups are closed; no further R6 3PL outreach or quote collection is required from Wesley. The comparison and rate cards remain archived as reusable references.
- **Separate future logistics direction:** Retain AWD while benchmarking AGL against DDP options from Rivera, Tactical, Leopard, and NTMK when relevant pricing is available. This is separate from the completed R6 project and is not approval to reroute shipments.
- **Updated task export:** 35 tracked tasks — 33 Completed, 1 In Progress, 1 Not Started. TC-031 (monitor ongoing shipments) is In Progress; TC-024 (main-image CTR / brand-positioning text) is Not Started and explicitly deferred. All other task records are Completed.
- **Reporting Hub implementation:** TC-032 through TC-035 are marked Completed — Verified in the updated task export. Wesley manually tested all three Apps Script sidebar actions: PDF export, Feed backup, and JSON export. Implementation and workbook architecture documentation are maintained under reports/.
- **Source alignment:** Updated the current priority record, R6 project brief/recovery file, provider rate-card archive, and WesAI context. Dated audit snapshots remain unchanged as historical evidence.

## 2026-12-04 — Management direction, inventory actuals, and tracker updates

- **December 3–4 Operations Team Meeting / company direction:** Recorded Justin's dated direction to stop TikTok replenishment and sell through existing inventory, plan TikTok discontinuation in 2027, stop Walmart Premium Food Mill replenishment and sell through remaining stock, retain AWD, and compare AGL with DDP freight options for future logistics decisions. See [meeting and November actuals reconciliation](../reports/2026-12-03-operations-meeting-and-november-actuals-reconciliation.md).
- **Walmart assortment boundary:** Current Wesley-managed Walmart products are Canning Kit, Compact FM, and Classic FM. Premium FM is not to be replenished and is to be discontinued after current stock runs out.
- **November Actuals reconciliation:** The staging sheet used order sales. DIR-004 requires net units; recorded product-level corrections and unverified-source exclusions in the reconciliation report. The live workbook must be checked to confirm the corrections before Demand consumes the values; this repository entry does not claim a live sheet edit.
- **Case / task register snapshot:** Supplied Case Register: 2 active/open, 2 high priority, 0 stale, 9 closed, 82% resolution. Supplied Operational Log: TC-001 through TC-004 marked verified. Row 19 TikTok PDP technical escalation belongs to Juls; do not take it back. Row 15 remains no resolution / no further action for Wesley.
- **Tracker style kit:** Supplied Operational Log reports the house style kit applied across the tracker. Palette and task details are recorded in the dated reconciliation report.
- **TikTok pricing archive:** The Retail + Promotion playbook is now historical reference under the dated channel pullback direction; no new pricing work should be initiated from it unless management changes direction.
- **November Actuals workbook audit:** Recorded Gemini's formula-level findings: post-close Demand backfill makes the Forecast comparison circular; the Oct 17 Titan/Nox D3 label is stale for November, which Wesley staged Dec 3 and copied into Actuals Dec 4; weekly Paste tabs are inventory snapshots, not monthly Actuals sources; and Amazon/TikTok/Walmart metrics do not fully meet DIR-004 net-unit requirements. Added future controls for settlement tie-out, locked pre-close forecast snapshots, and monthly source metadata. No historical values or live workbook formulas were changed. See the [detailed audit addendum](../reports/2026-12-03-operations-meeting-and-november-actuals-reconciliation.md#addendum--gemini-workbook-formula-and-november-actuals-audit-2026-12-04).
- **Lessons learned — AI collaboration and Actuals controls (Dec 4):** Added a dated operational addendum documenting independent verification across AI tools, the distinction between orders and net units, circular post-close forecast comparisons, monthly source metadata, neutral recommendation framing, fatigue-aware verification, and explicit division of labor. Findings remain attributed to the reported workbook audit; live Sheets corrections and source-level reconciliation are still open. See [lessons learned addendum](../reports/2026-12-03-operations-meeting-and-november-actuals-reconciliation.md#addendum--lessons-learned-ai-collaboration-and-november-actuals-audit-2026-12-04).

## Operational Snapshot

| Metric | Current |
|---|---:|
| Tracked tasks | 35 |
| Completed tasks | 33 |
| In Progress | 1 |
| Not Started | 1 |
| R6 provider rate cards collected | 7 |
| R6 status | Closed — AWD retained |

*Task counts and R6 outcome reflect the updated HA Reporting Hub TODO export supplied by Wesley on Dec 5, 2026. TC-031 is the remaining in-progress task; TC-024 is explicitly deferred. Historical provider counts in older audits and tracker snapshots are not current.*

---

## Current Status

<details>
<summary><strong>To-do / deferred</strong></summary>

- **TC-024 — Main-image CTR impact tracking & brand-positioning text application:** Not Started; explicitly deferred pending meeting/reprioritization. Resume only when reprioritized and wording is confirmed.
- R6 provider collection, comparison preparation, and Matrix/PCLA follow-ups are closed. Do not restart 3PL outreach from older audit recommendations.
- Future logistics direction is to retain AWD and benchmark AGL against DDP options when relevant pricing becomes available; no shipment reroute or provider selection is authorized by that direction.

</details>

<details>
<summary><strong>In Progress</strong></summary>

- **TC-031 — Monitor ongoing shipments:** In Progress. Update status across relevant files for existing POs and replenishment. Target date remains TBA; use the HA Shipping Tracker and live marketplace/carrier records to verify changes before closing.
- **TikTok/Walmart shipment execution:** MCD pallet quantities are now confirmed as 1 pallet each: Compact Food Mill (ASIN B0DZ74BS2D), 12 cases × 8 = 96 units for TikTok FBT; Premium Food Mill (ASIN B0DVGW1DPG), 16 cases × 6 = 96 units for Walmart WFS. Walmart MCD fees shown in Wesley's supplied screenshot: $22.40 processing + $102.76 transportation = $125.16 total; estimated delivery Dec 11, 2026. TikTok Seller Center login access was restored by flushing DNS. Downstream shipment creation/status in TikTok FBT and Walmart WFS remains to be verified. See the [MCD confirmations and remaining actions](../todo/to-do.md).
- **TikTok product-page access and pricing:** The Nov 26 variation-level promotion update showed Classic/Premium at expected prices on the prior check, with Compact still under monitoring. On Nov 27, Justin flagged a separate customer-facing price discrepancy; keep that pricing issue separate from regional access. For regional access, TikTok Support has now provided three negative responses/constraints: it could not troubleshoot further or manually override the availability result and requested a check from someone physically in the US; the customer-facing PDP returns “The product is not currently available in your country or region”; and TikTok said the account region cannot be changed without 60 days of recent US use. Wesley also reports that the PDP is accessible through the operations@ session but not his wesley@ session; the reason for this difference is unconfirmed. Wesley has completed the investigation, available troubleshooting, support follow-up, and Asana documentation. Do not repeat the same case without new evidence or a materially different escalation path. Remaining PDP verification should be handed to an authorized US-session or US-based person. Wesley will not use VPN to bypass the restriction. See the [issue record](../issues/tiktok-product-page-region-access/README.md) and [Asana task](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155?focus=true).

</details>

<details>
<summary><strong>Completed</strong></summary>

- **DW-2026-12-02-001 — TikTok regional-access investigation documented:** Consolidated the three TikTok support responses/constraints, the observed operations@ versus wesley@ access difference, the unconfirmed root-cause boundary, and the remaining US-session verification handoff in the [issue record](../issues/tiktok-product-page-region-access/README.md). Wesley’s investigation and documentation are recorded as complete; the customer-facing PDP issue remains open pending verification by someone with appropriate US access. [Asana task](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155?focus=true).

- **DW-2026-11-30-001 — MCD pallet quantity confirmations:** Confirmed both planned 96-unit, single-SKU pallet configurations in the MCD records: Compact Food Mill (B0DZ74BS2D), 12 cases × 8, TikTok FBT, 1 pallet from IUTE; Premium Food Mill (B0DVGW1DPG), 16 cases × 6, Walmart WFS, 1 pallet from IUTE (16155 W Elwood St, Goodyear, AZ 85338) to IND3 (5756 Enterprise Drive, McCordsville, IN 46055). Walmart fees shown in Wesley's supplied screenshot: $22.40 processing + $102.76 transportation = $125.16; estimated delivery Dec 11, 2026. This confirms MCD pallet quantities only; downstream shipment creation, dispatch, and delivery remain separate checks.

- **DW-2026-11-30-002 — Daily operations monitoring and tracker review:** Posted a Nov 30 shift-out update reporting monitoring of logistics shipment-status communications; review/maintenance of the Inventory Planning & Shipping, Freight Forwarder Outreach, Reporting Hub, A/B Testing, Listing Change Calendar, Promo & Pricing, and Case Trackers; and general marketplace health/backlog checks. This records the reported review activity, not specific tracker changes or shipment outcomes. [Slack update](https://hungryartisan-lmr7494.slack.com/archives/C0B22G27KT6/p1796062315868619).
- **DW-2026-11-30-004 — Daily operations audit:** Added [Grok's Nov 30 audit](../todo/2026-11-30-grok-audit.md) to the audit workspace. Its earlier MCD-open assessment was superseded by the later Nov 30 MCD confirmation recorded in DW-2026-11-30-001; the audit file itself does not verify downstream shipment creation. [Audit commit](https://github.com/johnwesleyquintero/HA-Operations/commit/b1578a645c3b8c9155b7b6306b74197d34c8a74e).

- **DW-2026-11-29-001 — Daily operations audit:** Added the [Nov 29 audit](../todo/2026-11-29-grok-audit.md) to the audit workspace. The committed file records open MCD and TikTok/Walmart shipment checks; its references to Nov 29 Amazon receiving notifications and the Nov 28 Lansil follow-up were not independently confirmed in this run.
- **DW-2026-11-28-001 — Amazon UK listing reinstated (ASIN B0DVGW1DPG):** Amazon UK Seller Support confirmed directly on Nov 28 that the appeal was reviewed and the Premium 4-Disc Stainless Steel Food Mill listing was reinstated in the Amazon.co.uk store. Justin also confirmed the listing was reactivated and the case was closed. Original issue: suspected intellectual-property violation / Potential Trademark Logo Misuse involving Bosch branding on the main image. Case `13417989102`; no further action recorded unless the listing remains inactive after the prescribed update window. [Amazon case dashboard](https://sellercentral-europe.amazon.com/cu/case-dashboard/view-case?caseID=13417989102) · [Justin's case correspondence](https://mail.google.com/mail/u/0/?ogbl#inbox/FMfcgzQjhKNcSRkXVVcpFxpdCbRdcrXz).
- **DW-2026-11-28-002 — R6 review and comparison-stage documentation:** Updated the [R6 project record](../projects/R6-logistics-optimization/R6-logistics-optimization.md) with Justin's Nov 27 management direction and comparison feedback, including the pause on provider outreach, missing delivery-cost data to Amazon destinations, and validation requirements for formulas, equivalent service scope, billing units, and assumptions. The record separates Stage 1 price mapping (diagnostic) from Stage 2 provider gap closure (paused pending management direction). The price map remains in progress and is not a final TCO ranking or provider recommendation.
- **DW-2026-11-28-003 — HA spreadsheet registry:** Created [spreadsheet-registry.md](../spreadsheet-registry.md) and linked it from the [README](../README.md). The metadata-first catalog distinguishes workbook purpose, status, owner vs. creator, update cadence, dependencies, data-entry method, and Nox access checks; draft/proposed workbooks remain unapproved until explicitly accepted. The registry is an index, not a live data source, and does not prove access.
- **DW-2026-11-28-004 — Grok daily operations audit:** Added [Grok's Nov 28 audit](../todo/2026-11-28-grok-audit.md), capturing the Amazon UK reinstatement, open MCD/shipment verification, the 3PL count discrepancy, and current follow-ups. The audit flags a Nov 28 Lansil follow-up email, but no matching outbound message surfaced in the accessible Gmail search; that claim remains unverified and is not treated as a confirmed send.
- **DW-2026-11-27-001 — Operations team meeting and management direction:** Held the Nov 27 Operations Team Meeting with Justin. He paused additional 3PL provider outreach while reviewing the existing rate cards and comparison work, and shifted immediate focus to TikTok/Walmart shipment execution. The meeting confirmed 96-unit food-mill pallet configurations. No provider shortlist or routing change was approved. [R6 management review](../projects/R6-logistics-optimization/R6-logistics-optimization.md) · [Meeting actions](../todo/to-do.md).
- **DW-2026-11-27-002 — WesAI operations context guide:** Added [wesAI.md](../wesAI.md), a concise internal fallback guide covering HA scope, operating rules, source-of-truth hierarchy, current focus, and repository retrieval guidance. It is orientation, not a live tracker.
- **DW-2026-11-27-003 — Daily operations audit:** Added [Grok's Nov 27 audit](../todo/2026-11-27-grok-audit.md), preserving the pre-meeting 3PL status discrepancy and Suaid quote-validity risk; its pre-meeting recommendations were superseded by Justin's later direction.


- **DW-2026-11-26-010 — Weekly operations meeting draft:** Updated the [draft](../reports/weekly-ops-meeting.md) with Nov 26 inventory, inbound, R6, and TikTok status; it remains a draft, with CTR figures still requiring refresh before the meeting.
- **DW-2026-11-26-009 — HA-Operations structure and reference documentation:** Reorganized repository directories, refreshed navigation/spreadsheet links, and added ownership/source-of-truth guidance, R6 reference docs, CRAI files, and the company directory. Documentation changes only; no provider or routing decision was made. [README](../README.md).
- **DW-2026-11-26-008 — Daily operations audit:** Added [Grok's 2026-11-26 audit](../todo/2026-11-26-grok-audit.md); it records the Suaid status discrepancy, quote-validity risk, and TikTok support response without changing canonical status.
- **DW-2026-11-26-007 — Compact MYE title-test task closure:** The Asana task was marked complete after recording Amazon's cancellation; this closes the tracking task only, not a successful experiment. No results or sample size were recorded, and the replacement flow was last documented as ineligible. [Asana task](https://app.asana.com/1/1211857003594679/project/1212049190356078/task/1220036209856668).
- **DW-2026-11-26-005 — CRAI report archive and task closure:** The Asana task was marked complete, and the CRAI report HTML/action-plan files were added under [customer-insights-report](../issues/customer-insights-report/README.md). This is a documentation/task closeout, not a new Amazon case resolution.
- **DW-2026-11-26-004 — TikTok promotional pricing correction:** Corrected the Seller Center vs. PDP price mismatch with a new variation-level promotional discount set; Classic and Premium reflected original prices and discounts, and a promo-end reminder was created. Compact remained under monitoring. [Slack thread](https://hungryartisan-lmr7494.slack.com/archives/C0B1WSLSPK8/p1795626019088299?thread_ts=1795553000.468809&cid=C0B1WSLSPK8).
- **DW-2026-11-26-003 — Compact Food Mill AWD → FBA replenishment:** At Justin's request, created an FBA replenishment for **1,000 units / 125 cases** from AWD. Amazon split the replenishment into **10 shipments**; the Seller Central status reported in Slack was **Executing/Processing**, so this records shipment creation and handoff—not FC receipt or completion. [Slack thread](https://hungryartisan-lmr7494.slack.com/archives/C0BAH90KADV/p1795696957185179) · [Replenishment ID](https://sellercentral.amazon.com/asdn/order-history): `repl-5243603c-0df9-419b-8723-c83252ebc4e3`.
- **DW-2026-11-26-001 — Early shipment execution:** Recorded the first shipment milestone: after joining on 2026-09-28, Wesley created a Compact Food Mill FBA shipment on 2026-09-29 (384 units, 48 cartons, 2 pallets); a Premium Food Mill shipment followed on 2026-09-30 (72 units, 12 cartons, 1 pallet). The tracker snapshot also records an Oct 15 AWD → Walmart WFS shipment (1,008 units) as Closed and an AWD → TikTok FBT shipment (144 units) as Receiving. Across these four records: 1,608 units, 156 cartons, and 10 pallets. These are shipment-record totals, not a claim that all four shipments are closed.
- **DW-2026-11-25-003 — Reimbursement project pause documented:** Updated the [project README](../projects/auditing-reimbursements/README.md), [project plan](../projects/auditing-reimbursements/PROJECT_PLAN.md), and [benchmark](../projects/auditing-reimbursements/BENCHMARK.md) to record the 2026-11-24 management decision and paused status. This completes the documentation update; the in-house pilot itself remains paused, not completed.
- **DW-2026-11-25-002 — Daily operations audit:** Added [Grok's 2026-11-25 operations audit](../todo/audit-corrections.md#8-daily-audit--2026-11-25) to preserve the day's review and open 3PL / TikTok follow-ups; the audit did not change canonical operational status.
- **DW-2026-11-24-001 — Daily operations audit:** Added [Grok's 2026-11-24 operations audit](../todo/audit-corrections.md#7-daily-audit--2026-11-24) to preserve the day's source review, provider updates, documentation gaps, and open next steps.
- **DW-2026-11-23-002 — TikTok access follow-up:** Followed up with TikTok Shop Support requesting a workaround for the US live-product-page access failure; documented the unresolved status and next checks in the [TikTok access handoff](../todo/audit-corrections.md#6-tiktok-product-listing-region-access--follow-up-handoff-2026-11-23) and [root to-do](../todo/to-do.md).
- **DW-2026-11-23-001 — Daily operations audit:** Added [Grok's 2026-11-23 operations audit](../todo/audit-corrections.md#5-daily-audit--2026-11-23) to preserve the day's review and unresolved risks; no material 3PL status change was reported.
- **DW-2026-11-22-001 — Audit and documentation:** Corrected the 2026-11-21 progress snapshot/audit wording and added [Grok's 2026-11-22 operations audit](../todo/audit-corrections.md#4-daily-audit--2026-11-22).
- **DW-2026-11-21-001 — R6 / 3PL tracking:** Updated the canonical 3PL / Forwarder Status Tracker with **5 rate cards received** and **3 providers followed up / awaiting response**. See the [canonical 3PL status record](../todo/to-do.md#sole-active-priority-standard-3pl-pricing).
- **DW-2026-11-21-002 — Documentation:** Updated R6 logistics / 3PL records, documented audit discrepancies, noted comparison table updates, and established this progress-log maintenance standard.
- **DW-2026-11-21-003 — Audit validation:** Reconciled Grok's 2026-11-21 audit against the canonical 3PL status: it undercounted received rate cards by **1 (4 reported vs. 5 canonical)**. Confirmed the comparison table still omits Tactical Logistic Solutions and lists Matrix as `To Follow`, while the canonical tracker records Tactical as received and Matrix as followed up / awaiting. The PCLA classification difference in Justin's DRAFT tracker remains unresolved and requires confirmation; no canonical status was changed.
- **DW-2026-11-20-001 — R6 rate-card comparison:** Mapped received provider rates into the comparison sheet/tracker, preserving provider-specific units, pricing conditions, and service differences. The canonical status record confirms **5 rate cards received**; extraction of all received cards and comparison remain in progress.
- **DW-2026-11-06-001 — Amazon main-image updates (requested by Justin):** Created and published updated main-image creative live on Amazon for **4 listings**: Classic Food Mill ([B08BKKQ2NL](https://www.amazon.com/dp/B08BKKQ2NL)), Premium Food Mill ([B0DVGW1DPG](https://www.amazon.com/dp/B0DVGW1DPG)), Compact Food Mill ([B0DZ74BS2D](https://www.amazon.com/dp/B0DZ74BS2D)), and Canning Kit V2 ([B0CCSMDSY9](https://www.amazon.com/dp/B0CCSMDSY9)). Classic, Premium, and Compact changed to the American tag + FDA badge version; Canning Kit changed to the American tag version. All four updates went live on **2026-11-06**.
- **DW-2026-11-04-001 — Amazon UK identity verification:** Submitted the required billing document for UK marketplace identity verification. Canada marketplace access had been restored by Justin; UK approval/access remained pending.

</details>

<details>
<summary><strong>Progress History (39 entries)</strong></summary>

- **DW-2026-12-02-001 — TikTok regional-access investigation and handoff**
  - **Completed:** Documented the investigation outcome and support constraints in the [TikTok regional-access issue record](../issues/tiktok-product-page-region-access/README.md). TikTok said it could not further troubleshoot or manually override the PDP availability result, required a check from someone physically in the US, and would not change the account region without 60 days of recent US use.
  - **Observed, not explained:** Wesley reports the PDP is accessible through the operations@ session but not his wesley@ session. The underlying reason remains unconfirmed.
  - **Remaining blocker:** US customer-facing PDP verification requires an authorized US-session or US-based verifier. Wesley’s investigation and available escalation are documented; the PDP issue is not marked resolved. No VPN bypass will be used.
  - **Evidence:** [Asana task](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155?focus=true).

- **DW-2026-11-30-001 — MCD Pallet Quantity Confirmations**
  - **Completed:** Confirmed both MCD pallet quantities as 1 pallet each, single SKU: Compact Food Mill (B0DZ74BS2D), 12 cases × 8 = 96 units, from IUTE to TikTok Shop / FBT; Premium Food Mill (B0DVGW1DPG), 16 cases × 6 = 96 units, from IUTE (16155 W Elwood St, Goodyear, AZ 85338) to Walmart WFS IND3 (5756 Enterprise Drive, McCordsville, IN 46055).
  - **Walmart fees / ETA:** Wesley supplied screenshot details showing $22.40 processing + $102.76 transportation = $125.16 total, with estimated delivery Dec 11, 2026.
  - **Boundary:** MCD pallet quantity confirmation is complete. Downstream shipment creation, dispatch, and delivery are not marked complete and still require separate verification.
  - **Reference:** [Canonical MCD confirmations and remaining actions](../todo/to-do.md).


- **DW-2026-11-30-002 — Daily Operations Monitoring and Tracker Review**
  - **Completed (reported):** Posted a Nov 30 shift-out update reporting monitoring of logistics shipment-status communications; review/maintenance of the Inventory Planning & Shipping, Freight Forwarder Outreach, Reporting Hub, A/B Testing, Listing Change Calendar, Promo & Pricing, and Case Trackers; and general marketplace health/backlog checks. This is the reported review activity, not proof of specific tracker changes or shipment outcomes.
  - **Reference:** [Nov 30 shift-out update](https://hungryartisan-lmr7494.slack.com/archives/C0B22G27KT6/p1796062315868619).

- **DW-2026-11-30-003 — Weekly A/B and CVR Report Follow-up**
  - **Progress (still open):** Nox posted the weekly report for Nov 20–27 and requested fresh Manage Experiments confidence/CTR by variant for Classic, Premium, and Compact; Canning Kit live status/start date/experiment ID; Compact stock status; and Nov 20–27 coupon/deal/Lightning Deal status. The report says its experiment status came from Wesley's Nov 19 Seller Central readout, no fresh Manage Experiments readout was available, and Walmart/TikTok/Shopify CVR was not pulled. These requests are not verified current experiment results.
  - **Next step / blocker:** Provide a current Seller Central experiment readout and confirm Canning Kit status, Compact stock, and promotion context before interpreting the report's CVR changes. No reply surfaced in the public Slack search; private channels/DMs were not searched.
  - **Reference:** [Nox's Nov 30 weekly report](https://hungryartisan-lmr7494.slack.com/archives/C0B7CEBJ16U/p1796033031468619).

- **DW-2026-11-30-004 — Daily Operations Audit**
  - **Completed:** Added Grok's Nov 30 audit to the audit workspace. The audit was committed earlier than the later MCD confirmation update; its MCD-open assessment is therefore superseded by DW-2026-11-30-001. [Audit](../todo/2026-11-30-grok-audit.md) · [Commit](https://github.com/johnwesleyquintero/HA-Operations/commit/b1578a645c3b8c9155b7b6306b74197d34c8a74e).
  - **Progress (still open):** The audit's last available Shipping Tracker reference for Premium Food Mill inbound FX261006 (5,898 units) showed On the water with ETA Nov 30, based on a tracker update dated Nov 29; no post-ETA arrival confirmation surfaced. The recorded Suaid freight-estimate validity date reached Nov 30; no extension or refreshed estimate surfaced, so current validity is unknown. The audit's cited Amazon FBA receiving notifications were not independently surfaced as underlying Gmail messages in this run.
  - **Next step / blocker:** Check live Amazon inbound status for FX261006. Keep 3PL outreach paused unless Justin changes direction; treat Suaid pricing validity as unknown until updated evidence is available.
  - **Source limitations:** Google Drive/HA Shipping Tracker and live marketplace records were not directly accessible. Gmail searches for the named FBA shipment IDs surfaced only the Grok audit notification, not the underlying Amazon notices. Asana searches surfaced no modified open tasks for Nov 30. Public Slack search only; private channels/DMs were not searched.

- **DW-2026-11-29-001 — Daily Operations Audit**
  - **Completed:** Added the Nov 29 audit to the audit workspace. The GitHub commit verifies the audit file, not the operational checks it describes. [Audit](../todo/2026-11-29-grok-audit.md) · [Commit](https://github.com/johnwesleyquintero/HA-Operations/commit/50952c6992cf1d9656a11ea31ad4b6aa5d97b84a).
  - **Progress (still open):** MCD confirmations and TikTok/Walmart shipment creation for the two 96-unit pallet configurations remained unverified in the available records. The Premium Food Mill inbound status review due Nov 29 had no confirmed outcome surfaced in this run.
  - **Next step / blocker:** Check live MCD, Amazon, TikTok Shop, and Walmart records; record the actual Premium inbound status before closing the follow-up. No live marketplace or MCD systems were opened in this run.
  - **Source limitations:** The audit reports Nov 29 Amazon FBA receiving notifications and a Nov 28 Lansil follow-up, but the underlying messages did not surface in the Gmail searches used here. Asana task history showed no Nov 29 updates, and public Slack search returned no Nov 29 matches. Private Slack/DMs were not searched.

- **DW-2026-11-28-001 — Amazon UK listing reinstated (ASIN B0DVGW1DPG)**
  - **Completed / confirmed by Amazon:** Amazon UK Seller Support stated on Nov 28 that it reviewed the appeal and reinstated ASIN **B0DVGW1DPG**, Premium 4-Disc Stainless Steel Food Mill, in the Amazon.co.uk store.
  - **Management confirmation:** Justin separately confirmed the listing was reactivated and the case was closed.
  - **Original issue:** Suspected intellectual-property violation / Potential Trademark Logo Misuse involving Bosch branding on the main image.
  - **Case / next step:** Case `13417989102` is resolved. Amazon's email gives a conditional instruction to update price (and quantity for seller-fulfilled offers) if the listing still appears inactive, then allow up to 24 hours; contact Seller Support if it remains inactive after that. No further action is recorded unless that condition occurs.
  - **Evidence:** [Amazon case dashboard](https://sellercentral-europe.amazon.com/cu/case-dashboard/view-case?caseID=13417989102) · [Justin's case correspondence](https://mail.google.com/mail/u/0/?ogbl#inbox/FMfcgzQjhKNcSRkXVVcpFxpdCbRdcrXz).
- **DW-2026-11-28-002 — R6 Review and Comparison-Stage Documentation**
  - **Completed:** Updated the R6 project record with Justin's Nov 27 management direction and comparison feedback: pause additional provider outreach, keep missing delivery costs to Amazon destinations visible, and validate formulas, equivalent service scope, billing units, and assumptions.
  - **Completed:** Documented two separate stages: price mapping is diagnostic work to expose quoted, partial, excluded, defaulted, and unknown charges; provider gap closure is a separate follow-up stage currently paused pending management direction.
  - **Progress (still open):** The price map is not a validated like-for-like total-cost comparison, final TCO ranking, or provider recommendation. No shortlist, provider selection, or routing change is approved.
  - **Next step / blocker:** Continue validating existing comparison inputs and destination-delivery costs when prioritized; do not resume provider outreach unless Justin changes direction.
  - **Evidence:** [R6 management review](../projects/R6-logistics-optimization/R6-logistics-optimization.md) · [Canonical priorities](../todo/to-do.md).

- **DW-2026-11-28-003 — HA Spreadsheet Registry**
  - **Completed:** Created a metadata-first catalog of active, archived, and proposed operational workbooks and linked it from the repository README. It records purpose, status, owner vs. creator, cadence, dependencies, data-entry method, and Nox access-check fields.
  - **Scope:** The registry is an index, not a live inventory, shipment, quote, or performance source. A workbook URL or listed access-check field does not prove access or approval; proposed/draft workbooks remain unapproved until explicitly accepted.
  - **Evidence:** [Spreadsheet registry](../spreadsheet-registry.md) · [Repository README](../README.md).

- **DW-2026-11-28-004 — Grok Daily Operations Audit**
  - **Completed:** Added Grok's Nov 28 audit to the audit workspace. It preserves the Amazon UK reinstatement and flags MCD confirmation / shipment creation as unverified, the unresolved 3PL count discrepancy, and the next operational checks.
  - **Source validation:** The audit also claims a Nov 28 Lansil follow-up email was sent by Wesley. No matching outbound message surfaced in the accessible Gmail searches, so that claim remains unverified and is not recorded as a confirmed send.
  - **Next step / blocker:** Verify MCD confirmations and shipment creation in live systems. Keep the provider-outreach hold and canonical 3PL status unchanged unless new evidence or management direction is confirmed.
  - **Evidence:** [Grok Nov 28 audit](../todo/2026-11-28-grok-audit.md).
- **DW-2026-11-27-001 — Operations Team Meeting and Management Direction**
  - **Completed:** Operations Team Meeting with Justin was held on Nov 27. Justin directed a pause on outreach to additional 3PL providers while he reviews the existing rate cards, freight comparisons, formulas, and source data. Wesley's immediate focus shifted to TikTok and Walmart shipment execution.
  - **Completed:** The meeting confirmed **96 units per food-mill pallet**: Compact 12 cases × 8 units; Classic and Premium 16 cases × 6 units. The plan was to create TikTok shipments for Compact and Premium and a sample Walmart shipment for Premium.
  - **Progress (open):** Justin flagged missing delivery-cost data to Amazon distribution destinations; the apparent Amazon cost advantage may be misleading until formulas, equivalent service scope, and destination-delivery costs are validated. Nox assisted with normalization; validate mapped values against source rate cards and internal records, and do not treat missing charges as zero. No shortlist, provider selection, or routing change was approved.
  - **Progress (open):** Canonical 3PL status remains **5 received / 3 awaiting**, while the rate-card folder README shows **6 received / 2 followed up**. Gemini's meeting-note count and provider-name spellings remain unreconciled. The Nov 27 audit recorded Suaid clarification questions still unanswered and its freight estimate expiring Nov 30. External provider gap-closure outreach is paused per Justin's direction.
  - **Progress (open):** In #tiktok-shop later on Nov 27, Justin recommended one Compact pallet for now, citing low Canning Kit stock, Amazon inventory priority, and the absence of GMV Max ads. This is a recommendation, not proof that the shipment was created.
  - **Next step / blocker:** Check MCD confirmations for Compact TikTok (12 cases / 1 pallet) and Premium Walmart (16 cases / 1 pallet); create/verify TikTok shipments for Compact and Premium and the sample Walmart Premium shipment; post a Slack update to Justin after creation. Review Premium inbound on Nov 29. Keep R6 comparison gaps visible for Justin's review; do not resume external provider outreach unless he changes direction.
  - **Evidence:** [R6 management review](../projects/R6-logistics-optimization/R6-logistics-optimization.md) · [Meeting actions](../todo/to-do.md) · [3PL rate-card tracker](../projects/R6-logistics-optimization/3PL-Rate-Cards-FF-Quote/README.md) · [Justin's Compact-pallet recommendation](https://hungryartisan-lmr7494.slack.com/archives/C0B1WSLSPK8/p1795789020685569).

- **DW-2026-11-27-002 — WesAI Operations Context Guide**
  - **Completed:** Added wesAI.md as an internal fallback context guide for HA scope, operating rules, source-of-truth hierarchy, current focus snapshot, reporting paths, and retrieval guidance. The guide explicitly states that it is not a live tracker.
  - **Progress (scope):** The file is orientation only; current statuses still require the relevant live tracker, marketplace system, Asana, Gmail, or Slack.
  - **Next step / blocker:** Refresh its dated focus snapshot when priorities change; the guide itself did not change operational status.
  - **Evidence:** [wesAI.md](../wesAI.md).

- **DW-2026-11-27-003 — Grok Daily Operations Audit**
  - **Completed:** Added Grok's Nov 27 audit to the audit workspace. It captured the canonical 5/3 versus folder 6/2 discrepancy, Suaid's Nov 30 estimate expiry, and open clarification questions as of the audit time.
  - **Progress (context):** The audit was created before the later Nov 27 Operations Team Meeting. Its pre-meeting recommendation to continue provider follow-ups was superseded by Justin's direction to pause external outreach and review existing data.
  - **Next step / blocker:** Treat the audit as a pre-meeting snapshot; use the Nov 27 management direction in the current to-do and R6 project records for priority.
  - **Evidence:** [Grok Nov 27 audit](../todo/2026-11-27-grok-audit.md) · [R6 management review](../projects/R6-logistics-optimization/R6-logistics-optimization.md).

- **DW-2026-11-27-004 — TikTok Customer-Facing Price Discrepancy**
  - **Progress (open):** Justin asked on Nov 27 why customer-facing listed prices differed from the values in TikTok Seller Center. This followed the Nov 26 variation-level promotion update; the earlier check showed Classic/Premium at expected prices while Compact remained under monitoring. No fix for the later discrepancy was verified.
  - **Later update (Nov 28, 00:39 PHT):** Juls said the team should raise the discrepancy with TikTok Shop Support. No support escalation was verified in the accessible records.
  - **Next step / blocker:** Compare per-variant Seller Center values against customer-facing listing prices, confirm Compact PDP pricing, and raise the discrepancy with TikTok Shop Support. Root cause remains unknown; keep it separate from the regional product-page access issue.
  - **Evidence:** [Justin's #tiktok-shop message](https://hungryartisan-lmr7494.slack.com/archives/C0B1WSLSPK8/p1795794277862699) · [Juls' later support-escalation recommendation](https://hungryartisan-lmr7494.slack.com/archives/C0B1WSLSPK8/p1795797557418749).


- **DW-2026-11-26-010 — Weekly operations meeting draft refreshed**
  - **Completed:** Updated the draft with the Nov 26 Compact AWD → FBA transfer, channel allocation, inbound pipeline, R6 status, and TikTok pricing/access updates.
  - **Progress (open):** The document remains a draft; weekly CTR values are placeholders pending refresh. Its R6 section still uses the canonical 5 received / 3 awaiting count while the rate-card folder README shows 6 / 2.
  - **Next step / blocker:** Refresh CTR values and reconcile the Suaid count discrepancy before presenting the R6 shortlist. No meeting decision is recorded by this draft update.
  - **Evidence:** [Weekly ops meeting draft](../reports/weekly-ops-meeting.md).
- **DW-2026-11-26-009 — HA-Operations structure and reference documentation**
  - **Completed:** Reorganized the repository's to-do, wins, project, issue, report, and knowledge-reference structure; refreshed navigation/spreadsheet links; documented directory ownership, source-of-truth, and AI-collaboration boundaries in the [README](../README.md). Added R6 logistics reference/project docs, CRAI report files, and the company directory.
  - **Progress (scope):** These are documentation and navigation changes only; they do not indicate provider selection, routing approval, or completion of the broader logistics project.
  - **Next step / blocker:** Keep links current and continue to use the owning tracker or platform for live operational status.
  - **Evidence:** [Repository README](../README.md) · [R6 project brief](../projects/R6-logistics-optimization/R6-logistics-optimization.md) · [CRAI report folder](../issues/customer-insights-report/README.md).
- **DW-2026-11-26-008 — Daily operations audit added**
  - **Completed:** Added [Grok's Nov 26 operations audit](../todo/2026-11-26-grok-audit.md) to the audit workspace.
  - **Progress (open):** The audit flags the Suaid count discrepancy, quote-validity risk, and TikTok support response; it is observational and did not change canonical 3PL status or management priorities.
  - **Next step / blocker:** Reconcile the rate-card tracker against the canonical 5/3 record and continue the open provider/TikTok follow-ups. No confirmed hard blocker to 3PL pricing was identified.
- **DW-2026-11-26-007 — Compact MYE title-test task closure**
  - **Completed:** The Asana task was marked complete on Nov 26 after the Amazon cancellation status had been recorded.
  - **Progress (open):** The experiment itself was canceled by Amazon, with no results or sample size. The replacement flow was last documented as Ineligible on Oct 30; the task closure is not evidence that a replacement experiment launched or that the test succeeded.
  - **Next step / blocker:** Recheck eligibility and obtain direction before attempting any replacement; no replacement launch is recorded.
  - **Evidence:** [Compact MYE Asana task](https://app.asana.com/1/1211857003594679/project/1212049190356078/task/1220036209856668).
- **DW-2026-11-26-006 — Suaid Global quote clarification follow-up**
  - **Progress (reported):** The [rate-card folder README](../projects/R6-logistics-optimization/3PL-Rate-Cards-FF-Quote/README.md) records Suaid's Nov 25 freight estimate and warehouse rate card. Grok's [Nov 26 audit](../todo/2026-11-26-grok-audit.md) reports five clarification questions sent Nov 26: validity beyond Nov 30, re-quote at about 968 cartons / 40 pallets, palletized-arrival pricing, warehouse operator, and mixed-SKU charges.
  - **Progress (open):** The audit lists the provider response as pending and the estimate as expiring Nov 30. The folder README shows 6 RC received / 2 followed up, while canonical [to-do status](../todo/to-do.md#sole-active-priority-standard-3pl-pricing) remains 5 received / 3 awaiting and still includes Suaid as awaiting. The direct Suaid email thread was not surfaced in accessible Gmail search, so the outgoing message and reply were not independently verified in this run.
  - **Next step / blocker:** Reconcile the tracker and canonical counts before changing status; confirm the outstanding answers and quote validity before relying on the estimate. This is a quote-validity risk, not a confirmed hard blocker.
- **DW-2026-11-26-005 — CRAI report archived and task closed**
  - **Completed:** The CRAI Asana task was marked complete on Nov 26; the report HTML and action-plan files were added under [issues/customer-insights-report](../issues/customer-insights-report/README.md).
  - **Progress (context):** The prior case record already documented the action plan submitted Nov 10, follow-up Nov 17, and zero matching cases under the Needs Attention filter on Nov 19. This is a task/documentation closeout, not a new Amazon case resolution on Nov 26.
  - **Next step / blocker:** No further action is recorded unless Amazon follows up.
  - **Evidence:** [CRAI Asana task](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220332382075500) · [CRAI report folder](../issues/customer-insights-report/README.md).
- **DW-2026-11-26-004 — TikTok pricing correction and regional-access update**
  - **Completed:** Created a new variation-level promotional discount set to correct the Seller Center vs. product-detail-page price mismatch. Classic and Premium reflected the original prices and discounts; a calendar reminder was created for the promotion end date. Justin acknowledged the update.
  - **Progress (open):** TikTok Support replied Nov 26 that it could not override the regional-access failure. VPN remains the workaround for operational checks; Justin is aware. Normal “View on TikTok Shop” access remains unavailable and the root cause is not confirmed. Compact's PDP price update was still being monitored.
  - **Next step / blocker:** Confirm Compact's PDP reflects the promotion and continue VPN-based product-page checks. Regional product-page access remains a confirmed operational blocker; support provided no fix.
  - **Evidence:** [Slack pricing thread](https://hungryartisan-lmr7494.slack.com/archives/C0B1WSLSPK8/p1795626019088299?thread_ts=1795553000.468809&cid=C0B1WSLSPK8) · [TikTok Asana access task](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155).
- **DW-2026-11-26-003 — Compact Food Mill replenishment and channel allocation**
  - **Completed action:** Responded to Justin's request by creating an AWD → FBA replenishment for Compact Food Mill: **1,000 units / 125 cases**, split by Amazon into **10 shipments**. The reported Seller Central status was **Executing/Processing**; delivery and FC receipt were not yet confirmed.
  - **Inventory review / next trigger:** Stock Health review showed Classic Walmart at **87 days of cover** and Compact Walmart at **81 days**. Premium Food Mill Walmart US was at **0 available**. Wesley advised holding the Walmart shipment while Premium inventory is awaited in AWD, allocating **132 available units** to Amazon auto-replenishment in the meantime, and creating the Walmart shipment once an AWD buffer is available. This is a sequencing decision, not a completed Walmart replenishment.
  - **Evidence:** [Justin's Slack request and thread](https://hungryartisan-lmr7494.slack.com/archives/C0BAH90KADV/p1795696957185179) · [Stock Health dashboard](https://docs.google.com/spreadsheets/d/e/2PACX-1vSeif4Hvw4KpPOgNarDj6d6r1QGzm9jKUf4rLkJiCxF-yGULqRp-Zc2TRsoI_Tv5qEziq4OZQnSpz0R/pubhtml?gid=700450581&single=true).
- **DW-2026-11-25-001 — Nox R6 working summary (rate cards, tracker, drafts)**
  - **Source:** Nox email “R6 working summary: rate cards, tracker status, action items” (Nov 25, 2026) prepared for Wesley (also CCed Justin — boundary logged under DW-2026-11-26-002).
  - **What was done (Nox):** Filed rate cards/quotes from Flexport, 3PL Guys, Tactical, California FBA Prep Center, PCLA and Suaid into the 3PL Rate Cards / FF Quote folder; followed up with Suaid, Lansil, Matrix and PCLA; rebuilt draft 3PL/Forwarder Status Tracker (one row per document with next step, valid-until, document link); built draft rate comparisons and shipment cost scenarios (Estes/Flexport/Suaid/Tactical vs Amazon path) plus 3PL fee/service comparison in draft Shipment Logistics Comparison; drafted replies to PCLA, Matrix and Suaid and prepared (unposted) R6 Asana update; loaded A/B title-test initial results into draft Listing Change Calendar and set up main-image impact tracker.
  - **Nox-reported status:** 6 of 8 providers sent materials (10 documents); Lansil and Matrix still pending. This conflicts with the canonical count of **5 rate cards received / 3 awaiting** (Suaid still listed as awaiting formal card in `to-do.md`). Flagged for Wesley confirmation before any canonical change.
  - **Draft findings (for Justin review only):** Third-party paths roughly $5,600–$7,000 more than AGL for one 40' container of food mills to AWD (list rates + assumed last-mile/broker costs). Suggested shortlist: Suaid, Tactical, PCLA, California FBA Prep. Open gaps: nobody has quoted the 3PL-to-AWD last mile; container arrival (floor-loaded vs palletized) still unknown.
  - **Action split:** No-approval items (ingest any new cards from Lansil/Matrix/PCLA, verify 3PL Rates tab mappings against PDFs) vs Justin-approval items (Suaid extension/re-quote at 968 cartons + warehouse operator name + palletized-arrival rate by Nov 30; Flexport fresh quote with customs; Tactical ocean quote + validity; California FBA Prep rate confirmation; PCLA written rate per tier; post R6 Asana update; apply draft Scenario 2–4 inputs to live comparison). Decisions for the meeting: shortlist, 3PL scope (diverted volume only vs full containers), volume assumption (~5,000 units/month average in large-container months).
  - **Evidence:** Nox summary PDF; draft trackers/comparisons referenced in the email; canonical status remains the authority in `to-do.md` § Sole active priority.
- **DW-2026-11-25-002 — Daily operations audit**
  - **Completed:** Added [Grok's 2026-11-25 operations audit](../todo/audit-corrections.md#8-daily-audit--2026-11-25) to the repository.
  - **Progress (open):** The audit records no new formal rate cards or TikTok Support resolution; comparison normalization remains open, with Tactical missing from the repo table and the PCLA classification discrepancy unresolved.
  - **Next step / blocker:** Continue Tactical extraction, reconcile PCLA classification, and monitor provider replies and TikTok Support. No confirmed 3PL blocker.
- **DW-2026-11-25-003 — Reimbursement project pause documented**
  - **Completed:** Updated the reimbursement [README](../projects/auditing-reimbursements/README.md), [project plan](../projects/auditing-reimbursements/PROJECT_PLAN.md), and [benchmark](../projects/auditing-reimbursements/BENCHMARK.md) to record the 2026-11-24 management decision.
  - **Progress (open):** The in-house prototype and further provider benchmarking are paused; no provider change or in-house transition is planned, and no further action was requested. The project is paused, not completed.
  - **Next step / blocker:** Reopen only if Justin requests it or the provider arrangement materially changes; no current blocker.
- **DW-2026-11-25-004 — R6 provider follow-up and cost-analysis status**
  - **Progress (open):** Nox's Nov25 summary (received Nov26) reports Matrix's seven intake questions (received Nov24) were answered Nov25 and PCLA was asked for one written rate per tier; formal responses remain pending. A Nov25-labelled R6 Asana update (posted Nov26) records the cost-analysis draft complete but awaiting decisions; the live workbook is unchanged and the first-shipment milestone is not started.
  - **Next step / blocker:** Reconcile Nox's 6-of-8 materials count against the canonical 5 received / 3 awaiting, verify draft mappings, and obtain management decisions before live-workbook or shipment changes. The next planned US shipment leaves the factory Jan 6, 2027 and CNY begins Feb 6, creating schedule risk rather than a confirmed blocker.
- **DW-2026-11-25-005 — TikTok product-page workaround check**
  - **Progress (open):** An Asana follow-up labelled Nov25 (posted Nov26) reports no resolution and notes VPN use to access/check the product detail page. This is a reported workaround, not an official fix; root cause remains unconfirmed.
  - **Next step / blocker:** Validate workaround reliability and continue TikTok Support follow-up. Live product-page access remains an operational blocker for normal customer-facing checks.
- **DW-2026-11-26-002 — Nox communication boundary:** Nox's Nov 26 R6 working-summary email, prepared as a brief for Wesley, also copied Justin (CC). Recorded the operating boundary: internal summaries addressed to Wesley are private working documents by default; Nox must not CC, forward, or distribute them unless Wesley explicitly requests it. Any management-facing report should be prepared separately and reviewed/approved by Wesley before distribution. This records the observed email routing and the agreed workflow rule; it does not imply Justin objected or that the instruction has already been changed in Nox's configuration.
- **DW-2026-11-26-001 — Early shipment execution**
  - **Recorded milestone:** Joined Hungry Artisan on 2026-09-28; created the first listed Compact Food Mill FBA shipment on 2026-09-29 (384 units, 48 cartons, 2 pallets). A Premium Food Mill shipment followed on 2026-09-30 (72 units, 12 cartons, 1 pallet).
  - **Subsequent shipment records:** On 2026-10-15, an AWD → Walmart WFS shipment of 1,008 units is marked Closed; an AWD → TikTok FBT shipment of 144 units is marked Receiving in the supplied tracker snapshot.
  - **Snapshot totals:** 4 shipments, 1,608 units, 156 cartons, 10 pallets; 3 marked Closed and 1 marked Receiving. These totals describe the four supplied rows, not all shipments handled during the role.
  - **Evidence:** Wesley-provided shipment tracker rows; shipment IDs FBA19RK114D3, FBA19RK2QKFW, 3258240WFB, and IBR5769150771324490246.
- **DW-2026-11-24-001 — Daily operations audit and team updates**
  - **Completed:** Added [Grok's 2026-11-24 operations audit](../todo/audit-corrections.md#7-daily-audit--2026-11-24) to the repository.
  - **Progress (open):** The audit records Suaid's 2026-11-23 promise of a February 40' HQ estimate and Southern California warehouse rate card, plus PCLA preliminary starting rates and questions (not a new formal rate card); canonical totals remain 5 received and 3 awaiting. Asana team notes reviewed on 2026-11-24 report Pizza Steel passed all CM stages; initial Canning Kit strategy was presented with lower-cost sourcing / 3PL still open; TrekTek product opportunities were identified; and Amazon US sales +69.56% WoW, Classic CTR improving for 4 consecutive weeks, and 69 Full Funnel orders at 18.66% ACOS. These are team-reported updates, not independently validated in Seller Central.
  - **Next step / blocker:** Normalize Tactical, incorporate PCLA preliminary rates with assumptions labeled, clarify PCLA classification, and monitor Suaid/Lansil/Matrix. Check TikTok Support; live product-page access remains unresolved and its root cause unconfirmed. No confirmed 3PL blocker.
- **DW-2026-11-23-002 — TikTok access follow-up**
  - **Completed:** Followed up with TikTok Shop Support on 2026-11-23 requesting a workaround for the US product-page access failure; documented the open issue and next checks.
  - **Progress (open):** Seller Center listing management remains available, but live product-page access is still failing. Support response is pending; root cause and workaround are unconfirmed.
  - **Next step / blocker:** Check the TikTok Support case for a response and validate any workaround before closing. Confirmed blocker: live product-page review remains unavailable; the root cause is unconfirmed.
- **DW-2026-11-23-001 — Daily operations audit**
  - **Completed:** Added Grok's 2026-11-23 audit to the repository.
  - **Progress (open):** The audit reported no new 3PL provider replies or material status change; rate-card normalization and comparison remain open.
  - **Next step / blocker:** Continue Tactical extraction, correct Matrix's comparison status, and clarify the PCLA classification discrepancy. No confirmed 3PL blocker was identified.
- **DW-2026-11-22-001 — Daily audit**
  - **Completed:** Corrected the prior progress snapshot/audit wording and added [Grok's 2026-11-22 operations audit](../todo/audit-corrections.md#4-daily-audit--2026-11-22).
  - **Progress (open):** The audit found no material operational status change; standard 3PL normalization remains in progress.
  - **Next step / blocker:** Extract Tactical and correct Matrix's stale comparison-table status; confirm PCLA classification against Justin's DRAFT tracker. No confirmed blocker was identified; the DRAFT tracker was not directly accessible in this run.
- **DW-2026-11-21-003 — Audit validation:** Grok's audit undercounted received rate cards by **1 (4 reported vs. 5 canonical)**. The comparison table still omits Tactical and lists Matrix as `To Follow`, while the canonical tracker records Tactical as received and Matrix as followed up / awaiting. PCLA's classification conflict with Justin's DRAFT tracker remains unresolved; no canonical status change made.
- **DW-2026-11-21-001 — R6 logistics:** Updated the canonical tracker and supporting records; **5 rate cards received**, **3 providers followed up / awaiting response**. Collection closed; comparison remains open. See the [canonical 3PL status record](../todo/to-do.md#sole-active-priority-standard-3pl-pricing).
- **DW-2026-11-21-002 — Documentation:** Added the 3PL comparison records and maintenance standard; supporting R6 records and audit discrepancies were documented.
- **DW-2026-11-20-001 — R6 logistics:** Mapped received provider rates into the comparison records, retaining original pricing units and conditions; remaining rate-card extraction and comparison still require completion.
- **DW-2026-11-06-001 — Amazon listings:** Published updated main-image creative live on **4 Amazon listings** at Justin's request: Classic, Premium, and Compact with the American tag + FDA badge; Canning Kit with the American tag. [Classic](https://www.amazon.com/dp/B08BKKQ2NL) · [Premium](https://www.amazon.com/dp/B0DVGW1DPG) · [Compact](https://www.amazon.com/dp/B0DZ74BS2D) · [Canning Kit V2](https://www.amazon.com/dp/B0CCSMDSY9).
- **DW-2026-11-04-001 — Amazon UK:** Submitted the required billing document for identity verification; UK approval/access remained pending. Canada access had been restored by Justin.

</details>

---

## Maintenance Instructions

- Treat this file as the **primary daily update surface**. Update it whenever meaningful work happens; do not wait until a whole initiative or task is finished.
- Log small but useful activity too: follow-ups sent, status checks with a result, stakeholder requests handled, decisions clarified, blockers found, and work completed. A short bullet is enough.
- Put each update in the relevant **To-do**, **In Progress**, or **Completed** section when it changes current status. Add a dated bullet to **Progress History** so the activity remains visible in the audit trail.
- Include a direct link to the supporting tracker, project file, Asana task, email/thread, or other evidence whenever one exists. Keep the detailed explanation and working data in that source; do not duplicate it here.
- Keep `to-do.md` as the detailed direction-setting record for larger outcomes, priorities, and initiatives. Do not copy every daily action into it; update it when an initiative's scope, priority, or overall status changes.
- Add completed stakeholder-requested or assigned tasks to the **Completed** list in Current Status. Identify the requester when known, summarize what was requested, and record the verifiable result; do not invent a requester or missing details.
- Give each completed task a unique daily reference in the format `DW-YYYY-MM-DD-###` so it can be quickly retrieved and discussed. Reuse the same reference when the task appears in Progress History.
- Keep Progress History immediately after the **Completed** section, newest-first. Use one dated group per reporting date, with multiple concise bullets when several meaningful actions happened that day.
- Use history to preserve what actually changed and its verifiable result. Do not repeat lengthy explanations or next steps already clear in Current Status or the linked source.
- A current tracker snapshot is not proof that everything shown was completed that day. Keep ongoing responsibilities (such as daily access checks) in In Progress until the required outcome is verified.

### Quantitative Reporting Rule

Include relevant, verifiable numbers from the source tracker whenever available.

Examples:
- Providers tracked, contacted, followed up, or awaiting responses.
- Rate cards or quotes received.
- Listings updated, shipments coordinated, cases resolved, or records reviewed.
- Relevant volume, units, costs, or other operational metrics.

Use actual source figures and preserve their reporting date. Do not estimate, inflate, or present cumulative figures as work completed that day. Link the source tracker when available so reported figures can be verified.

If no meaningful number is available, a concise qualitative update is sufficient.
