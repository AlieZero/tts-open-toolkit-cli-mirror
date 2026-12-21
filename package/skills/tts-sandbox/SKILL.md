---
name: tts-sandbox
description: Create sandbox shops and manage their lifecycle. Use for Core/Full, shop creation across regions, local/cross-border scenarios, entity selection, activation, onboarding review, test-account binding and shop authorization. Delegate products, inventory, logistics, ordering and order states to sandbox-order-lifecycle.
---

# Sandbox shop creation

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support and prepare required access before selecting CLI or page
execution. Preserve the shared transfer conditions and resume the same shop.

Handle scenario selection through shop readiness, including recovery after expiry
or blocked onboarding. Delegate products and orders to `sandbox-order-lifecycle`;
read the [canonical developer lifecycle](../tts-open-toolkit/references/developer-lifecycle.md) for overall integration planning.
Retain the `tts-sandbox` name so existing references still resolve this Skill.

## Select the route, then reach the current goal

**Read [shop lifecycle routes](references/lifecycle-routes.md)**. Follow
"regional rule group → local/cross-border and association direction → Core/Full →
reuse/create → automatic onboarding or KYC → regional settings → current action
available", rather than presenting every reference's conditions at once.
Regional groups share a workflow, with additional rules for special directions;
selecting a market group does not authorize batch creation across that group.

Show the selected route, marking completed, current and pending nodes and waiting
conditions. Full integration continues to the product/order Skill; a shop-only
request stops at the required shop state. Each node needs actual reads and
operations, completion criteria, a failure destination and a return node.
Continue existing objects from their current state without forcing creation again.

## Execution order

1. Reuse the target market, account and existing shops; query missing facts instead
   of asking the user to repeat them. Read same-market account list/detail using
   [shop state](references/shop-lifecycle.md). Seller ID identifies the account
   and login; obtain Shop ID from details for products and orders.
   Explicit `--seller-type` and `--activation-status` on account list are
   enforced locally with AND after a successful, valid response. Missing
   fields do not match. Read `filtering.source=cli`, `scope=response`,
   `raw_count` and `filtered_count`; these counts describe the current response,
   not a corrected backend total. Without explicit filters, retain all records.
2. Recover/reuse a suitable existing shop first. Read
   [creation workflow and fields](references/creation-workflow.md) and
   [regional differences](references/regional-rules.md) only when a new shop is
   needed. Core/Full, Local/Cross-border and Individual/Business are three
   independent dimensions; confirm target market and entity location separately.
3. Verify creation conditions for the actual entry: the current CLI requires a
   matching API App service and target-market qualification. App gates differ
   between the official Full guide and frontend entries; do not impose a universal
   prerequisite or promise that the page bypasses it. Use current metadata and
   forms for all candidates, quotas, qualifications and modes.
4. Present fields as a list, one entry per field, showing required/optional status,
   input mode, all actual candidates and meanings, current value and limits.
   Mark fixed values; reuse known values. Do not select the first product category
   by default or guess a country or Seller.
5. Reuse creation authorization for the current object and scope, perform an
   available read-only preview, then submit once. Retain partial successes per
   market. After a timeout or incomplete response, query the account first;
   do not recreate it.
6. **After Core creation, wait and read back along the platform's automatic
   onboarding route**; do not default to manual KYC. Diagnose abnormal states
   first, without requesting real materials solely because of a generic CLI
   message. **For Full, first inspect actual onboarding state**. When KYC
   submission/correction is required, use ticket login under the page contract
   and perform the actual `onboarding` page steps; skip completed onboarding.
   Then complete regional settings according to the goal. See
   [shop state](references/shop-lifecycle.md) for branches; successful creation
   does not establish completed onboarding.
7. Handle API test credentials using
   [credentials and authorization](references/credentials.md): default to quick
   one-click authorization; use standard/authorization links only when the user
   explicitly tests the real merchant authorization journey. A quick failure
   or old CLI version must not silently select standard. Record Toolkit OAuth,
   test credentials, merchant authorization and Seller Center browser login separately.
8. Hand over market, Seller ID, Shop ID, Core/Full, SellerType, entity region,
   activation/onboarding status, satisfied conditions, remaining actions,
   sources and observation time to the product/order Skill. Check App/permissions
   only when the current action needs them; do not apply new-shop gates to all reads.

## Page actions and blocked-flow recovery

When a page is needed, read
[page and login handoff](references/page-handoff.md): provide the current account's
complete safe link, pending actions, completion criteria and return reads.
CLI `--dry-run` obtains no ticket; when opening is authorized, use `--yes` to
exchange for one-time login internally. This may replace the current Seller
Center session. Never request or output passwords, Tokens or ticket URLs.
When actual processing is requested and opening is authorized, open the page,
verify the current account and complete actionable steps within the authorized
scope; do not finish after merely printing a command/link. Hand over only actual
blockers requiring personal confirmation, materials or permissions.
Opening the page is not business completion; resume the same goal after returning.

| Situation | Next action |
| --- | --- |
| Qualification/quota/candidates unavailable | Explain the specific market and stage; reuse an existing shop or complete the corresponding condition, while continuing unrelated code preparation |
| Pending submission/review, rejected, creating or disabled | Follow the shop-state reference without repeating creation/submission |
| Full binding, ID Tokopedia or tax steps | Read applicable regional rules and current binding facts; finish CLI-supported parts and hand over the remainder to the specific page |
| API failure or page/CLI discrepancy | Search the operation, state, market and safe error information with `tts-knowledge-search`; provide sources and the next action |
| Unknown write result | Query the original object first; retain unknown as unknown, without treating a different entry as permission to retry |

Inspect the installed version's `commands sandbox` and corresponding `help` first;
when probes are prohibited, read only existing source and evidence.
[Sources and versions](references/sources.md) distinguish official guides,
frontend, CLI source and actual installed capabilities.
Do not claim that unperformed creation, testing or publication is complete.
