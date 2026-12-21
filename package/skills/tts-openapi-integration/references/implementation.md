# OpenAPI Implementation and Configuration Sources

Prefix candidate CLI commands with `tts_open_toolkit` and use the installed
version's help. Protocol references belong to the sibling `tts-openapi-guide`.
If it is not installed, obtain the actual references or read official
documentation; do not duplicate the entire API catalog. The task breakdown
below is engineering advice.

## Information Sources and Configuration

| Information | Source | Configuration/usage location |
| --- | --- | --- |
| method, path, version, parameters and response | Candidates in `tts-openapi-guide/references/oas/index.json` and the corresponding `paths/<module>.json`; verify the applicable version against current official docv2. | Client operation definitions and business DTOs; establish a contract per API. |
| API host and regional applicability | Selected contract's `servers` and current official region/site guidance. | Backend HTTP client. Do not use the Partner Center or Toolkit management API host as the OpenAPI host. |
| App Key | `app settings get --app-key KEY` -> `GET /api/v1/open/app/detail`, field `data.key`; reuse existing App details. | App configuration and the request location required by the API. |
| App Secret | `data.secret` in the same details; existing `GET /api/v1/app/detail` uses `data.app_basic_info.app_secret`. Obtain through a controlled program or reuse valid configuration. | Protected storage owned by App; use internally for signing. |
| API scope (permission package) | Filter `app scope search --app-key KEY` by API name; `authorization open-api list --pkg-id ID --app-key KEY` lists package APIs. | Partner Center App API permissions; select using the actual API/package mapping. |
| Package type, application and enablement status | Package fields `package_meta_info.package_type`, `status` and `need_apply_scope` returned by search. | Apply for/enable App permission packages when required. Client code cannot grant them itself. |
| Merchant access_token, scope and expiry | Protected Token result from `tts-merchant-authorization`, sourced from official merchant Token APIs/authorization information. | Resolve by AppKey + SellerID; additionally isolate tenant, source, environment and authorization batch. |
| Seller, Shop and shop_cipher | Actual authorization bindings and applicable Get Authorized Shops; bundled candidate `GET /authorization/202309/shops` returns `data.shops[].id`, `cipher` and `region`. | Store cipher by AppKey + ShopID; verify the selected Shop's authorization relationship before calling. |
| Request locations for access_token and cipher | Selected API's `parameters`/authentication contract; for example, candidate Get Authorized Shops requires header `x-tts-access-token`. | Inject per operation's actual contract, not universally into a Bearer header or body. |
| timestamp, sign and canonicalization rules | Selected operation's schema plus current official signing documentation/verified SDK. | Request construction layer; verify units, ordering, excluded fields, how path/body participate and encoding. |
| Business parameters and IDs | Project business inputs, corresponding preceding API responses and the current contract. | Business methods. Do not fabricate order/product/warehouse IDs or use documentation examples as real objects. |
| IP allowlist, if applicable | `app ip-allow-list get --app-key KEY` and current call contract/business rules. | App IP configuration; candidate save command is `app ip-allow-list save`. Use actual egress addresses, not guesses. |
| Errors, rate limits and request_id | Selected API's official error/rate-limit guidance and actual safe responses; use `tts-log-diagnose` for existing calls. | Error classification, configurable backoff and request location. A real error is not necessarily a client defect. |

Common protocol fields are only candidate checks for the selected API.
APIs for other principals, such as Partner/Creator, must use their own
authorized assets and credential contracts, not Seller Token/Shop cipher.
Do not add `shop_cipher` to an API that does not have it.

## App Permission Configuration

1. Read current App permission packages and verify their APIs against the
   target API. Do not assume one package per API. `authorization open-api list`
   maps to `GET /api/v1/open/authorization/open_api/list`, with `pkg_id` and `app_key`.
2. App search maps to `POST /api/v1/open/authorization/auth_pkg/search`.
   Public packages usually do not require an application. For Custom,
   `need_apply_scope: true` means an application is currently required.
   Do not reapply for approved or disabled Custom packages. Search merges
   Disabled into NoPermission; NoPermission alone does not establish that
   an application is needed.
3. When an application is required, delegate to `tts-app-manage` using
   `app scope apply`, which maps to
   `POST /api/v1/open/authorization/auth_pkg/apply`. Submit actual reasons and
   materials. To enable permissions, use `app scope switch`, mapping to
   `POST /api/v1/open/authorization/auth_pkg/switch/change`; flags/status follow
   the current contract. For CAPTCHA or forms the current CLI cannot handle,
   use the actual App page; do not submit repeatedly in a loop.
4. Reuse existing authorization for changes to the specific App. Follow the
   command's actual confirmation contract, execute and read back.
   Record application success, approval, enablement, merchant-granted scope
   and target API callability separately. Do not perform writes to probe
   permissions or stop client coding because permissions are missing.

Changing only this system's configuration does not change App permissions.
App Secret, Redirect URL and Webhook URL/subscriptions have separate
configuration. Delegate missing merchant authorization to the authorization
module and event needs to `tts-webhook-integration`. Implementing a read-only
API does not require integrating every module.

## Project Implementation Tasks

1. **API contract table.** For each business capability, list method/path/version,
   official source, App package, principal type, required prerequisites and
   request/response. Compare versions for the same capability and applicability.
   A higher-numbered path with different functionality is not an upgrade.
   Retrieve current official references when protocol details are missing.
2. **Credential resolution.** Reuse a unified backend entry. Select credentials
   using the current tenant, App, merchant/asset and actual authorization
   bindings; for shop calls, additionally check Shop/cipher. Check actual
   expiry in advance and delegate refresh to the authorization module. Models,
   browsers and visible configuration examples receive only references/status.
   Existing `app detail`/`app settings get` saves returned Secret internally;
   the Agent sees only redacted details and `credential`. Do not add a retrieval
   command. Explicit `--env-file .env --yes` on the existing detail command
   provides private configuration; the Agent does not read the file. Local
   storage does not prove online validity. If an older package lacks handling,
   address the version/backend capability gap. Do not default to page copying
   or treat completed source code as an installed runtime.
3. **Request construction and signing.** Prefer an SDK currently confirmed as
   applicable by official sources. For a custom implementation, use the
   current signing contract as the single implementation source. Define path,
   query, body, Content-Type and field exclusions. Serialize according to
   the contract and sign the content actually sent; do not subsequently change
   participating fields or bytes. Handle uploads/multipart by their own rules.
   Webhook's `app_key + rawBody` signature verification formula does not replace
   OpenAPI request signing.
4. **HTTP and responses.** Configure a trusted base URL, timeouts, cancellation
   and rate-limit policy in the unified client. Parse HTTP status, business
   code, data, message and request_id per operation contract. HTTP 200 does
   not necessarily mean business success. Preserve accurate response field
   types and handle large integer IDs losslessly according to the contract;
   do not convert them to JS Number without assessing safety.
5. **Business methods.** Wrap operations in existing project services/modules
   and connect actual business entry points. Obtain pagination cursors, filters,
   time ranges and batch limits from the corresponding contracts. Do not
   invent generic page_size or cursor fields. Save safe results and
   synchronization progress according to business needs.
6. **Recovery and idempotency.** Distinguish credential expiry, permission/market
   denial, parameter errors, rate limits, network failures and unknown results.
   Follow official constraints and project configuration for backoff; HTTP
   method alone does not establish retryability. Use platform-supported
   idempotency fields or project business keys for writes. After a write
   timeout, verify results through available queries before choosing recovery;
   do not automatically repeat payments or creation.
7. **Observability.** Record operations, versions, duration, business status and
   request_id that may be disclosed. Redact response/error/request logs at the
   output boundary. Use `tts-log-diagnose` to locate existing requests. Do not
   send Token, signing input strings or sensitive parameters to models/telemetry.

## Final Delivery

Deliver readable API and source/configuration tables, client and business
implementation paths, configuration tasks and execution gaps. State the
separate evidence for local code, actual App configuration and successful
business calls. Run corresponding verification/integration testing only with
user permission. Testing Tool may be used for an authorized one-off request;
its server-side signing does not prove this application's client signing is
correct. This Skill does not automatically apply for permissions, rotate
Secret or publish applications.
