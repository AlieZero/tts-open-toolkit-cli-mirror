# Sources and capability boundaries

Discover installed capabilities first. Page guidance, CLI support and actual
Shop state are separate facts; an individual error does not establish a market
blacklist.

## Current execution rules

- Core creation normally continues with automatic onboarding and actual state
  readback. Do not promise synchronous success or immediate settled=4.
- Full uses actual onboarding state to decide whether Seller Center KYC is
  needed. There is no verified permanent country-specific KYC exemption table.
- Full product creation/publication uses the actual page through ticket login.
  This default does not establish a backend ban on all Full generation APIs.
- W9, onboarding guidance and Core/Full are assessed independently. Guidance
  depends on whether onboarding is successful; Full Seller entry and US tax
  requirements also have their own conditions.
- Seller page login uses the actual passport/Seller and business redirect.
  Tickets are handled internally; safe url/opened/status output does not prove
  page actions are complete.

## Guidance by task

The official [Development shop guide](https://partner.tiktokshop.com/docv2/page/seller-center-development-shops)
covers modes, markets, Full App prerequisites, KYC, tax and test accounts.
Read current source text when a documented condition is missing; a link alone
does not establish that condition.

| Task | Bundled guidance |
| --- | --- |
| Creation fields, locking, association, Full entity fields and entry-specific App gates | [Creation workflow](creation-workflow.md) |
| UK-EU directions, US TTP CN/HK restrictions and regional login differences | [Regional rules](regional-rules.md) |
| Account states, activation and onboarding | [Shop lifecycle](shop-lifecycle.md) |
| Core/Full execution, tax and readiness conditions | [Lifecycle routes](lifecycle-routes.md) |
| SSO, cross-border redirects, page paths and login sites | [Page handoff](page-handoff.md) |
| Product, inventory, warehouse and after-sales execution | `sandbox-order-lifecycle`, starting with `references/product-order-flow.md` |

Use `tts-knowledge-search` for missing documented conditions, `tts-openapi-guide`
for exact OpenAPI contracts and `tts-log-diagnose` for API logs.
Source reading does not replace actual execution evidence.
