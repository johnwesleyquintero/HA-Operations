# Operations Meeting & December 2026 Actuals Reconciliation

**Meeting date:** 2026-12-03  
**Follow-up / directive date:** 2026-12-04  
**Prepared from:** Gemini meeting notes and operational details supplied by Wesley / Meta AI  
**Record status:** Dated management and reconciliation record. Live tracker changes are not implied by this document.

## 1. December 3 Operations Team Meeting

**Invited:** Wesley Quintero, Justin Hopkins.

### TikTok Shop

Justin directed the team to pull back from TikTok Shop because of persistent pricing issues, lack of content conversion, and the time required from Juls relative to the channel's lack of profit. The meeting notes state an intention to sell through existing inventory, discontinue TikTok in 2027, and focus on Amazon.

This is a dated management direction and forward plan, not evidence that the shop has already been closed or that all remaining inventory has sold.

### Walmart assortment

- Stop sending the Premium Food Mill variant to Walmart.
- Wesley's Walmart scope is limited to Canning Kit, Compact Food Mill, and Classic Food Mill.
- Premium Food Mill is to be discontinued on Walmart after current inventory runs out, consistent with DIR-002 below.

### Amazon AWD and freight

- Retain Amazon Warehousing and Distribution (AWD). Based on Wesley's research, AWD auto-fulfills into FBA and avoids the manual workflow associated with a 3PL / Flexport route. The meeting notes state that current pricing is competitive enough and no wholesale AWD change is needed.
- Do not default blindly to AGL for freight. Compare AGL against DDP quotes from Rivera, Tactical, Leopard, and NTMK (providers identified by Maria).
- DDP is to be evaluated with duties/tariffs paid directly as part of the quoted service. Confirm each provider's actual inclusions, exclusions, destination, and quote validity before comparing.
- This changes the comparison focus; it does not record a selected forwarder or an approved shipment reroute.

### Account health

The meeting notes attribute an account-health improvement from **32 to 98**, alongside improvements in Buy Box, Canada, and UK, to Wesley's work. This is recorded as a meeting-reported outcome; the underlying dashboard snapshots and measurement dates should be retained with the reporting source if this figure is used in formal reporting.

### HA Inventory Plan — Actuals tab

Knox granted Wesley editing access to the Actuals tab and region filters. Monthly actuals are to be updated after month close using actual 30-day unit sales rather than order sales:

- Amazon: Seller Central Business Reports, including regular and B2B units.
- Walmart: Item Sales report, using units sold net of cancellations and refunds/deductions.
- Monthly update cadence: three days after the first of each month, across all marketplaces.

The detailed directive is DIR-004. The Actuals tab's input and demand-use rules are documented in Section 3.

## 2. Company Directives — supplied Case Tracker register

**Reported register state:** 4 total directives; 4 active; 3 marketplaces; 0 archived.

| ID | Marketplace / scope | Date | Directive | Status |
|---|---|---|---|---|
| DIR-001 | TikTok — Inventory | 2026-12-03 | Do not send additional inventory into TikTok. Allow existing inventory to sell through / run out of stock. | Active |
| DIR-002 | Walmart — Premium Food Mill | 2026-12-03 | Stop sending Premium Food Mill into Walmart. Discontinue the Walmart offer after current stock runs out. | Active |
| DIR-003 | All channels — R6 Logistics | 2026-12-04 | Retain AWD. Keep logistics simple; benchmark manual Amazon US shipment alternatives against DDP quotes and AGL, and maintain a reusable shortlisted forwarder system for future needs. | Active |
| DIR-004 | All channels — HA Inventory Plan Actuals | 2026-12-04 | Update the Actuals tab three days after the first of each month using actual 30-day unit sales net of deductions plus B2B sales, not order sales. | Active |

### Directive wording / evidence supplied

- **DIR-001 — Justin:** “@Wesley - please do not send anymore inventory into TikTok. Let the inventory run out of stock”. **Wesley:** “Okay @Justin will do.”
- **DIR-002 — Justin:** “@Wesley, we are going to stop sending the Premium Food Mill into Walmart. Once the premium inventory in stock runs out, we will no longer that product on Walmart. FYI @Mae.” **Wesley:** “Noted @Justin and @Mae. I will take this down for reference.”
- **DIR-003 — Justin, Dec 4 meeting:** R6 conclusion: AWD remains the preferred operating path, so manual Amazon US shipments are not needed for the current plan. Focus shifts to Walmart assortment controls and comparing DDP freight against AGL using a reusable provider shortlist. This does not mean a DDP provider has been selected.
- **DIR-004 — Justin, Dec 4 meeting:** Update the Actuals tab three days after the first of each month across all marketplaces, using actual 30-day unit sales net of deductions plus B2B sales rather than order sales.

These are recorded as supplied directive text. The Case Tracker remains the live directive register.

## 3. November 2026 Actuals — correction from order sales to net units

**Important:** The November staging sheet was prepared using order sales. DIR-004 requires net actual units. The figures below are the supplied reconciliation corrections to apply before the staged November data feeds Demand.

### Amazon US

| Product | Staged order-sales units | Net actual units | Reconciliation |
|---|---:|---:|---|
| Classic FM | 4,279 | **4,243** | 4,174 Total Order Items + 69 B2B |
| Premium FM | 1,240 | **1,231** | 1,214 Total Order Items + 17 B2B |
| Canning Kit | 601 | **601** | No adjustment supplied |
| Compact FM | 13 | **13** | No adjustment supplied |
| Milling Disc | 30 | **30** | No adjustment supplied |
| **Total** | **6,163** | **6,118** | Net units |

### Amazon Canada

| Product | Staged order-sales units | Net actual units | Reconciliation |
|---|---:|---:|---|
| Classic FM | 65 | **65** | No adjustment supplied |
| Premium FM | 98 | **97** | 97 + 0 B2B |
| Compact FM | 129 | **128** | 127 + 1 B2B |
| **Total** | **292** | **290** | Net units |

### Walmart US

| Product | Staged order-sales units | Net actual units | Reconciliation |
|---|---:|---:|---|
| Classic FM | 18 | **18** | 0 cancelled; $0 refunds |
| Canning Kit | 309 | **290** | 309 − 5 cancelled − approximately 14 refunded units (refunds $308.60 / AUR $22.19) |
| Compact FM | 43 | **42** | 43 − 1 cancelled |
| Premium FM | 35 | **31** | 35 − 1 cancelled − approximately 3 refunded units ($153.14 / $52.99) |
| **Total** | **405** | **381** | Net units |

Refund-unit deductions for Walmart Canning Kit and Premium FM are approximate, based on the supplied refund dollars divided by average unit retail. Preserve the source report values and calculation basis when updating the workbook.

### TikTok Shop US

| Product | November actual units | Validation |
|---|---:|---|
| Classic FM | **13** | Matches TikTok Items Sold |
| Compact FM | **49** | Matches TikTok Items Sold |
| Premium FM | **44** | Matches TikTok Items Sold |
| Canning Kit | **100** | Matches TikTok Items Sold |
| **Total** | **206** | Matches supplied source |

These are historical November units. DIR-001's December 3 inventory directive does not change November actuals.

### Amazon UK and Shopify

- **Amazon UK Classic FM:** Staged 122 is unverified. The source note says “No Access to UK business Report Yet” and the UK source table is blank. Remove / leave blank until the report is available; do not treat 122 as verified actuals.
- **Shopify:** Leave November blank. No source data has been pasted yet.

### Cross-marketplace staging totals — order-sales reference only

| Marketplace | Staging total | Treatment |
|---|---:|---|
| Amazon US | 6,163 | Order-sales staging; replace with 6,118 net |
| Walmart US | 405 | Order-sales staging; replace with 381 net |
| TikTok Shop US | 206 | Matches supplied Items Sold; retain |
| Amazon Canada | 292 | Order-sales staging; replace with 290 net |
| Shopify | 207 | Staging reference only; no source pasted, leave blank |
| Amazon UK | 122 | Unverified; leave blank |

**Reconciled net total for verified marketplaces:** 6,995 units (Amazon US 6,118 + Amazon CA 290 + Walmart 381 + TikTok 206). This excludes Shopify and Amazon UK because their November actuals are not verified.

### Actuals tab operating rules

- Paste closed-month actual units into the yellow input cells, one column per month.
- Demand uses the same month from the prior year: a 2027 month is built from the matching 2026 actual multiplied by the growth factor once the actual exists. Until then, the team forecast is used.
- Amazon US per-product actuals are populated from Titan; monthly units should equal Seller Central units.
- Other marketplaces remain blank until their source data is pasted and validated.
- The orange month flag is triggered by either:
  - more than 15% below the same month last year; or
  - more than 30% month-over-month decline when the same step last year did not decline.
- Investigate potential causes such as stock-outs, suspension, price changes, or promotion timing. Correct the actual in this tab or use an override in Demand where appropriate.

**Workbook action boundary:** This document records the corrections and rules supplied for November. It does not claim that the live Google Sheets Actuals tab has been edited. Apply and verify the corrections in the workbook before the values feed Demand.

## 4. Tracker style kit

The supplied update reports that the style kit has been applied across the tracker:

| Element | Style |
|---|---|
| Forest Green | `#495450` |
| Khaki Gray | `#D0CABC` |
| Ember Red | `#D15334` |
| Input cells | `#FFF2CC` |
| Calculated cells | `#F4F2ED` |
| Status colors | Green / Amber / Red |

This is recorded as a completed task per the supplied Operational Log; no separate visual audit of the live workbook is represented here.

## 5. Case Register — supplied status snapshot

**Reported snapshot:** 2 active/open; 2 high-priority; 0 stale; 9 closed; 82% resolution.

| Row | Issue | Owner | Ticket / reference | Status / next action |
|---|---|---|---|---|
| 19 | TikTok PDP technical issue | Juls | `202612021112500166` | Work In Progress; await TikTok Shop technical-team escalation |
| 18 | Earlier TikTok regional-access issue | Follow-up superseded by Row 19 | — | Historical row; follow-up is now in Row 19 |
| 15 | Asana TikTok regional-access issue | Wesley's investigation | Asana issue record | No resolution; no further action for Wesley |

**Ownership boundary:** Row 19 is Juls' case. Wesley should not take ownership back or duplicate the escalation. Row 15 records Wesley's completed investigation / no-resolution boundary; it is not a reason to reopen the same support path absent new evidence or a materially different route.

## 6. Operational Log — supplied completed tasks

**Reported register state:** 4 total tasks; all 4 recorded this month.

| ID | Task | Date | Status | Owner |
|---|---|---|---|---|
| TC-001 | Stage November 2026 Monthly Sales Report | 2026-12-03 | Verified | Wesley |
| TC-002 | Update HA Inventory Plan Actuals Tab | 2026-12-04 | Verified | Wesley |
| TC-003 | Apply House Style Kit Across Tracker | 2026-12-04 | Verified | Wesley |
| TC-004 | Clear & Analyze Walmart US Filter (AP-14) | 2026-12-04 | Verified | Wesley |

**Reconciliation caveat:** TC-002 is reported as verified in the supplied Operational Log, while the supplied Actuals detail says the November staging still contains order-sales figures and requires the net-unit corrections above before feeding Demand. Preserve both facts: the tab update task is marked verified in the source register, but the specific net-unit corrections must be confirmed in the live workbook. This record does not silently mark the correction as completed.

## 7. TikTok pricing playbook — archive status

The Retail + Promotion work is retained as historical evidence, not active channel guidance. Wesley changed Retail Price and Promotion Price at variation level and did not use List Price. The prior PDP examples and pricing history remain in the dedicated playbook.

The December 3 Retail + Promotion examples (Compact, 4-Disc, Canning Kit, and ErgoHandle) are historical. TikTok's stated 90-day reference/verification context and the reported strikethrough behavior are retained there as support-reported context, not generalized as a current active pricing strategy. TikTok's planned phase-out makes this a reference archive; do not create new TikTok pricing work from this historical playbook unless management changes direction.

See [TikTok Shop Retail Pricing & Promotion Playbook](../knowledge-based/reference/tiktok-shop-retail-pricing-promotion-playbook.md).

## 8. Source and recordkeeping boundaries

This record consolidates supplied Gemini meeting notes, directive excerpts, case-register values, task-register values, and November actuals reconciliation details. These source-provided values have not been independently re-read from the live Google Sheets or Asana systems in this repository update.

- Meeting decisions are dated December 3–4, 2026; do not present the 2027 TikTok discontinuation plan as already executed.
- Company directives are active as supplied, but the Case Tracker remains the live register.
- Case and task counts are supplied snapshots, not independently refreshed counts.
- November actuals are corrections to apply and verify in the workbook; no live sheet write is claimed here.
- Where a report is unavailable (Amazon UK) or not supplied (Shopify), leave the corresponding actual blank.
- Preserve prior records. Update this file with dated addenda rather than deleting the December 3–4 baseline.


## Addendum — November 2026 Actuals: Reporting Window, Source Reports, and Staging Summary (2026-12-04)

This addendum records the subsequently supplied marketplace methodology and staging summary. It does not erase the earlier product-level net-unit reconciliation in Section 3.

### Reporting window

**November 1–30, 2026**, the full closed calendar month, with the reports pulled three days after December 1 in accordance with DIR-004.

### Marketplace sources and reported metrics

| Marketplace | Source report / location | Metric specified | Reported November total |
|---|---|---|---:|
| Amazon US | Seller Central US → Business Reports → Detail Page Sales and Traffic by Parent ASIN | Units Ordered plus Units Ordered – B2B, mapped by Parent ASIN (metric wording as supplied; confirm exact field arithmetic in the source export) | 6,163 |
| Amazon CA | Seller Central CA → Business Reports → Detail Page Sales and Traffic by Parent ASIN | Units ordered plus Units ordered – B2B, mapped by Parent ASIN (metric wording as supplied; confirm exact field arithmetic in the source export) | 292 |
| Walmart US | Walmart Seller Center → Item Performance / Sales Report | Units Sold, mapped by Item ID; not Orders. Described in the supplied methodology as net of cancellations and refunds. | 405 |
| TikTok Shop | Seller Center → Data Compass / Product & SKU Sales Export | Items sold, mapped by SKU ID; not SKU orders. | 206 |
| Shopify | Shopify Admin → Analytics / Sales by Product Report | Net items sold, net of discounts and returns/reversals; excludes $0 Gross sales items such as free recipe books. | 207 |
| Amazon UK | Amazon UK Business Reports | Not available to the report owner at the time of staging; skipped pending access. | — |

**Reported staged total:** 7,273 units across Amazon US, Amazon CA, Walmart US, TikTok Shop, and Shopify (6,163 + 292 + 405 + 206 + 207). Amazon UK is excluded.

### Staging and mapping location

The supplied workflow states that raw marketplace reports are pasted into the **Data Sources** section of **Monthly Sales Report Staging** in the HA Case Tracker. `Product_Master_Key` maps source SKUs / ASINs to the product master. The Marketplace Reconciliation Summary is reported to show **0 variance**, and the staging output is reported as **7,273 units** for the **HA Inventory Plan → Actuals** tab.

This describes the supplied workbook workflow and reported result. It is not an independent inspection of the live workbook in this repository update.

### Reconciliation conflict — retain both records pending source-level validation

The 7,273-unit staging summary above conflicts with the earlier product-level net-unit corrections recorded in Section 3:

- The earlier correction calculated Amazon US at 6,118 net units (rather than the 6,163 order-sales staging total).
- The earlier correction calculated Amazon CA at 290 net units (rather than 292 staged).
- The earlier correction calculated Walmart US at 381 net units (rather than 405 staged).
- The earlier record left Shopify blank because no source data had been pasted at that time; this addendum now records a supplied Shopify report total of 207 net items.
- TikTok remains 206 in both records.
- Amazon UK remains excluded pending access.

The earlier product-level correction set totals **6,995** across the four then-verified marketplaces. The newly supplied aggregate staging total is **7,273**, a difference of **278 units**. Do not treat the zero-variance mapping check as proof that the metric definitions reconcile: a mapping check can validate product allocation while still using a different sales measure.

**Resolution required before declaring November Actuals final:** inspect the underlying exports and workbook formulas for each marketplace, confirm the precise Amazon B2B arithmetic and Walmart Units Sold definition, reconcile product-level rows to the marketplace totals, and establish whether the 7,273 staging output is already net actuals under the defined source metrics or still contains order-sales figures. Keep the source report exports and reconciliation evidence. Do not overwrite the earlier calculations or feed a conflicting total into Demand until this check is complete.

**Current documentation status:** Methodology and reported staging summary recorded on 2026-12-04; source-level reconciliation remains open. The live workbook has not been edited or independently verified by this repository update.



## Addendum — Gemini Workbook Formula and November Actuals Audit (2026-12-04)

**Source:** Detailed workbook audit findings supplied by Wesley from Gemini. These are recorded as audit findings, not independently re-performed in this repository session. The underlying Google Sheets workbook and formulas were not directly inspected here.

### 1. Forecast-versus-Actual comparison is circular after month close

The audit reports:
- `Actuals` rows 33–48 pull Forecast values from the Demand tab using `SUMIFS`.
- Per the Demand tab Change Log dated November 24, 2026, Demand overwrites Forecast with Actuals after month close using `ROUND(Actuals / Days_in_Month, 0)`.
- Advancing `Actuals!B3` to `2026-11-01` therefore causes the original forecast to be replaced by a rounded daily-rate echo of actuals. The resulting Forecast-versus-Actual variance is not an independent forecast-accuracy measure.

Reported November examples:
| Product | Actual units | Rounded daily rate | Reconstructed monthly units | Displayed variance |
|---|---:|---:|---:|---:|
| Classic FM | 4,279 | 143 | 4,290 | -11 |
| Premium FM | 1,240 | 41 | 1,230 | +10 |
| Canning Kit | 601 | 20 | 600 | +1 |
| Compact FM | 13 | 0 | 0 | +13 |

The small variances are consistent with daily-rate rounding; they do not demonstrate forecast accuracy. The Compact example is especially clear: 13 actual units round to a daily rate of zero.

**Recommended control for future periods:** Freeze or snapshot the original Demand forecast before advancing `Actuals!B3` / closing the month, or point the comparison rows to a locked pre-close forecast snapshot. Preserve the original forecast as the independent comparison baseline. This is a recommendation, not a change made to the workbook.

### 2. November 2026 source ownership and stale metadata

The audit reports:
- `Actuals!D3` still reads: “Titan Tools monthly pull, Oct 17 2026 · Nox”.
- That label refers to the earlier Titan/Nox population of January 2024 through September 2026; it does not identify the November 2026 update.
- Wesley staged November 1–30 marketplace exports on December 3 in Monthly Sales Report Staging, rows 44–104 (TC-001).
- Wesley copied staged range `AL5:AL28` into the Actuals tab on December 4 (TC-002), following DIR-004.
- The Titan JSON file is not present in the Sheets workbook, so its schema could not be verified in the audit.

**Finding:** The D3 metadata is stale for November 2026. Do not attribute the November pull to Nox or Titan. Suggested future metadata format: “Monthly Sales Report Staging · Dec 4 2026 · Wesley”. Update the live metadata only after confirming the live sheet and intended wording.

### 3. Correct distinction between inventory Paste tabs and monthly Actuals sources

The audit corrects the earlier source description. The HA Inventory Plan Paste tabs are weekly Monday inventory snapshots used for Stock Health; they are not the November monthly sales source feeding Actuals.

| Paste tab | Report / purpose |
|---|---|
| Paste Amazon | Restock Inventory Report; inventory and rolling Units Sold Last 30 Days |
| Paste Walmart | WFS Inventory Report; inventory and daily units sold |
| Paste TikTok | Sales by SKU Last 30 Days; rolling data |

Reported sources that actually fed November 2026 staging (rows 44–104):
| Marketplace | November source |
|---|---|
| Amazon US and CA | Business Reports → Detail Page Sales & Traffic by Parent ASIN, scoped Nov 1–30, 2026 |
| Amazon UK | Blank; “No Access to UK business Report Yet” |
| Walmart US | Item / Sales Performance Report, Nov 1–30, including GMV, Units Sold, Orders, Cancelled Units, and Refund sales |
| TikTok Shop | SKU Sales Export filtered Nov 1–30, not rolling |
| Shopify | Sales by Product Report, Nov 1–30 |

The earlier statement that the inventory Paste tabs supplied monthly Actuals was incorrect and is superseded by this audit finding. Keep inventory snapshots and closed-month sales actuals as separate data workflows.

### 4. DIR-004 compliance assessment — marketplace metric limitations

DIR-004 requires actual 30-day unit sales net of deductions plus B2B sales, rather than order sales. The audit's assessment of the November metrics is:

| Marketplace | November metric used | Audit assessment | Reason |
|---|---|---|---|
| Amazon US | Units Ordered + Units Ordered – B2B (as described in supplied audit) | **Does not meet DIR-004** | Business Report ordered units include orders that may later cancel or refund; not settlement-net shipped units |
| Amazon CA | Same Business Report approach | **Does not meet DIR-004** | Same cancellation/refund exposure |
| TikTok Shop | Items sold | **Unverified / does not establish net units** | Audit found Items Sold equalled SKU orders on every checked row (44/44, 100/100, 49/49, 13/13); export has no refund/cancel deduction column |
| Walmart US | Units Sold | **Partial** | Excludes cancelled units, but the audit found refund sales are not deducted from the unit count |
| Shopify | Net items sold, filtered to Gross sales > 0 | **Passes per audit** | Net items sold accounts for reversals; excludes $0 gross-sales items such as free recipe books |

This assessment supersedes the earlier assumption that Amazon Business Report units or Walmart Units Sold necessarily satisfy the net-of-deductions requirement. Marketplace metric labels alone are not proof of settlement-net units.

**Reported November marketplace totals remain historical staging figures, not DIR-004-compliant net actuals:** Amazon US 6,163; Amazon CA 292; Walmart US 405; TikTok 206; Shopify 207; Amazon UK skipped. Reported staging total: 7,273. The earlier product-level correction figures (6,995 across the then-verified marketplaces) remain preserved as historical calculations; neither total is silently reclassified as the final compliant result by this addendum.

### 5. Recommendations — future-month controls; no retroactive changes

The audit recommends the following prospective controls:

1. **Payout / settlement tie-out:** For future months, add a reconciliation row comparing Business Report Units Ordered + B2B with settlement/payout net units (shipped less refunded) before finalizing Actuals. Define and retain the exact source fields and treatment of cancellations, refunds, reversals, and B2B.
2. **Independent forecast baseline:** Freeze or snapshot the original Demand forecast before updating Actuals / closing a month. Compare actuals against that locked forecast rather than the post-close rounded backfill.
3. **Monthly source metadata:** Update `Actuals!D3` each month to identify the actual staging source, pull date, and responsible owner. Example: “Monthly Sales Report Staging · Dec 4 2026 · Wesley”.

These are future-process recommendations. The audit explicitly does not call for changing historical November values now. Preserve November as staged, label its metric limitations accurately, and apply stronger controls prospectively unless management directs a formal restatement.

### 6. Provenance and verification boundary

The findings above are attributed to Gemini's workbook audit as relayed by Wesley on December 4, 2026. This repository update records the findings and corrects earlier documentation; it does not independently execute the formula audit, inspect the live sheet, change `Actuals!D3`, snapshot Demand, or alter historical Actuals.


## Addendum — Lessons Learned: AI Collaboration and November Actuals Audit (2026-12-04)

**Purpose:** Preserve operational lessons from the November Actuals review and the multi-model audit process. This is a dated record of findings, working practices, and proposed controls—not a performance assessment, management approval, or claim that the live workbook has been corrected.

### 1. Independent verification is more useful than model agreement

The review used different tools for different parts of the work. The roles below describe the process as reported by Wesley; they are not independent evaluations of each system:

- **Gemini:** Inspected the Google Sheets workbook and reportedly identified the post-close forecast backfill behavior, stale Actuals!D3 metadata, and differences between the source reports and the stated Actuals requirement.
- **Meta AI:** Challenged the interpretation of source metrics, particularly the distinction between orders and net units, and highlighted the need to compare the stated management requirement with the fields actually used.
- **ChatGPT:** Helped connect the findings, separate reported evidence from assumptions and unresolved items, and maintain the dated operational record in HA-Operations.
- **Wesley:** Supplied business context, staged the November 1–30 reports, and reported copying AL5:AL28 into the Actuals tab on December 4 under the then-understood DIR-004 workflow.

The reusable lesson is procedural: have independent reviewers test the same underlying evidence, ask what would disprove the current interpretation, and preserve disagreements until the source data resolves them. Multiple systems reaching the same conclusion is not a substitute for checking the workbook, source exports, and field definitions.

### 2. Orders, shipped units, and net units are different measures

DIR-004 specifies actual unit sales net of deductions, plus B2B sales—not order counts. For operational reconciliation, the intended concept is shipped units less cancellations and refunded units, with B2B shipped units included where they are not already included in the base shipped-unit field.

Do not apply that expression blindly across marketplaces. Confirm each report's field definitions, whether B2B is already included, and how cancellations, refunds, returns, and reversals are represented before calculating a comparable net-unit figure.

The Gemini audit findings relayed by Wesley classify the November 2026 source metrics as follows:

| Marketplace | Metric used / observed in the audit | DIR-004 assessment |
|---|---|---|
| Amazon US | Units Ordered plus Units Ordered - B2B; order-based fields do not establish shipped units net of later cancellations/refunds. | Does not meet the net-unit requirement as evidenced |
| Amazon CA | Same order-based field approach as Amazon US. | Does not meet the net-unit requirement as evidenced |
| TikTok Shop | Items Sold matched SKU order counts in all rows checked; the export did not provide a demonstrated cancellation/refund deduction. | Net treatment not established |
| Walmart US | Units Sold reportedly excludes cancellations, but refund units are not deducted in the reviewed measure. | Partial; refund treatment remains unresolved |
| Shopify | Net items sold reflects reversals/returns in the reviewed report; free items with $0 gross were excluded. | Passes the reviewed net-item test, subject to the report's stated scope |

**Control:** For future months, add a payout/settlement tie-out before finalizing Actuals. Retain the exact report fields and calculations, and reconcile shipped, cancelled, refunded/returned, reversed, and B2B units without double counting. Settlement data should be used as a cross-check with documented definitions; do not assume a payout quantity is automatically equivalent to marketplace unit sales.

**Historical treatment:** Do not silently rewrite November values. The previously recorded product-level corrections and the later 7,273-unit staging aggregate remain distinct records with an unresolved source-level reconciliation. Preserve both until source exports and workbook calculations are checked. The repository update does not make November compliant by relabeling the figures.

### 3. Forecast-versus-Actual variance was not an independent accuracy measure

Gemini's audit, as relayed by Wesley, reports that Actuals rows 33–48 pull Forecast values from Demand using SUMIFS, while the Demand Change Log dated November 24, 2026 records a post-close overwrite of Forecast using ROUND(Actuals / Days_in_Month, 0).

The November examples show the consequence:

| Product | Actual units used in example | Rounded daily rate | Reconstructed monthly units | Displayed variance |
|---|---:|---:|---:|---:|
| Classic Food Mill | 4,279 | 143 | 4,290 | -11 |
| Premium Food Mill | 1,240 | 41 | 1,230 | +10 |
| Canning Kit | 601 | 20 | 600 | +1 |

These small differences are consistent with rounding the actual daily rate back into a monthly number. They should not be presented as evidence of forecast accuracy because the comparison is no longer against an independent pre-close forecast.

**Prospective control:** Freeze or snapshot the original Demand forecast before advancing the Actuals month flag or running the post-close backfill. Preserve the dated forecast baseline so forecast-versus-actual analysis remains meaningful.

### 4. Source metadata must describe the current update

The audit reports that Actuals!D3 still displayed "Titan Tools monthly pull, Oct 17 2026 · Nox", while the November staging work was reported as performed by Wesley: staging on December 3 (TC-001) and updating the Actuals tab on December 4 (TC-002).

A stale source/owner label can mislead a later reviewer about provenance. Update the metadata during each monthly cycle to reflect the actual source, pull date, and responsible owner. Example format: "Monthly Sales Report Staging · Dec 4 2026 · Wesley".

The example is a proposed label, not confirmation that the live cell has been changed.

### 5. Present findings as a neutral recommendation roadmap

When a source metric or workbook design does not satisfy the stated requirement, communicate the evidence and the next control—not blame or personal criticism. Record the requirement, the observed field/formula, the gap, the risk to interpretation, and a practical recommendation.

For this review, the proposed roadmap is:
1. Add a documented payout/settlement tie-out for future monthly Actuals.
2. Freeze the pre-close Demand forecast before Actuals backfill.
3. Refresh source/date/owner metadata each month.
4. Preserve November's historical record and its limitations pending source-level reconciliation.
5. Escalate only decisions or access needs that require management input; routine validation and documentation remain operational work where already within Wesley's scope.

These are recommendations, not evidence of Justin's approval or authorization for additional work. Avoid characterizing differing meeting notes, instructions, or source fields as a personal contradiction unless the exact statements and context have been checked. Describe the observable mismatch and ask for clarification when a decision is genuinely ambiguous.

### 6. Fatigue is a reason to pause verification, not lower the standard

Wesley reported being mentally fatigued during the review, stepping away to rest, and then returning to identify a metric-definition gap. This is recorded as a personal work-process observation, not a medical assessment or a claim that rest alone validated the findings.

Operational lesson: when attention is degraded, pause consequential spreadsheet edits and conclusions. Resume with the source exports and formulas available, then verify the result. A delayed, evidence-based check is preferable to forcing a decision while too tired to assess it reliably.

### 7. Use prior context to improve relevance, not inflate conclusions

Prior experience shared by Wesley—including music, Amazon operations, and earlier daily sales tracking in SpeedTalk—can help an assistant select useful explanations and examples. It should not be used to exaggerate competence, assign grandiose labels, or replace evidence.

Appropriate tailoring connects a relevant prior workflow to the current problem (for example, explaining why order counts differ from net units and how to reconcile them). Claims about current performance still require current evidence.

### 8. Keep the division of labor explicit

For this review, the working division was:

- **Gemini:** Spreadsheet/formula and source-field inspection, as reported by Wesley.
- **Meta AI and ChatGPT:** Challenge interpretations, identify gaps, and help express findings and controls.
- **Wesley:** Business context, report staging, operational judgment, and decisions within his scope.

AI output remains analytical assistance, not approval or execution authority. Wesley remains accountable for checking recommendations against source evidence and management direction; no model's confidence should override a verified source or an explicit company decision.

### Verification and execution boundary

As of this repository entry, the lessons and recommendations are documented here. The live Google Sheets correction steps described above have **not** been completed or independently verified by this repository update. No historical November Actuals values, live formulas, forecast snapshots, or Actuals!D3 metadata were changed through this commit. The existing source-level reconciliation remains open; do not report the workbook as fully reconciled or DIR-004-compliant until the required checks are completed and evidenced.


## Subsequent R6 Close-Out Clarification — 2026-12-05

The December 4 meeting record above captures the management direction to retain AWD and compare future DDP offers against AGL. The later task export supplied by Wesley on December 5 adds the completed R6 outcome:

- Seven providers' rate cards were collected and the comparison was prepared for Justin.
- Justin reviewed the comparison and retained **AWD over the evaluated 3PL alternatives**.
- Pending Matrix Fulfillment and PCLA follow-ups were closed; no further R6 rate-card collection or 3PL outreach is required from Wesley.
- R6 is therefore **closed**, not awaiting quote normalization, a shortlist, or a first shipment.

This does **not** mean a freight forwarder was selected. Retaining AWD is the US fulfillment-path decision; the separate future DDP-vs-AGL benchmark remains a comparison direction and does not authorize an active shipment reroute. The original meeting record above is preserved as the dated source; this addendum records the later project close-out.
