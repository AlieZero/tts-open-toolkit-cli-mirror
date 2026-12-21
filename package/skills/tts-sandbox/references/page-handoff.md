# Specific pages, login sessions and task resumption

Both sandbox Skills share these rules. See [sources.md](sources.md) for link-routing
sources. At runtime, prefer the CLI's safe `destination`/URL. Do not display or
construct ticket-login URLs. A relative path alone is not a complete page handoff.

## 0. Distinguish explanation from actual processing

For workflow questions or Skill-writing requests, explain only; do not automatically
obtain tickets or perform business actions. When the user requests actual
processing, the page is necessary and current authorization covers opening, the
Agent **executes** the ticket-opening flow below and continues page actions within
existing authorization. Do not hand the command to the user to run or stop at
dry-run or "link provided".
Reuse a reliable session for the current target shop. Establish one through this
flow when switching shops or when the session does not match.
Tickets are obtained and consumed only inside supported CLI commands.
Do not replace this with copied Cookies, requests for plaintext tickets or manually constructed URLs.

## 1. Identify the target object and entry

Include target market, account Seller ID, business Shop ID if generated, intended
action, complete safe page link, login method, success criteria and return reads.
Do not ask again for fixed/known values. Discover capabilities in installed
`help sandbox seller-center open` and `help sandbox page open`.

PC routing follows target market: US uses `partner.us.tiktokshop.com`;
GB/IE/ES/DE/FR/IT/PL/BE/NL/AT/CZ/GR/PT/HU use `partner.eu.tiktokshop.com`;
others use `partner.tiktokshop.com`. Retain `region=<market>`:

- [GB shop management](https://partner.eu.tiktokshop.com/v2_sandbox/config?activeTab=manage_account&region=GB)
- [US testing tool](https://partner.us.tiktokshop.com/v2_sandbox/config?activeTab=test_function&region=US)
- [MY shop management](https://partner.tiktokshop.com/v2_sandbox/config?activeTab=manage_account&region=MY)

These are readable safe links; they do not transfer login sessions. If no account
is selected, first provide the correct market's management page, then continue
after user selection or candidate reads. Do not claim target Seller login is established.

## 2. Seller Center login and landing are separate steps

| Account | Landing domain/context | Special considerations |
| --- | --- | --- |
| Local | `https://seller-{lowercase-market}.tiktok.com`; GB uses `seller-uk` | US Local login uses TTP passport |
| ID Local | `https://seller-id.tokopedia.com` | Do not use the ordinary ID Seller domain |
| CN entity, cross-border | `https://seller.tiktokshopglobalselling.com` | Retain `shop_region` |
| Non-CN cross-border entity whose location differs from the market | `https://seller-global.tiktok.com` | Retain `global_seller_id` and `shop_region` |
| UK-EU cross-border interoperability described above | `https://seller-global-eu.tiktok.com` | Login still uses the global entry; landing domain does not replace login domain |

Local EU direct regional login uses accounts domains; AT/CZ/GR/HU/PT fall back
to DE accounts. This does not change the final business-page region.
UK-EU interoperability/US → MX and other global cases use different passport
app_id values (4068/6556). The existing resolver handles this; the Agent must not
manually construct SSO. Read the account first for missing entities or unknown
combinations; do not assume the CN cross-border domain.

```bash
# Read and return a safe landing URL without obtaining a ticket or opening it
tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page product-create --dry-run --json
# After permission to open this account; the ticket stays inside the command
tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page product-create --yes --json
```

The CLI requests a one-time ticket using passport, SellerType and Seller ID from
list/details, then logs in and redirects. `singleLogout` may replace the current
browser seller session. Reuse opening authorization without asking again.
Opening does not authorize form submission, binding or payment.
Do not output ticket, Token, passwords, ticket URLs or raw sensitive responses.
Retain the stage on ticket failure; browser-opening failure does not automatically
permit another ticket. Verify the actual account when the user returns.

### From opened page to completed task

1. Read the command's safe result: `status=preview`/`opened=false` is preview only;
   `opened=true` means only that opening was executed, and `awaiting_confirmation`
   is not business completion.
2. With browser capabilities, load the corresponding browser Skill, read the new
   page and verify target market/shop identity. Align obtainable Seller/Shop IDs
   with this task's object. Other seller sessions in the same browser do not
   establish verified login. If identity cannot be verified, resolve login first;
   do not submit under an unknown account.
3. Read the actual form/state and complete actionable filling, saving/submission
   or configuration within existing authorization. Hand over only personal
   verification, QR scanning, unknown actual materials, required approval
   permissions or explicit scope choices. Do not repeatedly ask for known values
   or authorization, or push all page work to the user.
4. Without usable browser tools, still use supported CLI opening. Explain that
   page actions await the user, exactly what to do and what to read on return.
   Do not pretend fields were filled. Resume the original node after the user returns.
5. Preserve discrepancies between page results and API readback. Record submission
   accepted, review approved and effective/Active separately. Query uncertain
   writes first; do not repeat submission after switching pages/tools or refreshing.

| Business node | Actual opening after authorization | Page work | Readback/recovery point |
| --- | --- | --- | --- |
| Necessary Full KYC / actual correction | `--page onboarding --yes` | Missing materials and submission/correction in original form | account detail state; retain original application during review |
| Full publication / Core generation unavailable | `--page product-create --yes` | Same-shop product form, save/submit/publish | Product/SKU and actual publication state → P3 |
| Inventory, warehouses, delivery or tax | `--page home --yes`, then complete deep link | Actual corresponding configuration | Original I node or shop regional-settings node |
| Full fulfillment / order inspection | `--page orders --yes` | Authorized actions on exact order/package | Same order/package → T3 |
| After-sales response/negotiation | `--page home --yes`, then complete `/order/return` deep link | Currently allowed action on the same reverse request | Main/Reverse ID → R4 |

Complete these command fragments with current Seller ID, target-market and
profile/config; see the preceding full examples. Use dry-run when first
determining the target page. Do not retrieve tickets repeatedly for verified context.
Complete KYC execution example:

```bash
tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page onboarding --dry-run --json
tts_open_toolkit sandbox seller-center open --seller-id <seller-id> --target-market <market> --page onboarding --yes --json
tts_open_toolkit sandbox account detail --seller-id <seller-id> --account-type 1 --target-market <market> --json
```

Execute the last command after page actions. This example applies only to verified
Full; do not pass fixed 1 for Core. Actual Full buyer checkout occurs in the
TikTok app; Seller Center tickets do not provide buyer login/payment authorization.

## 3. Provide complete business links by operation

These paths come from frontend Seller menus/configuration. Only five have CLI
`--page` enum values. Generate the final clickable URL from the **resolved safe
target domain and business context**, replacing the path and merging required
tab values with original `shop_region/global_seller_id`.
Do not derive it from a ticket URL.

| Action | Business path | CLI page / continuation |
| --- | --- | --- |
| Home | `/homepage` | `home` |
| Onboarding/KYC | `/settle/verification` | `onboarding`; account detail after completion |
| Official binding | `/profile/bind-account?tab=official_account` | `bind-account`; read binding facts after completion |
| New ordinary product | `/product/create` | `product-create`; read product list/SKU on return |
| Orders | `/order` | `orders`; exact order list on return |
| Product management/publication | `/product/manage` | None; log in through home, locate page and verify Active |
| Global product management/creation, cross-border menu | `/product/global/manage`, `/product/global/create` | None; select by actual business need, without replacing all cross-border create with global products |
| SKU inventory | `/product/stock` | None; read same-SKU inventory on return |
| Sales warehouse address | `/profile/seller-profile?tab=warehouse_address` | None; use page facts on return; logistics options do not prove warehouse readiness |
| Delivery services | `/logistics/delivery` | None; read shipping-info on return |
| Shipping templates | `/logistics/shipping-template` | None; verify buyer-region coverage |
| Fulfillment rules | `/order/fulfill-policy` | None; verify actual rules |
| After-sales/negotiation/seller response | `/order/return` | None; read same-order reverse state on return |
| Authorized services | `/services/authorizations` | None; separately query authorization for the same App/Shop |
| Applicable US tax | `/settle/tax-staged` | None; read page completion state; do not apply to GB |

For paths without an enum, preview/open `--page home` to establish this Seller's
login, then provide the same account's complete safe deep link, or enter through
the corresponding PC Testing → Seller View menu.
**Do not invent `--page warehouse/stock/returns` or an arbitrary-path parameter.**
If a deep link redirects or is unavailable, verify logged-in identity, market
and current Seller View menu. Retain the goal and enter from a verified menu;
do not retrieve tickets repeatedly or claim the link was runtime-verified.

For example, after confirming **GB Local**, provide
[inventory](https://seller-uk.tiktok.com/product/stock?shop_region=GB),
[sales warehouse](https://seller-uk.tiktok.com/profile/seller-profile?tab=warehouse_address&shop_region=GB)
and [after-sales](https://seller-uk.tiktok.com/order/return?shop_region=GB).
These links do not themselves log in and cannot be used for GB cross-border accounts.

## 4. Return to the same task

Ask the user to perform only steps that require them personally; continue other
authorized actions. After page return, read the exact object with the original
profile/config/market. Without a corresponding fact API, use actual page results
as evidence or retain unknown. Product ID does not prove Active; shipping-info
does not prove sales warehouse readiness; page opening does not prove authorization;
creation does not prove completed onboarding. Preserve partial success.
Query any unknown page/CLI write result first; do not redo it through another entry.
