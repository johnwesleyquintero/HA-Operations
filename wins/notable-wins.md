# HA-Operations — Wins

## Purpose

This file records meaningful, completed outcomes from Hungry Artisan operations: problems solved, improvements delivered, and results worth retaining.

A win should describe the problem, what changed, and the evidence or reported outcome. Keep routine activity and unverified claims out of this log.

## Wins

### Amazon US account health — CRAI flags resolved

**Date recorded:** 2026-11-19

**Problem:** CRAI-related flags were appearing under Amazon US **Needing Attention**.

**Action:** Submitted an action plan to address the CRAI-related flags.

**Outcome:** Wesley reports that the CRAI-related flags were resolved and Amazon US now shows **zero issues**.

**Evidence:** User-reported operational outcome; current Seller Central account-health state was not independently inspected in this update.

**Record type:** User-reported resolution.

---

### Compact listing creative — top version selected as the approved design

**Date recorded:** 2026-11-19

**Completed milestone:** Wesley confirmed to Justin that the top creative version would proceed as the approved design.

**Outcome:** The design direction was selected. This records the approval/selection milestone only; the supplied Slack update does not confirm publication, an A/B test launch, or any CTR/conversion impact.

**Evidence:** Wesley's November 12 update in the Hungry Artisan `a_b-testing` Slack channel, as provided in the November 19 context update.

**Record type:** User-provided Slack update; design-selection milestone. Implementation and performance remain unverified.

---

### TikTok FBT shipment-label workflow made repeatable

**Date recorded:** 2026-11-19

**Problem:** The shipment-label preparation process relied on manually adapting supplier or platform label files, creating avoidable friction and dependency on external tools.

**Improvement:** Built a lightweight label-normalization tool to convert the required label files into the TikTok FBT 4 × 6 format and remove duplicate labels.

**Outcome:** Wesley reported that the shipment was received on TikTok, confirming that the workflow worked for that shipment.

**Evidence / related resource:** [Amazon Label Resizer project](https://github.com/johnwesleyquintero/amazon-label-resizer)

**Record type:** User-reported operational outcome.

---

### Early shipment execution — first shipment created on Day 2

**Date recorded:** 2026-11-26

**Start:** Wesley joined Hungry Artisan on 2026-09-28 and created the first listed shipment the following day, 2026-09-29.

**Initial execution:**
- Compact Food Mill → FBA Canada: 384 units, 48 cartons, 2 pallets; shipment FBA19RK114D3 is marked Closed in the supplied tracker.
- Premium Food Mill → FBA Canada: 72 units, 12 cartons, 1 pallet; shipment FBA19RK2QKFW is marked Closed in the supplied tracker.

**Subsequent cross-channel shipment records (2026-10-15):**
- AWD → Walmart WFS: 1,008 units; shipment 3258240WFB is marked Closed.
- AWD → TikTok FBT: 144 units; shipment IBR5769150771324490246 is marked Receiving.

**Snapshot totals:** Four listed shipments totaling 1,608 units, 156 cartons, and 10 pallets. Three are marked Closed and one is marked Receiving. These figures cover only the four rows supplied for this milestone and should not be interpreted as total shipment volume across Wesley's tenure.

**Evidence:** Wesley-provided shipment tracker rows, including the four shipment IDs above. Statuses reflect the supplied tracker snapshot and were not independently checked in the platforms.

**Record type:** User-provided operational tracker evidence; retrospective milestone.

### R6 logistics comparison — seven providers reviewed; AWD retained

**Date recorded:** 2026-12-05  
**Decision date:** 2026-12-04

**Problem:** HA needed a documented comparison of the existing Amazon logistics path against independent 3PL alternatives, with provider pricing and service differences visible for management review.

**Work completed:** Wesley collected rate cards from seven providers and prepared the comparison for Justin's review. The work preserved the provider documents and comparison as reusable reference material rather than treating every rate card as a complete, like-for-like quote.

**Outcome:** Justin reviewed the comparison and chose to retain **Amazon AWD** over the evaluated 3PL alternatives. Pending Matrix Fulfillment and PCLA follow-ups were closed. No further R6 3PL quote collection or provider outreach is required from Wesley.

**Boundary:** This records the completed R6 research and management decision. It does not claim quantified savings, prove AWD is always the lowest-cost route, select a freight forwarder, or approve a shipment reroute. The separate future direction to benchmark AGL against DDP options while retaining AWD is not a reopening of R6.

**Evidence:** Updated HA Reporting Hub TODO export supplied by Wesley on December 5, 2026; related records: [R6 project close-out](../archive/2026-role-transition/R6-logistics-optimization/R6-logistics-optimization.md), [rate-card archive](../archive/2026-role-transition/R6-logistics-optimization/3PL-Rate-Cards-FF-Quote/README.md), and [current priorities](../todo/to-do.md).

**Record type:** User-reported completed project outcome and management decision; no independent audit of all provider source documents performed in this documentation update.

---

## How to Maintain This Log

- Record outcomes after they are completed, not when they are merely planned.
- State the original problem and what changed.
- Include measurable results when reliable data exists; never invent savings, time reductions, or performance improvements.
- Distinguish platform-confirmed evidence from user-reported outcomes.
- Link to the relevant project, tracker, case, or SOP.
- Keep detailed implementation notes in the project repository; this file is the concise operational record.

## Related Files

- [To Do](../todo/to-do.md) — higher-level objectives and open improvement work.
- [AI Rules](../ai-rules.md) — evidence and documentation standards.
- [Repository Command Center](../README.md) — navigation to live operational systems and references.
