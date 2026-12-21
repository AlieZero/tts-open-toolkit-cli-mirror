---
name: sandbox-order-lifecycle
description: Manage sandbox products and orders and recover blocked lifecycle steps. Use for Core/Full product creation, inventory, warehouses, logistics, test orders, On Hold, payment, fulfillment status, cancellation, refunds, returns and negotiation. Delegate shop creation, activation and onboarding to tts-sandbox. Do not process production orders.
---

# Sandbox product and order management

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support and prepare required access; verify mode-specific tool gaps
before page handoff, then resume the same product or order on return.

Handle product preparation, order creation, forward and reverse workflows, and
recovery after a shop becomes usable. Retain the `sandbox-order-lifecycle` name
while extending its responsibilities; do not add a third sandbox business Skill.

## Enter by goal

Present the current flow using the [route overview](references/product-order-flow.md),
marking the current node, evidence for completed or skipped nodes, waiting
conditions and the next action. Reuse the regional route selected by `tts-sandbox`
and branch by actual Core/Full mode. **When Full lacks a product, default to
actual product creation and publication through ticket login to Seller Center**.
Do not first try the generation API and wait for it to fail. Reuse an existing
usable product directly.

| User goal | Read first | Independent route |
| --- | --- | --- |
| Create/publish a product | Usable shop, mode/region and existing products | [Product creation](references/product-creation.md) |
| Prepare inventory, warehouses and delivery | Inventory, warehouse and logistics gaps for the same SKU | [Inventory and logistics](references/inventory-logistics.md) |
| Create an order | Input readiness, Core/Full, buyer and required credentials | [Order creation](references/order-creation.md) |
| Pay for or fulfill an existing order | Exact order and currently allowed actions; do not add prerequisites for new inputs | [Forward lifecycle](references/order-lifecycle.md) |
| Cancel/refund/return/negotiate | Exact order/reverse order and current restrictions | [Reverse and after-sales lifecycle](references/reverse-lifecycle.md) |
| Shop not created, activated or onboarded | Corresponding account facts | Recover with `tts-sandbox`, retaining the original product/order goal |
| API integration testing | Selected API/App/permissions and matching test credentials | `tts-testing-tool` / `tts-openapi-guide`; do not make automatic trial calls |

1. Reuse the market, Seller ID, Shop ID, Core/Full, SellerType, entity region and
   existing inputs. Seller ID is for login; Shop ID is for products/orders. Do not mix them.
2. Discover installed `commands sandbox` and the corresponding `help`, then read
   current facts. Product generation quota does not determine whether an existing
   SKU can be ordered. ProductInfo does not prove Active status, and a logistics
   list does not prove sales warehouse readiness. Distinguish failure, empty
   lists, generation in progress, exhaustion and unknown states.
3. Prefer in-stock SKUs and applicable logistics; fill only actual gaps. The default
   simulated buyer needs no binding. Select CLI or page for new Core products using
   live generation capability; use the page publication route for new Full products.
   Do not hardcode generation support by country or defer necessary page actions
   because a CLI might exist. Creation, payment, progression and reversal reuse
   authorization for the selected objects and scope without expanding it.
4. The current CLI routes Full creation to `buyer_checkout_required`; explain this
   and continue the actual buyer flow. A Buyer View in the UI does not prove that
   the Full simulation backend is available; do not bypass command routing.
5. Read current conditions before each write and read back the exact ID afterwards.
   Retain successful items in partial results. Query unknown results first; do not
   resend the entire batch. The CLI polls accepted creation/transition reads for
   up to 30 seconds, with cancellation. `creation_accepted_readback_pending` and
   `transition_accepted_readback_pending` mean acceptance with visibility still
   pending; continue querying the same IDs. On Hold does not mean creation failed.
6. If the CLI does not support the step or the current scenario is unavailable, use
   `tts-sandbox`'s [page and login handoff](../tts-sandbox/references/page-handoff.md)
   to provide the complete link, target-account one-time login method, pending
   actions and readback. Load by Skill name when installed directories are not adjacent.
7. When actual processing is requested and opening is already authorized, open
   through ticket login, verify the account and finish actionable steps within
   authorization. Do not only provide a link or command. Resume the original task
   after returning from the page. Search errors with `tts-knowledge-search` using
   the operation, market, current state and safe error information; provide
   applicable sources and actions instead of merely repeating the error.

Each response includes the current object/state, completed facts, specific gaps,
next action, sources and observation time. Do not output Tokens, ticket URLs,
passwords or complete sensitive responses. When the user prohibits tests or
probes, read only source and existing evidence; do not execute these examples as
acceptance checks. See [sources.md](references/sources.md) for sources and capability differences.
