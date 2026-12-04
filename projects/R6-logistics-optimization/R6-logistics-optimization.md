# Logistics Optimization: Multi-Forwarder Quoting System + First Cost Analysis

**Owner:** Wesley Quintero  
**Due:** December 31, 2026


## Final Outcome — R6 Closed (2026-12-04; reconciled 2026-12-05)

**Project status: COMPLETED / CLOSED.** Wesley collected seven providers' rate cards, prepared the comparison for Justin's review, and closed the pending Matrix Fulfillment and PCLA follow-ups. Justin reviewed the comparison and chose to retain **Amazon AWD** over the evaluated 3PL alternatives. No further 3PL rate-card outreach, quote collection, or R6 comparison work is currently required from Wesley.

- **Decision:** Retain AWD as the US fulfillment operating path.
- **Completed work:** Provider rate-card collection, comparison preparation/review, and closure of the pending R6 follow-ups.
- **Preserved asset:** The rate cards and comparison remain useful reference material for future logistics decisions.
- **Boundary:** This decision does not mean every AWD/AGL movement is always the lowest-cost option, and it does not authorize a shipment reroute.
- **Separate future direction:** Justin also directed a future like-for-like benchmark of AGL against DDP offers from Rivera, Tactical, Leopard, and NTMK while retaining AWD. That is a separate future comparison direction, not a reopening of R6 or a reason to resume 3PL outreach.

**Status evidence:** Updated HA Reporting Hub TODO export supplied by Wesley on December 5, 2026, and the December 4 management direction recorded in todo/to-do.md. Provider rate-card count is recorded as seven at provider level; individual PDFs/quotes in the historical tracker may represent multiple documents per provider.

## Historical Project Framing and Analysis (Preserved — Not Current Tasks)

The original problem statement, initial assumptions, Nov 27 review, price-mapping stages, unchecked action lists, milestones, and routing scenarios below preserve the project's development. They are not current instructions or evidence that those older deliverables remain open. The final R6 outcome is stated above; use the separate future DDP-vs-AGL direction only when management requests that comparison.

### Original Problem Statement (October 2026 — Historical)

**WHY THIS ROCK EXISTS**  
Hungry Artisan ships all inventory from China to the US, CA, and UK through a single freight forwarder — AGL (Amazon Global Logistics). No competitive quoting process exists. Every shipment is booked at AGL's rate with no market comparison, no visibility into alternatives, and no documented cost analysis.

The face-value savings from alternative forwarders may be partially offset by Amazon ecosystem benefits — inbound placement fee waivers, AGL's discounted rates vs. market, and AWD auto-replenishment. Those benefits are real and must be quantified before any routing decision is made. This rock is the infrastructure and research work that makes an informed 2027 logistics decision possible.

**Original Supporting Data at Project Start**
- Current inbound freight: all shipments booked through AGL — no alternative quotes obtained to date
- Markets: China > US (AWD), China > CA (Vancouver FBA), China > UK (SSD Logistix)
- Amazon ecosystem benefits at risk if routing changes: inbound placement fee waivers ($0.27-$1.58/unit), AGL discount vs market rate (estimated 10-20%), AWD auto-replenishment
- Full logistics strategy and Step 1 data requirements documented in the 2027 Logistics Strategy: *Hungry Artisan — 2027 Logistics Strategy*


## Management Conclusion — Operations Team Meeting (2026-12-04)

**Historical meeting note (2026-12-04):** The AWD operating decision and future DDP-vs-AGL comparison direction are recorded below. The final R6 closure is stated at the top of this document.

### AWD decision
- Retain AWD. Justin's current direction is that AWD auto-fulfills inventory into FBA, avoids the manual workflow associated with a 3PL / Flexport path, and is competitively priced enough that no wholesale AWD change is needed.
- Manual Amazon US shipments are not needed for the current operating plan. This supersedes the earlier scenario framing that treated AWD elimination or bypass as the primary decision to pursue.
- Keep the AWD workflow as the operating baseline. Do not interpret this as proof that every AWD/AGL shipment is always lowest-cost.

### Freight comparison focus
- Do not default blindly to AGL. Benchmark AGL against DDP offers from **Rivera, Tactical, Leopard, and NTMK** (provider names supplied from Maria's identification).
- Evaluate DDP on actual quoted scope, including whether duties/tariffs are paid directly, destination delivery, accessorials, exclusions, quote validity, and shipment assumptions.
- Maintain a reusable shortlist / comparison system for future logistics needs. The comparison is a reference capability, not approval to reroute an active shipment or select a provider.
- No provider selection, DDP booking, or change to AWD is recorded by this direction.

### Related operational scope changes
- Walmart Premium Food Mill replenishment is stopped; current stock is to sell through, after which the Walmart offer is to be discontinued. Wesley's Walmart scope is Canning Kit, Compact FM, and Classic FM.
- TikTok replenishment is stopped and the channel is planned for discontinuation in 2027. This is recorded in the [Dec 3–4 meeting and reconciliation record](../../reports/2026-12-03-operations-meeting-and-november-actuals-reconciliation.md); it is not a completed channel closure.

### Project status and source boundary
The R6 objective is now to preserve a practical, reusable freight comparison and benchmark DDP against AGL while retaining AWD. The older milestones and scenario analysis below are historical project framing and should not be read as current authorization to implement direct-to-FBA, 3PL distribution, or AWD elimination.

**Source:** December 4, 2026 management direction supplied by Wesley and the updated task export supplied December 5. The seven-provider rate-card collection and R6 closure are user-supplied operational status; this repository update does not independently re-audit every provider PDF or the live comparison workbook.

---

## Management Review — Operations Team Meeting (2026-11-27)

**Direction from Justin**
- Pause outreach to additional logistics service providers. Justin stated that the current provider set is sufficient for the present review and that he wants to inspect the existing work before expanding the search.
- Justin will review the received rate cards, freight comparisons, formulas, and underlying data. Wesley is to focus on the immediate TikTok and Walmart shipment tasks rather than continuing provider discovery.
- Do not interpret this pause as approval of a provider, validation of the comparison, or closure of missing-data issues.

**Comparison-model feedback and validation requirements**
- The current comparison showed Amazon as the lowest-cost option, but Justin identified missing delivery-cost data to Amazon distribution destinations as a reason that result may be misleading.
- The comparison therefore remains a working analysis, not a final recommendation. Recheck formulas and ensure the route comparison includes equivalent service scope and destination delivery costs before ranking options.
- Keep confirmed rate-card values, modeled values, estimates, assumptions, exclusions, and unknown charges distinguishable. A missing charge must not be treated as zero.
- Nox assisted with data normalization and spreadsheet work. Justin acknowledged that this can be useful when Nox is given specific internal datasets and clear sourcing instructions, but cautioned against relying on unsourced independent lookups or unsupported assumptions. Validate outputs against source rate cards and internal records.

**Provider names and count — repository cross-check**
The current canonical 3PL status in `todo/to-do.md` records **5 rate cards received**:
- Flexport
- 3PL Guys
- Tactical Logistic Solutions
- California FBA Prep Center
- Prep Center LA (PCLA)

It separately records **3 follow-ups awaiting response**:
- Suaid Global
- Lansil Global
- Matrix Fulfillment

Gemini's meeting notes say six rate cards had been collected and contain transcript spellings such as "So Global," "Lancel," and "PCL." Those statements conflict with the current canonical tracker. This meeting record preserves the verified repository spellings and counts; it does not silently promote the meeting's six-card figure or treat pending follow-ups as received rate cards. Reconcile against the live tracker and source files before changing the count.

**Terminology normalization**
- Use **Nox**, not "Nooks."
- Refer to the workbook as the **3PL Rate Comparison** / **DRAFT - 3PL Rate Comparison**, rather than repeating the unclear "PPL tracker" transcription.
- Use **Suaid Global**, **Lansil Global**, **Tactical Logistic Solutions**, and **Prep Center LA (PCLA)** as recorded in the repository.
- The "PPL" wording in Gemini's transcript is treated as a transcription ambiguity, not a confirmed project or provider name.

**Other meeting decisions and operational actions**
- Food-mill pallet configuration: **96 units per pallet** — Compact: 12 cases × 8 units; Classic and Premium: 16 cases × 6 units.
- Create TikTok shipments for Compact and Premium; create a sample Walmart shipment for Premium. Shipment creation/completion remains unverified until checked in the relevant marketplace systems.
- Justin is reviewing the logistics analysis; no additional provider outreach pending further direction.
- Other follow-ups noted in the meeting: request/resolve UK marketplace access, investigate the TikTok Compact pricing discrepancy, communicate A/B testing results and tracking progress to Nox, and review incoming Premium shipments on Nov 29.

**Interpretation boundary:** Wesley's questions about outreach and next steps were requests to align on scope and obtain management direction, not evidence that he lacked awareness of known comparison gaps. The model's known limitations should remain explicit for Justin's review. This record does not claim that every gap was resolved or that Justin had already reviewed all supporting data.

**Source and confidence:** Based on the Nov 27 meeting summary/transcript supplied by Wesley, cross-checked against the current repository's provider-status record. Exact provider count remains subject to live-tracker reconciliation if the tracker has since changed.

## 3PL Rate Comparison — Price Mapping vs. Gap Closure (2026-11-28)

The 3PL Rate Comparison work has two distinct stages. Keep them separate in status updates and review discussions:

### Stage 1 — Price mapping (diagnostic work)

Map each provider's available rate-card information to the comparison model so the team can see:
- Which cost components are explicitly quoted, including the provider's billing unit and conditions.
- Which charges are partial, bundled with other services, excluded, not offered, or not stated.
- Which spreadsheet values come from scenario inputs or sheet defaults rather than a provider quote.
- Which service-scope and billing-period differences prevent a like-for-like comparison.

The purpose of this stage is to expose gaps and prepare precise clarification questions. A mapped price is not automatically a validated, comparable, or complete cost.

### Stage 2 — Provider follow-up (gap closure)

After the gaps are identified, request missing or ambiguous information from providers to validate the model and improve comparability. This is a separate activity from building the price map.

**Current management direction:** At the Nov 27, 2026 Operations Team Meeting, Justin asked Wesley to pause additional provider outreach while he reviews the existing work. Do not resume gap-closure outreach until Justin provides further direction. Preserve the identified gaps and prepared questions; do not fill missing values with zero or silently treat spreadsheet defaults as quoted charges.

### Interpretation and comparison controls

- Distinguish **quoted**, **partially quoted**, **not quoted**, **not applicable/not offered**, **assumed/defaulted**, and **needs confirmation**. Blank cells, zero-dollar charges, and services not offered are not interchangeable.
- Normalize billing periods and units before comparing rates (for example, daily versus monthly storage, per-carton versus per-pallet outbound, and container-specific receiving conditions).
- Identify bundled services so the same activity is not double-counted or omitted across providers.
- Keep forwarding, ocean freight, customs, drayage, final-mile delivery, warehouse handling, FBA/AWD prep, and destination delivery costs visible as separate scope components where applicable.
- The current price map is a diagnostic input to the comparison, not a final like-for-like TCO result or provider recommendation. In particular, the missing delivery costs to Amazon distribution destinations identified by Justin must be addressed before relying on the apparent Amazon cost advantage.

### Work sequencing

- **Nov 28, 2026:** Prioritize the immediate TikTok and Walmart shipment work directed by Justin. This does not mean the R6 price-mapping work is complete.
- **Next week:** Resume review of the existing 3PL price map and comparison inputs, reconcile assumptions and missing cost components, and prepare the analysis for Justin's review. Keep external provider follow-ups on hold unless Justin changes the instruction.

**Status:** Price mapping is an in-progress diagnostic deliverable. Provider gap closure is paused pending management direction. No final TCO ranking or provider selection is established by this work.

## Immediate Next Action

**Direction from Justin (Oct 28, 2026):** Use Amazon's published AWD/AGL fee information and available Seller Central shipping data as the starting sources. The PO-tab document requested for access is a supplier invoice, so it is not needed for this initial review.

- [ ] Review Amazon's official AWD and AGL fee schedules and record the source links and date checked.
- [ ] Review available Seller Central shipping records to establish a historical shipment cost baseline.
- [ ] Identify freight cost components that are missing, unclear, or not directly comparable; record assumptions separately from verified figures.
- [ ] Use the verified data to test the multi-forwarder comparison sheet and check that its inputs and calculations behave as expected.
- [ ] Continue gathering comparable quotes from AGL and alternative forwarders; do not treat published Amazon fees as a substitute for forwarder-specific quotes.

## Milestones

- **October:** Contact AGL and a minimum of 2 alternative forwarders, request rate cards, build quote comparison framework, obtain 3+ bids on every active shipment from day one.
- **November:** Complete total cost of ownership analysis — AGL vs alternatives, including full Amazon ecosystem discount quantification. Deliver written recommendation to Justin.
- **December:** Execute at least one shipment under the new framework. Document the cost comparison. Prove the process works end to end.

## What Done Looks Like

- Multi-forwarder quoting system live by October 31: minimum 3 forwarders (AGL + 2 alternatives) quoting on every China-US, China-CA, and China-UK shipment. Quote comparison framework documented and in use.
- Full logistics cost analysis delivered by November 30: total cost of ownership comparison — current AGL model vs multi-forwarder alternatives, including Amazon ecosystem discount impact. Written recommendation to Justin with supporting data.
- First shipment executed under new framework by December 31: at least one inbound shipment completed using the new quoting process, with documented cost comparison and final recommendation on file.

## Open Investigation — FBA Inbound Placement Cost Optimization (Canada & UK)

**Request from Justin (Oct 27, 2026):** Determine whether we can use the shipment-creation workflow to identify more cost-effective Amazon FBA inbound placement options in Canada and the UK. Justin noted that some teams create and cancel shipment plans to compare options and asked whether this is possible in these marketplaces.

**Context / current understanding**
- For inventory already stored in AWD and replenished manually to FBA, the seller controls the SKU and quantity, but Amazon assigns the receiving fulfillment center.
- For shipments created directly to FBA from a supplier or 3PL, Seller Central may present placement options and associated fees. These options need to be checked in each marketplace; availability and rules may differ between Canada and the UK.
- This is an investigation request only. No shipment should be repeatedly created/canceled, and no routing or booking process should change, until the available options, cancellation implications, and applicable Amazon rules are verified.

**Questions to answer**
1. In Canada and the UK, what inbound placement options and fee estimates are shown for direct-to-FBA shipments?
2. Do the available options or estimated fees change when a shipment plan is recreated for the same shipment details?
3. What are the consequences of canceling or deleting a shipment plan, including possible inbound defects, fees, or operational delays?
4. How do placement fees compare with the full logistics cost and any Amazon program benefits for the relevant route?
5. Is there a compliant, repeatable process to compare options without creating duplicate shipments or disrupting inventory plans?

**Next steps**
- [ ] Check current Seller Central placement options and fee estimates for Canada and the UK using representative shipment details.
- [ ] Confirm current Amazon guidance and any cancellation/defect implications before testing the create/cancel approach.
- [ ] Record screenshots or source evidence, shipment assumptions, fee estimates, and date checked.
- [ ] Compare the available options on a like-for-like basis and quantify potential savings, if any.
- [ ] Share findings with Justin and Victoria before recommending a process change.

**Status:** Open — research pending. No savings or marketplace capability has been confirmed yet.


## AWD Elimination Feasibility — Routing Scenarios

The three scenarios below frame the core US investigation. They are alternatives to evaluate, not approved routing changes. The central question is whether HA can bypass or eliminate AWD for some or all US inventory without increasing total cost, creating unacceptable inventory risk, or losing important replenishment and fulfillment benefits.

### Scenario A — Current workflow (baseline)

```mermaid
flowchart LR
    A[China Supplier] --> B[AGL]
    B --> C[AWD]
    C --> D[FBA]
```

Existing model and cost baseline. Document the actual freight, AWD, replenishment, placement, storage, and handling costs, along with the operational benefits currently provided.

### Scenario B — Direct-to-FBA (AWD bypass)

```mermaid
flowchart LR
    A[China Supplier] --> B[Freight Forwarder]
    B --> C[FBA]
```

Investigate whether inventory can move directly from China to eligible FBA destinations, bypassing AWD. Validate inbound eligibility, shipment splitting and destination assignments, placement fees, receiving requirements, replenishment frequency, and any benefits lost by not using AWD.

### Scenario C — Third-party logistics distribution

```mermaid
flowchart LR
    A[China Supplier] --> B[Freight Forwarder]
    B --> C[3PL]
    C --> D[FBA / WFS / FBT]
```

Investigate whether a 3PL can receive, store, sort, palletize, label, and distribute inventory to Amazon FBA, Walmart WFS, and TikTok FBT. Include 3PL receiving, storage, handling, outbound freight, and channel-specific compliance costs.

### Comparison principle

Compare total landed and fulfillment cost per unit for each viable route — not just ocean freight. Include origin charges, international freight, customs and duties, destination handling, final-mile delivery, platform inbound/placement fees, AWD or 3PL fees, storage, replenishment, and operational requirements. Confirm which facilities accept each inbound method before treating a route as feasible.

**Investigation priority:** First establish why HA currently uses AWD — including AGL's role, AWD auto-replenishment, placement benefits, and operational convenience. Then test direct-to-FBA and 3PL alternatives against the current-state cost baseline. The goal is an evidence-based decision to retain AWD, bypass it selectively, or eliminate it where feasible — not to eliminate AWD at any cost.
