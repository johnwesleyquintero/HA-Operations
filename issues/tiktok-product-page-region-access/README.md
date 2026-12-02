# TikTok US Product-Page Regional Access Issue

**Status:** Open — Wesley's investigation and available escalation steps documented; customer-facing US PDP verification remains blocked for his account/access context.  
**Asana:** [TikTok Product Listing Region Access Issue](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155?focus=true)  
**Shop code:** `USLCC7E7PJ`  
**TikTok error reference:** `#102.4cfbe7da.1795014813.533dedec`

## Problem

The US TikTok Shop listing can be managed in Seller Center, but Wesley cannot reliably open the customer-facing US product detail page (PDP) through the normal “View on TikTok Shop” path while using his `wesley@` staff account from the Philippines.

The PDP returns:

```json
{"message":"The product is not currently available in your country or region."}
```

This is a customer-facing page access failure. It is distinct from the ability to sign in to Seller Center and manage the listing.

## Investigation and TikTok Support responses

Wesley reports that TikTok Support has given three negative responses / constraints:

1. **Coach / support troubleshooting:** TikTok said it was unable to view or troubleshoot the issue further, could not manually override the availability result, and asked that the check be made while physically located in the United States.
2. **PDP availability response:** The customer-facing PDP returned the region-unavailability message shown above.
3. **Region-change request:** TikTok said the account region could not be updated without 60 days of recent use in the United States. Wesley is located in the Philippines and cannot satisfy that requirement.

These responses establish that TikTok has not provided a support-side override or a workable account-region change path for Wesley. They do **not** establish the underlying technical root cause of the PDP restriction.

## Account-access observation

Wesley reports that the same product page can be accessed through the `operations@` account/session, while it cannot be accessed through his `wesley@` account/session.

This is an observed account/session difference. The explanation that TikTok treats `operations@` as the US shop-owner account and `wesley@` as a Philippine customer/staff context is a working hypothesis, not a confirmed explanation from TikTok. Do not present it as a verified platform rule unless TikTok confirms it.

## Work completed by Wesley

- Maintained access to Seller Center and investigated the separate customer-facing PDP failure.
- Tested the normal “View on TikTok Shop” path and recorded the returned regional-availability error.
- Collected screenshots and supporting evidence in the Asana task.
- Contacted and followed up with TikTok Shop Support.
- Requested a workaround / further troubleshooting and received the limitations summarized above.
- Updated the Asana task with the investigation and available evidence.

The Asana task remains the execution and evidence record. This repository document summarizes the issue and its current ownership boundary; it does not replace the Asana evidence.

## Current boundary and handoff

**Completed by Wesley:** Investigation, available troubleshooting, support escalation/follow-up, and documentation within the access available to him.

**Still unresolved:** Verification of the US customer-facing PDP through an account/session that TikTok can access as a US viewer.

The remaining verification should be assigned to a person who can access the authorized US shop-owner session or is physically located in the United States (for example, Juls using the `operations@` session, if authorized and available). This is a recommended ownership handoff, not a record that reassignment has already occurred.

Wesley will not use a VPN to bypass the restriction because he considers that potentially conflicting with TikTok commerce policies. Do not treat VPN use as an approved workaround or required next step.

## Next action

- Keep the Asana task open until an authorized US-based / US-session verifier checks the customer-facing PDP and records the result.
- Do not ask Wesley to repeat the same support case or troubleshooting without new evidence, a materially different question, or a genuinely different escalation path.
- If TikTok provides new guidance or the authorized verifier obtains a different result, update this record with the source and date.

## Evidence and references

- [Asana task — TikTok Product Listing Region Access Issue](https://app.asana.com/1/1211857003594679/project/1213836032340905/task/1220386630404155?focus=true)
- Shop code: `USLCC7E7PJ`
- TikTok error reference: `#102.4cfbe7da.1795014813.533dedec`
- Customer-facing PDP error: `The product is not currently available in your country or region.`

## Recordkeeping note

Distinguish platform-confirmed statements, observed behavior, and working hypotheses. In particular, the underlying technical cause and the exact reason for the `operations@` versus `wesley@` access difference remain unconfirmed.
