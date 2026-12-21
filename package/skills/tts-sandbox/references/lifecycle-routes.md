# Shop lifecycle routes

Select the current goal, then advance along one route. See sources.md for grouping
sources, creation-workflow.md for field details and shop-lifecycle.md for states.
Route numbers on this page help the Agent organize execution; they are not new
CLI commands or permanent market configuration.

## 1. Route overview

```mermaid
flowchart TD
  A[Target action and market] --> B[Select region group and local/cross-border direction]
  B --> C[Check supported options and select Core/Full]
  C --> D{Suitable shop exists}
  D -->|Yes| E[Read details under the same account]
  D -->|No| F[Verify qualification, entry point, quota and form, then create once]
  F --> E
  E --> G{Actual mode and current status}
  G -->|Core| H[Wait and read back automatic onboarding; diagnose exceptions first]
  G -->|Full| I[Reuse onboarded shops; perform KYC through ticket login only when needed]
  H --> J[Complete settings for the region and target]
  I --> J
  J --> K[Verify activation, onboarding, Shop ID and target prerequisites separately]
  K --> L[Continue to product creation, order creation or the selected integration route]
```

"Create a shop" is the user's goal; send creation only after selecting region,
type, mode and fields. For an existing-order request, start with the product/order
Skill's exact query rather than repeating this diagram.

## 2. Group regions by shared behavior

Match each market to one base group below, then apply section 3's direction
conditions. Groups share **verified workflow structure**, not necessarily
identical qualification, category, KYC form or tax requirements.
Obtain creation eligibility from current metadata. Markets not listed remain
unknown; inspect the current support table first.

| Region group | Selectable combinations | Core route | Full route and special settings |
| --- | --- | --- | --- |
| EU: AT/BE/CZ/DE/ES/FR/GR/HU/IE/IT/NL/PL/PT | Core local/cross-border; Full local | Create/reuse → automatic onboarding readback → required settings; local Seller reuse inherits entity type | Create/reuse → assess state → KYC page if needed → regional forms/logistics → current goal ready |
| GB | Core local/cross-border; Full local | Core main route; assess GB/EU direction separately | Full main route; verify applicable payout tax requirements, without copying the US W9 path |
| US | Core local/cross-border; Full local | US TTP with Partner registered in CN/HK fixes Core local to Business | Full main route; verify applicable tax/W9 before publication; distinguish US Local/cross-border login |
| MX | Core local/cross-border; Full local | Ordinary directions follow Core; US entity cross-border adds US associated-shop/tag rules | Full main route; do not apply US → MX rules to MX local |
| ID | Core local / Full local only | Automatic onboarding readback; use association branch only for a Tokopedia goal | Assess state and necessary KYC; read Tokopedia binding independently; use ID Tokopedia Seller domain |
| BR | Core local / Full local only | Core main route | Full main route; do not invent BR-specific KYC enums without evidence |
| MY/PH/SG/TH/VN/JP | Core local/cross-border; Full local | Shared Core main route; obtain entity regions from actual candidates | Shared Full main route; current market forms and shop state determine KYC/extra settings |

No group offers Full cross-border for new creation. EU's eight direct-login
markets BE/DE/ES/FR/IE/IT/NL/PL and five markets that fall back to DE accounts,
AT/CZ/GR/HU/PT, differ only in login resolution, not KYC capability.
GB separately uses the uk alias. A shared EU login entry does not imply identical
materials in every country.

## 3. Local/cross-border and association direction

Match in this order so ordinary cross-border does not absorb special flows:

| Match | Creation route | Resume after creation |
| --- | --- | --- |
| Local | Entity location fixed to market → Core selects Individual/Business, subject to regional/reuse restrictions; Full follows the actual form without guessing hidden fields → single-shop creation | Section 4 using actual Core/Full |
| GB entity → 12 EU targets specified in regional-rules.md | Core cross-border → associate local Shop → query batch candidates → confirm actual targets → batch, even for one target | Preserve results per market, read each Seller/Shop, then Core automatic onboarding |
| Specified eight EU entities → GB | Core cross-border → query associated local Shop → single-shop creation | Core automatic onboarding |
| US entity → MX | Core cross-border → associate US local Shop → include US_SHIPPING under the workflow → single-shop creation | Core automatic onboarding; retain association and actual login context |
| Other currently supported cross-border directions | Core → query entity regions → new/reused Seller → new Seller fixes Business and selects first-level product category → single-shop creation | Core automatic onboarding |

Use only regional-rules.md and live candidates for target-country sets,
association fields and Seller locking. The entire EU group is not the UK-EU
batch candidate set. UK entity → EU excludes IE; the reverse entity set differs.
Read an existing suitable account directly; do not recreate it to fit the route.

## 4. Two onboarding main routes

| Step | Core | Full |
| --- | --- | --- |
| Creation result | Read actual Seller/Shop; code=0 does not imply ready | Verify creation, activation and onboarding separately |
| Ordinary handling | Platform completes onboarding automatically; settled=5 may occur first. Retain original account and wait for readback | Read current state; settled=4 skips KYC, only 1/3 enters submission/correction |
| Manual page | Do not default to actual KYC; inspect reasons and actual page requirements for abnormal 1/2/3/6 | Ticket login to onboarding → verify identity/market/form → act within authorization → read back after submission |
| Review/creating | Query same object; do not recreate or replace automatic processing with the Full manual flow | settled=2/5 retains original application and waits; do not resubmit, and separately record explicit page requirements |
| Success conditions | activation=1, settled=4 and actual Shop ID | Same base conditions; they do not prove tax, products or test accounts are ready |

Automatic Core onboarding is the ordinary route;
the official summary supports no actual KYC being needed. The frontend establishes
live state and guidance only, not immediate settled=4 for every Core creation.
Full has **no verified permanent country-specific KYC exemption table**.
Do not promise a country always requires or always waives KYC.
Frontend `showGuide` depends on whether settled is successful: 1 awaiting
submission, 3 rejected, 2 awaiting review, 5 creating, 6 finally rejected;
missing states remain unknown.

## 5. Regional settings and readiness endpoints

| Current goal | Settings to complete | Completion criteria / destination |
| --- | --- | --- |
| Create a usable shop only | Required activation, automatic onboarding or actual KYC | Base shop ready; explicitly state unprepared products/credentials, without claiming all tests are ready |
| Core product/simulated order | Products, inventory, sales warehouse and delivery; ID association if required by the goal | Delegate to sandbox-order-lifecycle; do not require actual buyer binding or standard authorization |
| Full product publication | Actual KYC if missing, applicable tax, product form and publication | Actually enter product-create through ticket login; actual publication state readable |
| Full TikTok buyer ordering | Required tax/logistics, published product, distinct Official/Buyer test accounts and region/device/payment conditions | Buyer can access selected product, then checks out under explicit payment authorization |
| API integration testing | Selected App scope/permissions and quick or standard credentials | Hand protected references to testing-tool; select standard only for merchant authorization testing |
| Expiry or blocked settings | Original account reactivation, original application correction or corresponding page actions | Return to original blocked node; do not clear completed products/orders |

The US frontend tax prompt uses `shop_info.w9_status` with IS_TTP/activation/
onboarding conditions. Being US does not prove incomplete W9, nor does Core
mean tax actions can never be needed. For ID association, check toko_account_binded
and bind_toko_status separately. After Finish, read the specific shop;
do not repeat binding while Pending. See regional-rules.md for other details.

## 6. Pages are execution steps

For KYC, preview `--page onboarding` under page-handoff.md. When opening is
already authorized, execute `--yes` with tickets used internally. Verify the
target shop in the browser and complete actual required fields. After submission,
read account detail. If review is pending, record waiting rather than onboarding success.

For Full publication or Core page publication, execute `--page product-create`
under the same contract; product creation takes over subsequent actions.
For inventory/warehouse/tax pages without page enums, log in to this account
through home, then enter a complete safe link retaining original business context.
Do not stop at "link provided" after opening; continue actionable page steps
when tools and authorization allow. Hand over only steps that require the user,
such as personal identity verification, QR scanning or unknown actual materials,
then resume on return. Obtain tickets and create shops only within the current
task's authorization; reading or editing a Skill does not authorize business actions.

## 7. Show one complete route to the user

Use a compact "selected route | node | state | evidence | next action" table.
For example, an already authorized US Full order goal follows:
`US local → Full → create/reuse → assess state → necessary KYC page →
applicable tax → product-page publication → warehouses/delivery → test accounts →
buyer checkout → exact order read`.
Mark completed nodes "complete/reuse" and inapplicable conditions "skipped + evidence".
Do not omit them so the user thinks they were forgotten.
For known creating/review states, provide the exact recheck object without
promising automatic listening. Advance actionable steps each round; blockers
affect only dependent nodes. Retain the original goal and materials.

Typical routes (operation templates, not execution results):

| Goal | Selected complete route |
| --- | --- |
| DE local Core, prepare a simulated order | EU group → Local/Core → create/reuse → automatic onboarding readback → P inspect products/generate within quota or create on page → I inventory/logistics → O Core creation → same-order readback |
| FR local Full, prepare a product | EU group → Local/Full → create/reuse → state determines KYC ticket page or skip → P2 ticket product-page form/publication → product/publication state readback |
| US local Full, buyer ordering | US group → Local/Full → onboarding state/KYC → actual tax gaps → P2 page publication → I → two test accounts and buyer visibility → actual checkout → exact order |
| GB entity, cross-border sales to specified EU markets | EU target group → UK association direction → Core → query local association/batch candidates → selected targets batch → independent onboarding readback per market → each market's P/I/O |
| Existing Full order needs negotiation | Skip shop creation/P/I/O → same order and reverse state → R allowed action → necessary after-sales ticket page → same reverse-record readback |
