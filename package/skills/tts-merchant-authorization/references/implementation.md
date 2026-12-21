# Merchant Authorization Implementation and Configuration Sources

Resolve relative paths from the Skill containing this file. If a sibling
Skill's references are not installed, use the installed Toolkit capabilities
to obtain the required information or read official documentation. Do not
invent local files. Prefix candidate commands with `tts_open_toolkit` and
confirm them against the installed version's help before use.
When the user prohibits testing, do not run previews, trial calls or verification.

## Information Sources and Configuration

| Information | Source/field | Configuration or storage location | Code usage |
| --- | --- | --- | --- |
| App Key | Selected App details; `app settings get --app-key KEY` maps to `GET /api/v1/open/app/detail`, field `data.key`. Partner App detail's `service_info.app_key` can locate the App. | Backend App configuration; verify ownership of the selected App. | Authorization initiation, Token exchange and request signing. |
| App Secret | Prefer protected configuration or existing details. If missing, a controlled program reads `data.secret` from the same details. Existing `GET /api/v1/app/detail` uses `data.app_basic_info.app_secret`. | Protected credential storage keyed by App. | Use for Token exchange and signing where required by the current protocol. |
| Redirect URL | `data.redirect_url` in the same App settings details. | Partner Center App authorization redirect settings; candidate `app settings update` maps to `POST /api/v1/open/app/update`, fields `key` and `redirect_url`. | Return the merchant to this application's backend authorization callback after confirmation. |
| Merchant authorization page/link and authorization parameters | Current official Seller authorization guide. Obtain the corresponding App page through `tts-app-manage`/`tts-page-cli-guide` when an App entry is needed. | Application authorization initiation module; configure site, App and parameters according to the selected contract. | Direct the merchant to the platform authorization page; do not guess host, scope or callback parameters. |
| API scopes (permission packages) and enablement status | `app scope search --app-key KEY`; use `authorization open-api list --pkg-id ID --app-key KEY` for APIs within a package. | App API permissions; delegate application/enablement to `tts-app-manage` when needed. | Determine the business permissions this App requests. Enablement does not mean the merchant has granted them. |
| Merchant-confirmed authorization scope | Official authorization/Token contract and actual authorization information; query existing records through `tts-authorization-manage`. | This system's authorization batch and scope records. | Check coverage for the specific merchant, shop and operation. Do not infer merchant scope from the App permission table. |
| Authorization code, errors and returned parameters | Platform callback to the configured Redirect URL; field names, requiredness and validity follow the current official protocol. | Consume within the short-lived flow; do not put them in logs or long-term credential storage. | Validate the callback and exchange the code for Token once. |
| state | If the official authorization contract supports returning state, generate and validate a cryptographically random value in this application. | Short-lived server-side authorization session bound to the current user/tenant, App, site and intended return location. | Prevent cross-tenant or forged callbacks. An arbitrarily modifiable tenant ID is not validation. |
| access_token, refresh_token and expiry information | Actual response from the official merchant Token acquisition/refresh API. | Protected storage owned by AppKey + SellerID; additionally isolate tenant, source, environment, credential type and authorization batch. | OpenAPI calls and refresh; expiry fields and units follow the actual contract. |
| SellerID | Seller identifier whose semantics are verified in Token/authorization/identity information. Do not identify an arbitrary `open_id` as SellerID from its name. | Authorized principal record. | Token ownership and merchant association. |
| ShopID, shop_cipher and shop market | Currently applicable Get Authorized Shops; bundled candidate `GET /authorization/202309/shops` returns `data.shops[].id`, `cipher`, `region` and `seller_type`. | ShopID binding records; store cipher under AppKey + ShopID in protected storage. | Specify an authorized shop. ShopID does not replace SellerID; do not decrypt cipher. |
| Revocation/expiry events | Current official event contract; use `tts-webhook-integration` to obtain App-subscribable events and integrate them. | Event handling and this system's authorization state. | Invalidate credentials within the event's actual scope, suspend dependent calls and guide reauthorization. |

A candidate source for merchant authorization guidance is the
[Seller authorization guide](https://partner.tiktokshop.com/docv2/page/678e3a344ddec3030b238fa0)
referenced by the bundled Get Authorized Shops description. Read its current
body before implementation. Do not treat Token paths in historical FAQs as
the current contract.

Use existing `app detail`/`app settings get` directly. Detail handling saves the
returned Secret internally; the Agent sees only redacted results and
`credential`. Explicitly adding `--env-file .env --yes` to the existing detail
command can merge private application configuration; the Agent does not read
the file. Keep the online lifecycle unknown and do not add a Secret retrieval
command. If an older runtime lacks controlled handling, record the version gap
and continue with an authorized update, a controlled backend and code
preparation. Do not request plaintext in chat or visible commands, and do not
default to page copying. Secret create/list/revoke are disabled in this
version; lifecycle/history absent from details remains unknown.

## Establish the Authorization Contract First

Record the following contracts through `tts-openapi-guide` and official
documentation before writing the protocol adapter:

| Contract | Required information |
| --- | --- |
| Initiation and callback | Applicable site's authorization page, App parameters, state support, Redirect URL matching rules, success/denial fields, code validity and single-use semantics. |
| Token acquisition | Actual host, method, path, parameter locations, authentication/signing method, success/error structures, authorized principal and scope fields. |
| Token refresh | Actual endpoint, refresh parameters, both Tokens' lifecycles, whether rotation occurs, expiry/revocation errors and recovery from unknown results. |
| Shop association | Currently applicable Get Authorized Shops version, Token principal, returned shop fields and whether pagination is needed. |
| Lifecycle | Authorization expiry versus Token expiry, revocation scope and rules for whether reauthorization replaces existing authorization. |

Record unavailable protocol details as specific gaps, use knowledge retrieval
to fill them, and continue independent storage and routing implementation.
Do not substitute Toolkit `auth login`, OAuth callbacks or the Testing Tool
session protocol for merchant Token exchange.

## Project Implementation Tasks

The following is engineering advice. Reuse the project's route names, table
names and configuration keys; do not present them as platform APIs.

1. **Configuration and ownership.** Reuse backend App configuration and protected
   storage. Create four record types: App, authorized principal, shop binding
   and short-lived authorization flow. Token records include type, actual
   expiry time, scope, authorization batch and version. Shop records include
   verified Seller association and market. If Seller semantics remain unclear,
   keep the state not ready; do not fabricate cross-shop reuse.
2. **Authorization initiation.** Create a short-lived flow at this application's
   authenticated entry. Bind user/tenant, App, site and safe return location
   server-side. Generate the authorization link using the verified contract.
   If state is supported, use an unpredictable, time-limited, single-use
   validation value. Do not let arbitrary App/tenant values from a callback
   determine credential ownership. If the contract lacks suitable protection,
   first establish an officially supported correlation method.
3. **Callback and Token exchange.** Handle success, denial, missing fields,
   expiry and duplicate callbacks in the backend route for the actual Redirect
   URL. Atomically claim the same short-lived flow to prevent duplicate
   exchanges. The controlled backend uses Secret to call the official Token
   API. Error pages show only safe reasons. If code exchange times out with an
   unknown result, follow official recovery; do not blindly reuse a single-use code.
4. **Protected storage.** Consume and save Token before responding to the
   Agent/browser. Mark ready only after verifying App, Seller and scope. A
   credential storage failure does not establish connection success; retain a
   recoverable, safe state. The browser receives only authorization progress
   and shop information it is allowed to see.
5. **Shop discovery and binding.** Call the applicable Get Authorized Shops with
   the newly obtained Token for the corresponding merchant. Create bindings
   from actual fields such as `id`, `cipher` and `region`. Do not automatically
   select the first array item as the business shop. With multiple candidates,
   use the user's existing selection or business intent. Whether multiple
   Shops for one Seller are usable depends on the actual authorization relationship.
6. **Refresh.** Check actual expiry information before a request and use the
   project's configured advance interval. Use mutual exclusion/version
   comparison by credential ownership to prevent concurrent refreshes from
   overwriting each other. If the protocol rotates refresh_token, atomically
   save the returned new credentials. Distinguish temporary failure, expiry,
   revocation and unknown results. Do not refresh indefinitely or automatically
   replay business write requests that have already been sent.
7. **Revocation and reauthorization.** Consume verified revocation/expiry events
   and official errors. Update authorization state within the actual scope,
   clear/disable invalid credentials and suspend dependent operations. Keep
   audits free of secrets. Resume after successful new authorization and scope
   verification. Do not revoke the entire Seller automatically because one
   shop's authorization becomes invalid.

## Configuration and Delivery Status

Implement a deployable callback first, then delegate its specific address to
`tts-app-manage` for App settings configuration. Read current App values,
explain the impact, use the actual write contract and read back after saving.
Configure Redirect URL and Webhook URL separately; even with a shared domain,
their request-handling contracts differ. Reuse App management guidance for
permission packages' Public/Custom types, `need_apply_scope` and enablement
rules. Do not require every package to be applied for first.

Deliver the input/configuration table, code files, implemented authorization,
refresh and invalidation flows, and precise pending tasks. At minimum,
distinguish callback implemented, Redirect URL configured, merchant confirmed,
Token stored, shops bound and actual integration testing passed. Test only
with user permission. Do not mark unexecuted checks passed, modify the user's
App or publish on their behalf.
