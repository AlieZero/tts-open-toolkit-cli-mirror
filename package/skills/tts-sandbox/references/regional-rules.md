# Regional and scenario differences

See [sources and capability boundaries](sources.md). Check current metadata,
qualification, quota and candidates before execution. For actual processing,
read lifecycle-routes.md first and apply these differences within the selected
complete route. See shop-lifecycle.md for automatic Core onboarding and necessary
Full KYC; this table does not define a country-specific KYC exemption list.

## Markets and capability modes

| Market | Core local | Core cross-border | Full local | Full cross-border |
| --- | --- | --- | --- | --- |
| ID, BR | Supported | Unsupported | Supported | Unsupported |
| US, GB, BE, DE, ES, FR, IE, IT, NL, PL, AT, CZ, GR, HU, PT, MY, PH, SG, TH, VN, JP, MX | Supported | Supported | Supported | Unsupported |

"Supported" does not mean the current account is permitted to create a shop.
Core does not require actual basic Business/KYC materials, but does not waive
Partner market qualification. Full completes actual onboarding by market.
Do not turn a particular GB/US generation failure into a permanent regional ban.

## Special creation-direction branches

| Scenario | Selection and execution |
| --- | --- |
| Ordinary local | Entity location fixed to the market; a new Core Seller selects Individual/Business; Full hides this field |
| Ordinary cross-border | Select the entity from actual base-region candidates; Business is fixed, and a new Seller selects an immutable first-level product category |
| GB entity → AT/BE/CZ/DE/ES/FR/GR/HU/IT/NL/PL/PT | Core cross-border; associate a local Shop, query batch targets and use batch even for one market; **IE excluded** |
| BE/DE/ES/FR/IE/IT/NL/PL entity → GB | Associate a local Shop and create for one market; do not extend to all EU entities |
| US entity → MX | Associate a US local Shop; include `US_SHIPPING` according to the current creation workflow |
| Reuse EU local Seller | Inherit and lock its Individual/Business type; do not change the existing entity type |
| US TTP with Partner registered in CN/HK | Core local permits only Business; this does not mean all US shops require Business |

Query associated candidates using the target country, `seller_type=2`, current
mode, entity region and `list_type=2`. Select their `shop_id`. If a reusable
cross-border Seller is returned and selectable among Global Seller candidates,
reuse and lock it. Otherwise create a new Seller; do not use the associated
shop's Local Seller ID.

UK → EU target-market queries use `base_region_code`, `seller_type=1`,
`account_type=2` and `associated_shop_id`. Workflow
`--target-region-codes '[276,250]'` adds returned allowed countries to the current
target; deduplicate and submit as a batch. These numbers are not an arbitrary
list of countries where creation is allowed.

## Onboarding and account-region differences

| Situation | Recovery and completion assessment |
| --- | --- |
| US Full product publication | Complete applicable tax information in Seller Center; known page `/settle/tax-staged`. Completed onboarding does not establish completed tax setup |
| GB Full payouts | Official guidance requires applicable tax materials; use the account's actual tax entry, not the US path |
| ID / Tokopedia | Read binding state and seller/buyer details separately. `bind_toko_status`: 0 Default, 1 Pending, 2 Finish; `toko_account_binded`: 1 unbound, 2 bound. Do not mix these enums |
| Full Official / Buyer | Two distinct new TikTok accounts; binding permanently converts them to test accounts and unbinding does not restore them. Reuse explicit authorization or obtain confirmation before binding |
| Binding failure/product not found/checkout unavailable | Check account/shop region, device/network requirements, publication state, selected Buyer and payment method separately; symptoms provide diagnostic directions only |

The CLI declares `sandbox shop toko detail/bind`,
`sandbox buyer list/bind/unbind` and TikTok QR get/check capabilities.
Read installed help and current state first; do not universally claim the CLI
does not support binding. The user performs QR scanning and external personal
confirmation. Do not read out or paste sensitive fields such as passwords.
For Tokopedia Pending, wait and read back without binding again; after Finish,
verify the specific shop.

## Routing is a separate dimension

PC sandbox entries select US/EU (including GB)/Global by target market.
Seller Center domains depend on Local/cross-border, entity location and UK-EU
interoperability. Business APIs use their declared market-discovery routing;
OAuth account sites follow actual account facts. See
[page-handoff.md](page-handoff.md) for specific links, one-time login and resumption.
