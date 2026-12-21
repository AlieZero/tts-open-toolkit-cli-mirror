# Creation workflow and forms

See [sources.md](sources.md) for sources and capability boundaries. If the user only asks
about the workflow, explain it without creating automatically. For actual
processing, first reuse the market, chosen method and existing objects.
If no method is selected, use a compact table to explain actual local CLI and
original page capabilities with complete entry links. Reuse the selected method;
hand over only currently unsupported steps to the page, then resume the original object.

## Entry conditions

| Entry | Observed conditions | Handling |
| --- | --- | --- |
| Current `sandbox seller create` | Matching market V2/SellerType `is_cert_approved=true`, `service_created_num>0`, mode support and available quota | service count counts API services; read the exact item, not a substitute market |
| Frontend guide initial entry | `isEmptyServiceWithApi` or failed target-market qualification disables creation | The page may still require an App; do not promise creation without one |
| Frontend management page and creation dialog | Management button checks qualification/quota; dialog's `noService` disabling logic is commented out | Use the actual entry and current metadata; do not extend this to all pages |
| Official Full guide | No API App needs to be created before Full creation | Explain differences from CLI/guide and actual blockers; verify on the original page without bypassing permissions |

Subsequent Full API integration testing still requires the relevant App,
permissions and credentials. Assess shop creation separately from API testing.
Do not reapply new-shop prerequisites to an existing valid shop.

## Present every form field

Present fields as a list, one entry per field: field name, required/optional/fixed
status, input method and all actual options, current value and limits.
The table below contains internal field rules only. Read actual candidates from
the current schema/metadata; explicitly label unknowns. These summaries are not
a complete list of dynamic candidates.

| Field | Requirement, options and input rules |
| --- | --- |
| Test market | Required; show actual markets and qualifications available to this account, without inferring them from the login domain |
| Function mode | Required; Core=2 (simulated API scenarios), Full=1 (actual buyer flow); show only modes supported by the market |
| Shop Type | Required; Local=2, Cross-border=1; Full cross-border is unsupported |
| Account name | Required text; frontend maximum 60 characters, CLI checks duplicate names; query existing names first |
| Entity location | Fixed to the shop market for Local; for cross-border, read `sandbox seller base-region list`; do not default to CN |
| Seller | For new creation, omit `seller_id`; reuse only valid current `list_type=1` candidates. `isCreatedShop=false` is not selectable; `9991999` is a UI sentinel |
| Onboarding Type | New Core Local selects Individual=1 / Business=2; cross-border fixes Business; reused EU Local locks the existing type; see regional rules for the US TTP exception |
| Full Local entity type | Hidden by the frontend; current CLI still requires an explicit type for new Local. Do not guess for the user; use the page if no applicable value can be obtained |
| First-level product category | Required for a new cross-border Seller and immutable after creation; use current product-category candidates, not developer qualification categories; do not reselect for a reused Seller |
| Associated local shop | Required only for specific directions such as UK-EU and Europe/US/Mexico scenarios; select the Shop ID returned by `list_type=2`, not Seller ID |
| Batch target markets | For UK entity → specified EU direction, select actual returned targets; multiple selections allowed, and even one target uses batch creation |

## Query, preview, create and read back

1. Discover `sandbox metadata get`, `sandbox account list/detail`,
   `sandbox seller create`, `sandbox seller batch target-market list` and
   `sandbox seller batch create` in installed help. Use the actual schema for
   numeric CountryCode.
2. Check V2/SellerType qualification, API services and mode for the selected market.
   Check total and activation quotas, including `max_active_shop_num`, without
   mixing them. Check duplicate names; if one exists, read details and recover it.
3. Query entity regions and Seller candidates; use [regional rules](regional-rules.md)
   for association directions. For EU Local, determine the reuse type with
   `sandbox seller eu-country check`.
4. If supported, `sandbox seller create --dry-run` performs only a read preview.
   Complete missing form fields first; submit once according to help only when
   intent is clear and authorization covers the action.
5. Check top-level and per-item results for both single and batch creation;
   an overall nonzero result can include partial success. Missing targets remain
   unknown; do not resend the entire batch.
6. Query the exact account name in the same market, then read detail using the
   returned Seller ID to obtain `shop_info.shop_id`. Follow
   [shop-lifecycle.md](shop-lifecycle.md) for activation/onboarding.
   Successful creation, activation, onboarding and merchant authorization are
   four different facts.

After creation, resume the [complete route](lifecycle-routes.md): Core normally
waits for automatic onboarding and readback; Full assesses KYC from actual state
and uses ticket login to onboarding when needed. Once the shop is ready, complete
tax, logistics, test accounts or credentials according to region and goal.
Do not tell every mode indiscriminately to "complete onboarding".

Use the same `--target-market`, profile/config and authorized Header for query,
preview, creation and readback. Separate numeric country codes from entity
country. Ordinary calls resolve service domains through market discovery;
do not copy a historical SG `--api-base-url`. Retain an explicit user development
entry separately. For `RegionCode is nil`, inspect actual request fields first;
`--target-market` does not guarantee missing fields are populated.

On failure, explain the specific stage, safe error information and next action;
search `tts-knowledge-search`. Do not generalize one shop error into a country
ban or stop other available preparation because one market awaits review.
