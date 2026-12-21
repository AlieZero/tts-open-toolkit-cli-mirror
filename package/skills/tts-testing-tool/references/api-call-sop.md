# From a Business Goal to One API Call

First identify the business object to query/change and whether the user intends an
actual call. Do not execute when providing guidance only. When validation is
prohibited, do not try CLI/API/help commands. The commands below define the workflow
contract, not an automatic execution checklist. Discover capabilities in the
installed CLI; documented workflows do not establish execution or permissions.

## 1. Reuse Identity and Select an API

Read local `auth status --json` first and reuse the current account. Retrieve the
required API, App and shop through interfaces rather than asking the user for
states or IDs the tools can read. If Access Token has expired, let the required
protected read trigger Refresh Token first. Delegate OAuth guidance to
`tts-open-toolkit` only when credentials cannot be recovered. Diagnose ordinary
refresh errors before reauthorization. PC browser login, Toolkit OAuth and merchant
business authorization are separate. Toolkit refresh does not replace merchant
authorization or session credential preparation. Market does not identify the
account's business region.

```bash
tts_open_toolkit testing-tool api list --keyword "business keyword" --json
tts_open_toolkit testing-tool api get API_ID --api-version YYYYMM --json
tts_open_toolkit testing-tool app list --api-id API_ID --api-version YYYYMM --json
```

If the API is unknown, start with GetDeveloperAPIs. With an actual API ID, go
directly through ListAPIVersions → GetAPIDetails, then GetAPIAPPs(Method/path)
before calling. If api-version is omitted, read the actual list and recommend the
latest valid YYYYMM; explicitly pin the selection. Retain an existing valid version.
Select an App with is_available=true for each API. App publication, catalog
availability and platform-example availability do not establish App permission.
Verify parameters, enums and business conditions against OAS for the same API/version
and applicable knowledge.

The API catalog is grouped by permission package, so one API may appear multiple
times. The CLI merges API IDs into one candidate and retains all membership in
packages. api get/app list continue by ID without requiring a single returned row.
Catalog availability does not replace the selected App's permissions. Apps are also
merged by Key; duplicate row counts do not imply ambiguity. Authorization links
omit pkgId because the frontend supports selection by apiId. Page hints need only
ID and optional version format, without extra catalog/App permission reads.
Catalog unavailability does not block detail reads. If an App read fails, retain
the details and mark eligibility unknown.

## 2. Select Authorization by Goal

| Goal | Capability | Next step |
| --- | --- | --- |
| Call a business API with an existing sandbox shop | Default quick; the current Partner internally issues a temporary Token. | Select current-site objects from actual market/shop results and create/reuse a session. |
| Official shop or testing merchant login confirmation | The merchant confirms on the official OAuth page. | Use authorization open or a standard session; private credential import is still required after the page flow. |
| Platform example | Page-only, with platform_app_available=true and explicit selection. | Open the tool page; it does not replace the user App/shop. |

### Sandbox quick

```bash
tts_open_toolkit testing-tool market list --app-key APP_KEY --json
tts_open_toolkit testing-tool shop list --app-key APP_KEY --target-market SG --json
tts_open_toolkit testing-tool session create --app-key APP_KEY --shop-id SHOP_ID --target-market SG --mode quick --dry-run --json
tts_open_toolkit testing-tool session create --app-key APP_KEY --shop-id SHOP_ID --target-market SG --mode quick --yes --json
tts_open_toolkit testing-tool session get SESSION_ID --json
tts_open_toolkit testing-tool session create --session SESSION_ID --yes --json
```

market/shop reuse ListAPITestSandboxShops and deduplicate by site+region_code.
shop list can list all shops without a market argument. Markets describe the
distribution of existing shops, not creation eligibility. Display country names,
current-site indicators and valid/expired/unknown counts separately. Do not select
expired shops or treat unknown status as evidence of validity. Delegate new-shop
creation to the sandbox module; directly reuse an existing valid object.

Prepare sandbox products/orders for the target action using `sandbox-order-lifecycle`;
delegate shop creation/onboarding to `tts-sandbox`. Reading existing orders does not
require a new product. API calls do not require a Buyer Test account or standard
authorization by default. If product lists have no Active field or shipping-info
has no sales-warehouse field, retain unknown status; a nonempty list does not prove
readiness. After creation, use the returned ID to verify the same shop/order and
actual state. Only an exact single-ID query requires total=1. For a failed or
unknown call, inspect logs and business results first; do not replay the request.

For cross-site work, select the PC page and OAuth source from returned site, not the
market. Add `--api-id ID --api-version YYYYMM` to retain API/package/version.
Links also carry appKey, sandboxMarket and sandboxAuth=1. After switching sources,
reread actual objects and permissions.

Creation chain: match shop → persist a private issuance attempt →
AuthorizeAPITestSandboxShop → validate fields/ownership/absolute expiry →
save Token safely → GetShopCipher → credentials_ready.
When the same-source list has verified Shop/market/site, shop.site=UNKNOWN(0) or an
absent site in the issuance response is not an explicit cross-site conflict.
Still reject an explicitly different site. site=0 comes from the IDL UNKNOWN enum;
UNKNOWN cannot establish ownership of an unverified shop.

Reuse an unexpired session for the same objects. Recovery automatically retains
App/Shop/market/mode and still rejects explicit conflicts. When cipher fails but
Token is valid, retrieve only cipher; do not reread the shop list or issue again.
Duplicate Shop/site/market rows identify the same object. Expiry uses Unix seconds;
an ISO display is not a prerequisite. Only the CLI consumes actual Token/cipher
values. The Agent must not read .credentials files or browser storage.
For missing, expired, invalid or unconfirmed issuance, prepare in the same session
and retain the old attempt history. Do not request confirmation again for already
authorized preparation/sandbox calls. Use new-session only when deliberately
requesting independent context.

### Official Merchant

```bash
tts_open_toolkit testing-tool authorization open --app-key APP_KEY --api-id API_ID --api-version YYYYMM --dry-run --json
tts_open_toolkit testing-tool authorization open --app-key APP_KEY --api-id API_ID --api-version YYYYMM --yes --json
```

Official flow: internal GetPCSign →
`https://auth.tiktok-shops.com/oauth/shop_redirect` → merchant login/confirmation →
the corresponding PC `/dev/api-testing-tool` → page GetPCAccessToken → GetShopCipher.
The URL contains App, internal pc_sign, a fixed PC redirect and API/package/version.
Do not print the signature or full signed URL, or accept arbitrary authorization
origin/redirect. `--no-open` and dry-run only preview; they do not obtain GetPCSign.
Explicit PPE Header stays on Toolkit HTTP calls. Only the production merchant
authorization page is supported.

To save waiting CLI context, use standard instead of a standalone open:

```bash
tts_open_toolkit testing-tool session create --mode standard --app-key APP_KEY --api-id API_ID --api-version YYYYMM --yes --json
tts_open_toolkit testing-tool session create --session SESSION_ID --shop-id SHOP_ID --target-market MARKET --credentials-file PRIVATE_FILE --yes --json
```

Shop/market may be unknown initially; at import, obtain them from the actual
merchant confirmation result. See [session-and-call.md](session-and-call.md) for
the private-file contract. The PC page redirect has no CLI callback contract, so
page success still leaves awaiting_authorization. The CLI becomes ready only after
matching credentials are imported. Import does not prove backend permission;
judge call results separately. Token ownership is AppKey+SellerID and cipher
ownership is AppKey+ShopID. The current session implements neither general Seller
credentials nor cross-shop reuse.

## 3. Prepare and Pin the Request

Build request.json from current API details and matching OAS:
`{"path_params":{},"query":{},"body":{}}`. Fill business fields; do not put Token,
cipher, sign, App, version or transport Header in top-level Query/Path as overrides.
Do not guess the location of fields such as page_size. Allow extension fields
backed by real business evidence. Mark unknown/conditional types as gaps and pass
them through. Body/nested fields are not rejected because of names such as
password/secret; public output remains redacted.

```bash
tts_open_toolkit testing-tool call --api-id API_ID --api-version YYYYMM --request-file request.json --dry-run --json
```

Preview chain: read API/version and optional session metadata → check supplied
business inputs → common-parameter placeholders → redacted plan and
prerequisites/validation gaps. Neither session nor Token is required;
app-key/shop-id/target-market are optional. Do not read credentials or check App
execution eligibility. List missing required inputs without interrupting the
preview. A preview does not prove readiness. dry-run does not issue, export or call
the target API. Explain API, version, App, Shop, market, parameter sources and side
effects individually. Current target-risk information is incomplete: treat it as
unknown and do not infer an absence of side effects from HTTP GET.

## 4. Execute Once With Authorization and Report Results

Only after the user authorizes this API, object and request, replace the previous
dry-run with yes:

```bash
tts_open_toolkit testing-tool call --api-id API_ID --api-version YYYYMM --session SESSION_ID --request-file request.json --yes --json
```

Execution chain: verify ready session/valid Token and App eligibility for this API →
check required fields/known types → inject common parameters internally → InvokeAPI →
server loads App/Secret, generates timestamp/signature and calls the gateway →
return target dataJson. Do not also run GetRequestDemo in parallel. Handle examples
separately with example. Do not replay the business API after a failure. Secret is
not returned to the Agent.

Explain execution, tool_result and api_result separately. Tool HTTP/business
code/LogID are separate from target code/message/request_id. Target HTTP
status/response headers are currently unknown; without a business code, the result
is unknown. HTTP200 is not proof of business success.

## 5. Recover by Stage

| State/stage | Allowed action |
| --- | --- |
| preparing | Finish incomplete preparation; this state does not prove issuance. |
| issuance_pending | Retain the original attempt and continue authorized preparation in the same session; issue at most once per preparation. |
| authorization_invalid | Diagnose reason/field. Do not call with this Token; prepare again in the same session. |
| credentials_unavailable | Distinguish missing/empty/permissions/link/ownership problems. The CLI repairs safe permissions; prepare missing credentials in the same session. Do not overwrite conflicts/non-CLI files. |
| pending_cipher | Retrieve cipher with a valid Token. If expired, prepare again in the same session. |
| shop_list failure | Report tool_request_failed. Investigate the tool interface with safe HTTP/code/Request ID; this is not a local storage failure. |
| cipher not login | Retain valid Token and investigate backend authentication by LogID. Do not repeatedly issue or infer that the OAuth account logged out. |
| credentials_ready | Preview the existing request, then call under existing authorization. |
| expired | Continue authorized preparation in the same session and retain history; standard can import replacement credentials. |
| awaiting_authorization | Obtain merchant confirmation and private import. Do not assume page success makes the CLI ready. |
| invoke failure/unknown | Investigate logs and knowledge with the corresponding LogID or API Request ID. Do not automatically replay. |
| example export failure | Correct the private output file; do not call the API or issue Token again. |

On failure, invoke tts-knowledge-search with stage, redacted reason/field and
necessary context; delegate logs to tts-log-diagnose. Mark unavailable failure
reasons for old fields as unknown. Do not assume access_token_expire_in is TTL:
upstream source proves it is absolute Unix seconds. session get reads only metadata
and file attributes; it does not read Token or change permissions. A preview does
not require credential recovery first.

## Pinned Frontend Source

`i18n_ecom_fe/partner-monorepo@092944303bcf7eb6fd53661aaee3629f1fd28f79`:
APITestingTool/authorization.ts, components/commonParamsForm/index.tsx,
components/authorizationModal/index.tsx, index.tsx and
apps/partner_center/compliance/row.ts.
The sole HTTP contract remains src/api/testing-tool.json.
Do not add a second HTTP definition for market aggregation.
