# Product and order lifecycle route overview

Separate routes by goal within the two sandbox Skills; do not add a third
business Skill. This page replaces the old combined explanation. The references
below independently maintain detailed conditions.

| Route | Start → branch → action → endpoint | Missing-input recovery |
| --- | --- | --- |
| P Product creation | Shop ready → reuse existing stock / conditional Core CLI generation / Full or Core page publication → read exact product and publication facts | For unfinished onboarding, return to the original shop node; query unknown generation first; retain the original product during review |
| I Inventory and logistics | Same Shop/SKU → inspect inventory, warehouses, delivery and shipping coverage → fill gaps through pages/supported commands → actual order inputs ready | Do not treat a logistics list as a warehouse; return to read the same object |
| O Order creation | P/I ready → Core simulation / Full actual buyer checkout → single creation → exact order and actual state | Preserve partial success; do not repeat unknown writes; recover Full from actual binding/payment gaps |
| T Forward lifecycle | Exact order → actual mode/state/allowed action → one payment or fulfillment action → same-order state readback | Diagnose unchanged state first; do not loop through progression |
| R Reverse and after-sales lifecycle | Exact order/reverse order → supported types, reasons and quantities → cancel/refund/return/negotiate → same reverse record | Do not guess missing restrictions; use actual pages when seller response/negotiation is required |

```mermaid
flowchart TD
  S[Shop route returns the actual Shop and status] --> P[Create or reuse a product P]
  P --> I[Inventory, warehouses and delivery I]
  I --> O{Order creation O}
  O --> C[Core: simulate one order]
  O --> F[Full: actual checkout by a test buyer]
  C --> Q[Read back the exact order]
  F --> Q
  E[Request for an existing order] --> Q
  Q --> T[Forward lifecycle T]
  Q --> R[Reverse and after-sales lifecycle R]
  T --> V[Read the target result for the same object]
  R --> V
```

For new Full products, the main route is ticket login to Seller Center, creation
and publication. This is the user's explicit execution route, not a claim that
the server disables all Full generation APIs. Determine Core generation
availability from current generation-status; no static country list has been
verified. Reuse any product that already meets the goal; do not create extra
resources just to complete the diagram.

Products/new orders require activation=1, onboarding=4 and a known Shop ID.
When the Seller is known, pass `--seller-id` (and optional `--account-type`)
with `--shop-id` to product/shipping workflows. Read that Seller's V2 detail
first, verify the real Shop mapping and same-market account-list membership,
then use its lifecycle facts. Never infer Seller ID from Shop ID. With only a
Shop ID, discover its mapping; unrelated invalid account details do not block
an exact qualified match. An invalid selected target stops without switching
shops. Account-list activation remains authoritative when detail omits it.
`sandbox category first-level list --target-market MARKET` supplies the business
`region`; an explicit conflicting region stops before the request.
Existing-order tasks start at Q; do not add prerequisites for new shops,
products or orders. Discover commands in the installed version before actual
execution. Retain the same market, profile/config and authorized Header;
do not force country parameters into APIs without that field.

Regional differences have two categories: business settings such as US tax,
ID Tokopedia and UK-EU direction follow
`tts-sandbox/references/lifecycle-routes.md`; login sites and specific pages follow
`tts-sandbox/references/page-handoff.md`. Shared group logic does not mean
identical live candidates.

Every route must return the route/current node, Seller/Shop and relevant business
IDs, verified facts, source/observation time, next action, pending page actions
and readback object. Distinguish ready/missing/pending/unsupported/failed/unknown;
unknown is not ready. Continue steps covered by authorization and supported by
tools. When waiting for the user or review, record a recovery point without
claiming the endpoint was reached.

Load as needed:

- [P Product creation](product-creation.md)
- [I Inventory and logistics](inventory-logistics.md)
- [O Order creation](order-creation.md)
- [T Forward lifecycle](order-lifecycle.md)
- [R Reverse and after-sales lifecycle](reverse-lifecycle.md)
- [Pinned sources](sources.md)
