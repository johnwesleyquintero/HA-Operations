# Operations Meeting Summary — Historical Draft (Nov 2026)

**Record status:** This is a historical meeting-preparation draft from November 2026. Inventory, shipment, account, listing, and experiment values below are dated snapshots, not current live status. Recheck live systems before reusing any figures or actions.

Coverage: Inventory & supply/replenishment decisions; marketplace account and channel health; listing updates, A/B tests, and A+ content review; logistics; future AGL-vs-DDP benchmarking; R1/R2 support; blockers, decisions needed, and next-week commitments.

## Live Operations Dashboards

- [Account Health Dashboard](https://docs.google.com/spreadsheets/d/e/2PACX-1vSEwUUa1BHLQh1ZZch-HsSp77CRDsVcYe8AEmfxnWPTR8h7EgeG7q-pXQpKKvbgdBH9wKxqgtqiXsbl/pubhtml?gid=175108370&single=true)
- [Stock Health Dashboard](https://docs.google.com/spreadsheets/d/e/2PACX-1vSeif4Hvw4KpPOgNarDj6d6r1QGzm9jKUf4rLkJiCxF-yGULqRp-Zc2TRsoI_Tv5qEziq4OZQnSpz0R/pubhtml?gid=700450581&single=true)

## 1. Inventory & Supply

<!-- Replace with latest Stock Health screenshot tomorrow -->

- **Compact Food Mill → FBA US**: Sent **1,000 units** (125 cases) today from AWD.
  - Replenishment ID: `repl-5243603c-0df9-419b-8723-c83252ebc4e3`
  - Status: Executing / Processing (Amazon split into 10 shipments).
- **Channel status (current)**:
  - Classic Walmart: 87 days of cover — healthy
  - Compact Walmart: 81 days of cover — healthy
  - Premium Walmart US: 0 available — **holding** until AWD has buffer
  - Classic Amazon US: below 60-day target (Compact priority action already taken)
- Next major refill: three containers ETA **Nov 30** (Classic 3,996 / Compact 2,784 / Premium 5,898).

## 2. Logistics & 3PL

<!-- Replace with latest Shipping / Inbound screenshots tomorrow -->

- **Inbound pipeline healthy** — Needs Attention list is empty.
- **On the water** (all AMZ USA, ETA Nov 30):
  - Classic Food Mill — 3,996 units (PI FX261007)
  - Compact Food Mill — 2,784 units (PI FX261007)
  - Premium Food Mill — 5,898 units (PI FX261006)
- Replenishment activity last 30 days includes the 1,000-unit Compact send completed today.
- **R6 status (closed Dec 4):** Seven providers' rate cards were collected, the comparison was prepared for Justin, and Justin retained AWD over the evaluated 3PL alternatives. Matrix Fulfillment and PCLA follow-ups were closed. No further R6 3PL outreach or quote collection is required. See the [R6 close-out](../projects/R6-logistics-optimization/R6-logistics-optimization.md).

## 3. Account & Channel Health

<!-- Replace with latest Account Health screenshot tomorrow -->

- **TikTok**:
  - **Price vs PDP mismatch — fixed.** Seller Center and product detail page prices were out of sync. Created a new variation-level promotional discount set. Classic and Premium now reflect original prices and discounts on the PDP. Compact is being monitored for the same update. Calendar reminder set for the promotion end date. Justin acknowledged.
  - **Regional product-page access:** “View on TikTok Shop” still fails with regional unavailability. Support (Nov 26) confirmed they cannot override. VPN workaround in use for operational checks. Justin is already aware.
- **Amazon UK access**: Billing document submitted Nov 4; approval still pending.
- No other account-health blockers flagged.

## 4. Listing Updates & A/B Tests

<!-- Replace with latest Listing Change Calendar / experiment screenshot tomorrow -->

**Live main-image updates (all went live Nov 5):**
- Classic, Premium, Compact, Canning Kit V2 — FDA + American Owned Small Business tag versions.

**Active title A/B tests:**
| ID | Product | Days live | Note |
|----|---------|-----------|------|
| T-001 | Classic | 21 | Keyword-led title |
| T-002 | Premium | 26 | Same approach |
| T-021 | Compact | 21 | Very low traffic so far |
| T-022 | Canning Kit V2 | 6 | Beginner-focused keywords |

- Overlaps exist on Classic, Premium, and Compact (title + main image running together). CTR movement cannot yet be cleanly attributed to one lever.
- T-021 has almost no data — not decision-ready.
- T-022 is still early and sits inside the BFCM period.

## 5. Q4 Rocks Check-In — R6 and R1 / R2 Support

**_R6 — Logistics optimization: Shipment Comparison_**
- **Closed Dec 4:** Seven providers' rate cards collected; comparison prepared for Justin; Justin reviewed it and retained AWD over the evaluated 3PL alternatives.
- Matrix Fulfillment and PCLA follow-ups closed; no further R6 quote collection or 3PL outreach required.
- Preserve the comparison and rate cards as reference material. The separate future direction is to benchmark AGL against DDP options from Rivera, Tactical, Leopard, and NTMK while retaining AWD; this does not reopen R6 or authorize a shipment reroute.

**_R2 support: AB Test and Classic FM CTR Target_**

**Classic CTR (R2 rock: ≥1.2% by Nov 15):**
- This Week: **XXXX** vs. Previous Week: **0.95%**

**Premium — CTR (>0.65% by Nov 15):**
- This Week: **XXXX** vs. Previous Week: **1.82%**

*(Pull latest weekly CTR numbers before the meeting.)*

**_R1 support: Flag any stockout or inbound delay_**
- Compact Amazon OUT situation addressed today with 1,000-unit transfer.
- Inbound POs for the Food Mills are on track (ETA Nov 30).

**Decisions & Blockers — 10 minutes:**
- Confirm current shipment-monitoring priorities against the live HA Shipping Tracker and current task export.
- Keep the AWD operating path; only pursue the future AGL-vs-DDP comparison when current, comparable pricing is available.

**Next Week Commitments — 5 minutes:**
- Monitor Nov 30 arrivals and create follow-on shipments as AWD buffer allows.
- Do not continue the completed R6 3PL rate comparison or restart provider follow-ups.
- Monitor Compact TikTok PDP price update; continue VPN checks for live product pages as needed.
- Pull clean CTR readouts where traffic is sufficient; avoid new tests during BFCM freeze.
- Keep Stock Health + Replenishment Log as the daily/weekly control tower.

---

**Maintenance:** Refresh this document only when preparing a new meeting. Do not carry forward the historical Nov 2026 figures or actions without checking the live trackers and current task export.
