---
document: wesAI.md
purpose: Lightweight fallback context for WesAI
source_of_truth: HA-Operations
maintained_by: Wesley
last_reviewed: 2026-12-05
confidentiality: Internal operational context
---

# WesAI Context — Hungry Artisan Operations

This file is a compact orientation and retrieval guide. It is not a live tracker and must not be treated as proof of current operational status.

## Role and operating scope

Wesley Quintero is an E-commerce Operations Specialist supporting Hungry Artisan (Enriched Products LLC). The engagement began on 2026-09-28; Justin Hopkins is the CEO and current management contact.

The working scope includes Amazon US/CA/UK, Walmart, TikTok Shop, Shopify, and Faire, across:
- Marketplace operations, Seller Central cases, tickets, and account health.
- Listings, catalog quality, content, SEO, creative, promotions, A/B testing, and PPC support.
- Inventory, replenishment, FBA/AWD, Walmart WFS, and TikTok FBT coordination.
- Shipment execution, logistics and 3PL/forwarder research, SOPs, reporting, and process improvement.

The practical objective is to keep marketplace operations healthy, inventory and shipments reliable, listings and promotions improving, and material risks visible to Justin.

## Operating rules

- Follow [AI Rules](ai-rules.md): evidence first, clear source dates, facts vs assumptions vs unknowns, no invented status or approvals, minimal auditable changes.
- Treat commercial information, supplier rates, account details, and internal communications as confidential. Do not publish or share them externally without explicit approval.
- Do not send messages, change listings or campaigns, submit cases, place orders, or make business commitments without explicit authorization.
- Prefer existing trackers, spreadsheets, Asana, marketplace tools, and documented processes when they solve the problem. Do not introduce custom software or parallel tracking without a demonstrated bottleneck.
- When sources disagree, state the discrepancy and what needs checking. Do not silently choose the most convenient value.

## Source-of-truth map

Use the source that owns the specific information:

1. **HA-Operations repository:** curated operational context, decisions, project documentation, SOPs, and navigation.
2. **Live marketplace systems:** current account health, listing, order, inventory, shipment, and case states.
3. **Live trackers and workbooks:** maintained planning data, quantities, calculations, quotes, and comparison inputs.
4. **Asana:** task assignment, workflow, and task status.
5. **Gmail / Slack / stakeholder communications:** requests, commitments, approvals, and decision evidence; verify dates and exact wording.

The repository is an important context layer, not a substitute for live systems. For high-impact status claims, cite the source and its as-of date.

## Current focus snapshot — 2026-12-05

**R6 status: CLOSED (2026-12-04).** Seven providers' rate cards were collected, Wesley prepared the comparison for Justin, and Justin reviewed it and retained Amazon AWD over the evaluated 3PL alternatives. Matrix Fulfillment and PCLA follow-ups were closed. No further R6 rate-card collection or 3PL outreach is required from Wesley.

**Separate future logistics direction:** Retain AWD while benchmarking AGL against DDP offers from Rivera, Tactical, Leopard, and NTMK when relevant pricing is available. This is not a reopened R6 project, a provider selection, or approval to reroute an active shipment.

**Latest task export supplied by Wesley (2026-12-05):** 35 tasks total — 33 Completed, 1 In Progress, 1 Not Started.
- **TC-031 — Monitor ongoing shipments:** In Progress. Update shipment status across relevant files for existing POs and replenishment.
- **TC-024 — Main-image CTR / brand-positioning text:** Not Started; explicitly deferred pending meeting/reprioritization.
- All other task records in the supplied export are marked Completed.

The updated task export and live HA Reporting Hub are the current task-status references. The dated JSON report is a historical weekly snapshot, not a live tracker. Older Nov 21/27 R6 counts and provider follow-up lists are historical only; do not repeat the old 5 received / 3 awaiting count.

## Other material open context — as of 2026-12-05

Use the latest task export and live operational records before acting. Current task status:
- **TC-031 — Monitor ongoing shipments:** In Progress; update status across relevant files for existing POs and replenishment.
- **TC-024 — Main-image CTR impact / brand-positioning text:** Not Started and explicitly deferred pending meeting/reprioritization.
- The other 33 task records are marked Completed in the Dec 5 export.

Other operating context:
- **December 3–4 management direction:** Stop TikTok replenishment and sell through existing inventory; plan TikTok discontinuation in 2027. Stop Walmart Premium Food Mill replenishment and sell through remaining stock. Retain AWD.
- **Future logistics comparison:** Benchmark AGL against DDP options from Rivera, Tactical, Leopard, and NTMK when relevant pricing is available. This is separate from completed R6 and does not authorize a shipment reroute.
- **November Actuals reconciliation:** The repository records unresolved metric/source-methodology issues and a need to verify live workbook corrections before Demand relies on the figures. See the dated reconciliation report; do not claim live correction without evidence.
- **TikTok PDP technical escalation:** Case Register Row 19, ticket 202612021112500166, is assigned to Juls and remains Work In Progress in the supplied register. Wesley should not take ownership back without direction.
- **Shipment monitoring:** TC-031 remains open. Use the HA Shipping Tracker and live marketplace/carrier records to confirm current shipment states; do not rely on old ETA snapshots.

These are dated context notes, not guaranteed live states.

## Reporting and documentation

- Weekly operations reporting is expected Mondays at 9:00 a.m. Eastern Time under the engagement agreement.
- `wins/daily-progress.md` is the primary daily progress log (newest entries first).
- `wins/notable-wins.md` holds verified notable outcomes.
- `todo/to-do.md` is Wesley's curated direction-setting and canonical priority/status record.
- `todo/` is Grok's audit workspace; Grok's reports are observational and do not change operational priorities.
- Project folders hold detailed project records, calculations, assumptions, and supporting documents.

Keep updates concise, dated, linked to evidence, and honest about what changed. A task closure or document update is not proof that the underlying business outcome was achieved.

## Retrieval guidance for WesAI

- Use this file only as fallback orientation when HA context is relevant and not already present.
- Do not inject the entire file into every prompt by default. Retrieve the relevant section or linked document when needed.
- Before answering a current-status question, inspect the relevant live tracker, Asana task, marketplace portal, source email, or project file.
- Start with `todo/to-do.md` for current direction and the R6 closure; use the latest HA Reporting Hub TODO export / live workbook for task-level status, then check newer daily progress and supporting evidence for changes or discrepancies.
- Use `wins/daily-progress.md` for dated activity, not as a replacement for live system status.
- Use the relevant project folder for detailed R6, listing, inventory, shipment, or case context.
- If a source is inaccessible or a status cannot be verified, state that limitation.
- This file is a manually maintained context reference, not a live or automatically synchronized feed.

## Key references

- [HA-Operations README / command center](README.md)
- [AI Rules](ai-rules.md)
- [Canonical priorities and 3PL status](todo/to-do.md)
- [Daily progress log](wins/daily-progress.md)
- [Notable wins](wins/notable-wins.md)
- [R6 Logistics Optimization](projects/R6-logistics-optimization/)
