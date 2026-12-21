# P: Product creation and publication

## P0 Select the route

Inputs: target market, Seller ID, actual Shop ID, Core/Full, SellerType, entity
location, product purpose, and the user's existing materials/authorization.
First confirm shop activation=1 and onboarding=4. If automatic Core onboarding
is unfinished, return to the shop waiting node; if Full actually requires KYC,
return to its onboarding page node. Read existing product state first and reuse
the product if it serves the purpose. Use the branches below only when a new
product is genuinely needed.

| Scenario | Default execution route | Completion |
| --- | --- | --- |
| Core + generation supported with sufficient quota | P1 read quota → generate once through CLI → P3 readback | Required product/SKU and publication facts verified |
| Core + unsupported/disabled/exhausted generation, or custom product needed | P2 ticket login to product page → complete form/publication → P3 | Same; opening the page is not enough |
| Full + new product genuinely needed | **Go directly to P2 actual page creation/publication**, first resolving confirmed KYC/tax gaps | Same; also verify test-buyer visibility where the goal requires it |
| User explicitly tests Create Product OpenAPI | Verify API contract, App permissions and merchant credentials, then delegate to development/Testing Tool | Read the exact product returned by that call; do not confuse this with default generation |

Disabled generation prevents new generation, not reuse of existing SKUs.
The default Full route uses the product page. The inspected
generation hook determines capability from live quota; a default page route
does not establish that the backend disables generation.

## P1 Core CLI generation

Discover `sandbox product generation-status get` and `product generate` in installed help first.

```bash
tts_open_toolkit sandbox product generation-status get --shop-id <shop-id> --target-market <market> --json
```

Write only if all fields are present and `can_generate=true`,
`remaining_count>0` and `generated_count+pending_count<limit`.
The default is 1 product. Larger quantities must match the user's choice and
current quota. Read-only dry-run is currently supported; discover capabilities
first for old packages.

```bash
tts_open_toolkit sandbox product generate --shop-id <shop-id> --target-market <market> --json
```

Generation is non-idempotent. After IDs are returned, follow P3. For pending,
timeout, network errors, or business failure that nevertheless includes an ID,
query the original product result first. Do not call repeatedly or switch to a
page to recreate a product whose result is unknown.
Once unsupported/limit=0/exhausted quota is confirmed, follow P2 if a new product
is still needed. Classify error 98001004 as this scenario not being enabled only
when it also matches the prefix
`CreateProduct scenario is temporarily unsupported or not enabled by configuration:`.
Otherwise retain the original error and search knowledge.

## P2 Actual product creation in Seller Center

1. Resolve a safe account/market/entity-specific target using the shop Skill's
   page-handoff.md. Show the complete product-page link, selected shop and
   intended action. Do not ask again when the page method was already chosen.
2. Read-only preview:

   ```bash
   tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page product-create --dry-run --json
   ```

3. When actual processing is requested and opening is already authorized,
   execute the following command; **do not merely paste it for the user**:

   ```bash
   tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page product-create --yes --json
   ```

   The CLI obtains one ticket internally and logs in. The safe `url` contains
   no ticket; opened=true only means the open request was executed. Use current
   browser capabilities to verify the target shop and page; do not use a
   production shop that happens to be logged in in the original browser.
   Load the appropriate browser Skill before using browser tools.
4. Read the actual product form. For each field, list required/optional status,
   candidate meanings, current value, limits and actual missing materials.
   Reuse user-provided images/names/categories/SKUs/inventory and other information;
   do not fabricate compliance materials, prices or qualifications.
   Fill/save/submit within existing authorization. Ask about actual publication
   or submission only when the confirmed scope is insufficient.
5. If redirected to KYC/tax, retain the product-publication goal and materials,
   handle the corresponding shop node, then resume the product page. For missing
   materials or pending review, hand over only minimum pending actions. Continue
   actionable steps rather than making the user fill everything. Hand over
   CAPTCHAs, personal identity confirmation, QR scanning or similar steps only
   when they genuinely require the user.
6. Record saved draft, submitted for review and published separately. Follow P3
   once the actually required state is established.

### Regional and entity differences in product publication

| Group/scenario | Page and configuration rules | CLI generation assessment |
| --- | --- | --- |
| EU local, 13 countries | Shared product-page route; retain actual market/forms per country. Resolver determines direct/fallback login | Use live Core state; do not infer "all EU supported" or "all EU unsupported" |
| GB local | UK Seller domain; do not generalize payout tax requirements into prerequisites for every publication | Same |
| US local | US Seller/TTP login; use `/settle/tax-staged` only when actual publication is blocked by missing tax information | Same; determine incomplete W9 from state |
| ID local | Tokopedia Seller domain; check association status according to the goal | Same; do not disable generation merely because the domain differs |
| BR/MX local and MY/PH/SG/TH/VN/JP local | Shared ordinary product-page route; retain each market's actual context | Same |
| Core cross-border | Resolve CN/non-CN/UK-EU sites from the actual entity; choose ordinary/global product pages from the actual target menu | Current shop state decides; a CN entity does not replace target-market routing |

Full supports only local new-shop routes; all corresponding local groups above
use P2. Adding `/product/global/create` to the cross-border menu does not remove
ordinary `/product/create`. If the CLI lacks a global-product page value, first
use home ticket login, then enter the actual global-product menu.

## P3 Readback and the next route

Obtain Product/SKU ID for the same Shop from the actual response/page, then read
`sandbox product list`. If the API is unavailable or lacks publication fields,
verify through the actual page. Presence in a list does not mean Active.
Verify SKU quantities, inventory and the product's purpose. Pending publication
review is pending; for rejection, read the reason and correct the original product.
For a Full buyer goal, additionally verify visibility to the corresponding
test account; acceptance of publication on the page does not replace this check.

For a product-creation goal, return the result here. If the goal includes ordering,
continue to I inventory and logistics. On exit, record product ID, completed
actions, actual state, pending actions and recovery point. Do not present a
diagram's "complete" endpoint as the result of actual execution.
