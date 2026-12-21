---
name: tts-testing-tool
description: Guide API calls, sandbox markets and merchant authorization through testing-tool. Use for API Testing Tool or OpenAPI Proxy tasks. Do not use for automatic validation or sandbox order simulation.
---

# TTS Testing Tool

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover locally, proactively prepare Toolkit OAuth for protected operations,
then resume the same API/session. Merchant consent remains a separate human
step; missing Toolkit OAuth does not justify switching to the testing page.

## Current Status

Use the testing-tool catalog, details, App/Shop/market candidates, direct official
authorization, private sessions, call, example and page entry points supported by
the installed CLI. Check capabilities through the shared discovery workflow;
command availability does not prove authorization or successful execution.
Do not install or upgrade automatically. Respect any current user restriction
on validation or command execution.

The three old app api-test commands have no aliases. All 16 HTTP contracts are
consolidated in the testing-tool catalog. quick reuses the same issuance/cipher
workflow, saves the attempt state before issuance and diagnoses failures by
stage/reason/field. Preparing again in the same session can reuse credentials or
prepare temporary credentials once more. standard directly opens the official
authorization page or imports matching private credentials into the same session.

`openapi proxy` is temporarily disabled: there is no complete evidence that real upstream broker authentication and
gateway forwarding are usable. Do not try to start it, bypass the restriction by
changing parameters or present it as an available compatibility entry point.
testing-tool proxy start is registered as disabled and must remain disabled until
the recovery conditions are met. A disabled entry does not prove an online failure.
Judge the installed CLI by its actual capability status.

## Tool HTTP Routing

The 16 Testing Tool HTTP interfaces use the frontend's shared default origin.
Request `GET /api/v1/common/region_domain?space=1` from the OAuth source and use the
first trusted `global_seller_domain.domain[0]`. Reuse it within one operation and
rediscover it for the next command. Ordinary discovery failures or missing mappings
fall back to the source. Stop for an untrusted nonempty domain, cancellation or a
local authentication failure. Explicit, custom and BOE sources retain their original
entry point. target-market is business context only: do not select these HTTP domains
by market or automatically add oec_region. OAuth configuration, session ownership and
page URLs retain their respective sources. The backend still handles downstream
gateway service discovery for Call. GetPCSign uses the same default HTTP domain;
the official authorization page still uses the fixed production host.

## Prerequisites

For Shop authorization discovery, use `testing-tool authorized-shops list
--app-id GLOBAL_SERVICE_ID --target-market MARKET --json`. This verifies the
current Partner/App and reads all authorization pages independently of the
testing page's entry tree. Active Shop options are deduplicated by Shop ID;
expired, canceled or unknown records are not selectable. Empty, expired and
failed reads are separate outcomes. `execution_ready=false` means discovery
supplies no business Token, permissions or callable page entry. Prepare a
matching session and check the selected API before execution. The existing
`--app-key` PC-signature path remains available and conflicts with `--app-id`.
The subscription query follows its own target-market routing contract; it does
not change the 16 Testing Tool HTTP interfaces' default-origin routing.

| Item | Requirement |
| --- | --- |
| Current CLI | Discover testing-tool commands and their status in the installed CLI. Availability does not prove permission or call readiness. |
| User App | Actual calls and signed exports must verify `is_available=true` for the selected App. Detail reads, page hints and previews do not require it. |
| Target API | Read details by the actual ID/version. Do not make catalog presence or availability a prerequisite for reading. The backend still filters legacy/form-data APIs from the catalog, and details support Seller authentication. |
| App/API match | Retrieve App candidates for each API using its Method/path. Catalog availability does not prove that the selected App is available; platform-example availability does not prove that the user App has permission. |
| Shop and credentials | New quick issuance verifies a shop at the current site/market. Restoring a saved Token does not depend on the shop list. Actual calls require a matching valid business Token and cipher when the API requires it. |
| Call inputs | Actual calls must satisfy required fields and known types. Previews may lack a session or parameters and must list the gaps. Incomplete client details do not make extension fields invalid. |

Do not impose a universal extra prerequisite based on whether an App is
Public/Custom, published or still being configured. Use the current API candidates
and actual authorization policy. Use a platform example only when
`platform_app_available=true` and the user explicitly chooses it.
Platform examples are currently page-only; the CLI does not create a platform
session. Reuse an existing valid shop according to its state. For a new shop,
delegate to `tts-sandbox` to verify qualification, App and quota differences by
region/mode/entry point. Delegate products and orders to `sandbox-order-lifecycle`.
Do not apply new-shop prerequisites to every API read.

Read [prerequisites.md](references/prerequisites.md) for specific filters and
evidence. A missing availability status or a failed read means unknown;
do not infer missing approval, no App or an unregistered account.

Identify APIs by API ID. An API belonging to multiple permission packages is a
valid catalog structure, not ambiguity based on row count. Retain package membership
in packages and independently verify the selected App's availability.
Identify a Shop by ID+site+market; duplicate rows are neither ambiguous nor counted
twice. If the App query in `api get` fails, retain the details and mark eligibility
unknown; a query failure is not proof of missing permission. Details/App lists retain
optional packages information. A catalog-read failure marks it unknown without
blocking the main result.

## Core Constraints

1. Understand the business goal first, then read the current account, the selected
   API/App/shop and a valid call context. Reuse known facts. Ask only for missing
   necessary inputs or a choice among real candidates; do not automatically select
   the first API.
2. Use `testing-tool` as the canonical API Testing Tool entry point and `call` for
   business execution. Delegate ordinary App management, sandbox resources and
   Toolkit OAuth to their respective Skills without duplicating their workflows.
3. Default sandbox authorization and calls to one-click `quick`. Use `standard`
   or an authorization link only when the user explicitly wants to test the real
   merchant authorization journey. Diagnose quick failures/version gaps and
   resume quick; do not silently switch to standard. Ask only when whether the
   goal is a real merchant authorization test is unclear.
   Platform examples require explicit selection and must not replace the user App
   automatically.
4. Follow the shared sensitive-response workflow in `tts-open-toolkit`. The CLI
   consumes actual values internally; the Agent uses only sessions/references/status
   and must not read private credentials. Merchant Token ownership is AppKey+SellerID,
   cipher ownership is AppKey+ShopID and Secret ownership is App. Toolkit OAuth is
   separate. The current session stores private JSON bound to App/Shop and other
   context; it has no Seller ownership key or cross-shop reuse.
5. Without an explicit request for an actual call, provide guidance or a request
   preview only. Do not call an API merely to "see whether it works." Determine
   read/write behavior and risk from the target API contract. Writes and unknown
   risks require explicit confirmation. `--yes` covers only the selected API,
   objects and request, not other operations.
6. Existing authorization for preparation or a sandbox call includes credential
   preparation and recovery for the selected context; do not ask again. Prefer
   reusing a valid Token in the same session. For lost, expired or unconfirmed
   issuance, retain the history and prepare once more. Each preparation may issue
   at most once. Never automatically replay a business request because its result
   is unknown or example generation failed.
7. Execute only actions authorized by the current task. "Testing Tool" does not
   authorize unrelated validation. When the user prohibits builds, checks or tests,
   respect that restriction until the user explicitly restores those steps.

## Workflow

Follow the [complete API call SOP](references/api-call-sop.md) from the business goal
to one explicitly requested call. Reuse the account, API/version, App and session
first; execute only the missing steps.

| User task | Canonical command | Behavior |
| --- | --- | --- |
| Find an API and version | `testing-tool api list` / `api get` | Use actual IDs, versions, schemas and documentation sources. |
| Select an eligible App | `testing-tool app list` | Derive Method/path from the selected API and retain candidate explanations. |
| Select a sandbox market/shop | `testing-tool market list` / `shop list` | Aggregate the same actual shop list by site+market. The market argument is optional; do not invent a separate market HTTP interface. |
| Authorize an official shop | `testing-tool authorization open` | Obtain pc_sign internally and open the official authorization page directly. A preview does not obtain a signature; opening the page does not make the CLI ready. |
| Query PC authorization records/scopes | `testing-tool authorized-shops list` / `scopes list` | Preserve each authentication boundary; Partner OAuth is not a merchant Session. |
| Prepare call context | `testing-tool session create` / `session get` | Retain authorized context. Reuse valid credentials; prepare missing/invalid credentials in the same session. |
| Execute one business request | `testing-tool call` | Explain the redacted plan, then execute the explicitly requested call. |
| Generate a request example | `testing-tool example` | Independent of call. Credentials are placeholders by default; actual signed examples are exported only to private files. |
| Interact with a page | `testing-tool page open` | Use the verified site/path. Opening a page does not complete authorization. |
| Integrate an SDK | `testing-tool proxy start` | Currently disabled. Use direct OpenAPI integration or a verified page. |

At each stage, retain API ID/version, App Key, Shop ID, site, market, credential
source and source timestamp. When general ownership requires SellerID, obtain it
from actual identity/authorization relationships; ShopID is not SellerID. The
current commands do not support this binding, and editing a Skill alone does not
implement it. A session is call context, not an Agent chat session. Testing Tool
currently supports only four Methods; new-style form-data is restricted and details
are limited to Seller authentication. Explain uncovered capabilities using
[capabilities.md](references/capabilities.md).

### API Version Selection

Each API has its own business-version list and may have multiple versions. When the
user has not specified a version, read the API's actual selectable versions,
recommend the latest valid version and explain the recommendation and its source.
Compare YYYYMM versions by valid year/month; do not infer the latest API version
from the CLI version, current month or documentation update time.

Retain a valid version the user has specified or is integrating. Reselect only when
it becomes invalid or the user explicitly chooses to upgrade; never silently
replace it. Pin the selected version in contracts, parameters and call plans.
If the version list cannot be read, mark it unknown rather than inventing a latest
version.

### Build the Call Plan

- Pin ID, business version, Method and template path from API details. Supplement
  the schema with OAS for the same ID/version. Mark missing schema or risk sources
  as gaps; do not guess fields, enums or side effects from similar APIs.
- Put business inputs in Path, Query and Body separately. The CLI injects common
  parameters and business Token from the session. `--api-version` selects the
  business version, not the Toolkit HTTP route version.
- An actual call's session must match account/App/Shop/site/market and actual expiry.
  Recheck App scope after changing the API. Missing permission, a missing shop or
  expiry blocks only the actions that depend on it, not other preparation.
- Before explicit execution, use `call --dry-run` for a redacted request preview
  explaining the target, parameter sources and effects. A preview/default example
  may omit session and optionally supply app-key/shop-id/target-market. Do not read
  Token or check App execution eligibility; list prerequisites and validation gaps.
  A preview does not prove executability. Actual call and signed export require a
  ready session and App permission for that specific API.

### Authorization and Pages

For quick, read market/shop first and select by actual site+market. Cross-site links
use the returned site and carry appKey/sandboxMarket/sandboxAuth and optional
API/version. Page hints validate only ID/version format, without reading the API
catalog or App eligibility. If version is omitted, let the page read it; do not
guess the latest version. The query describes existing-shop markets, not new-shop
eligibility. Missing/unknown expiry does not prove availability. Save
issuance_pending before issuance. Enter pending_cipher only after Token is safely
saved, then retrieve cipher using the same session.

Recovery needs only `session create --session ID --yes`; it automatically retains
App/Shop/market/mode and still rejects explicit conflicts. A saved Token does not
become invalid because the shop-list query fails or an ISO display time is missing.
Expiry is an absolute Unix timestamp in seconds; the ISO date is derived display
only. Diagnose missing files, empty files, permissions, links and ownership
separately. session get neither reads Token nor changes permissions. With existing
preparation authorization, the CLI tightens permissions on safe files owned by the
current user and can prepare missing/invalid credentials once in the same session.
Do not overwrite nonempty non-CLI files or conflicting context. new-session is only
for deliberately selecting another context.

For an official shop, use `authorization open --app-key KEY --yes`. The CLI obtains
GetPCSign internally and opens `https://auth.tiktok-shops.com/oauth/shop_redirect`
following the frontend flow. It returns to the PC tool page for the corresponding
source and preserves the selected API/version. Do not display pc_sign or the full
signed URL in the terminal. `--dry-run`/`--no-open` only preview and do not obtain a
signature. Only the production merchant page is supported; PPE Header does not change
the authorization host.

Without credentials, standard may not yet know Shop/market and must remain waiting.
Private import requires both explicitly; use `--session ID` to resume the original
context. Merchant page confirmation and CLI credential receipt are separate.
The old Seller Center SSO state `awaiting_confirmation` is not a callable session.
Without a callback contract, retain `awaiting_authorization`. Do not assume loopback
support or read internal browser storage.

Retain the user's chosen method before using a page. Delegate to
`tts-page-cli-guide` only for an explicit page choice, a verified tool/access
gap requiring a page, or a necessary human step; form complexity alone is not
a reason. The verified API Testing Tool path is `/dev/api-testing-tool`.
Resolve the site from current trusted context, not the merchant market.
For example, the ROW page is https://partner.tiktokshop.com/dev/api-testing-tool.

### Results and Failures

Report tool HTTP/business results, the called API's result, actual execution state
and next_action separately. Mark unavailable original API HTTP status/response
headers as unknown. Do not treat tool HTTP200 as business success. Retain tool LogID
and API Request ID separately. Distinguish not executed, executed but failed and
uncertain results.

For a failure or blocked workflow, invoke `tts-knowledge-search` with the operation,
stage, redacted error and necessary App/shop context. Read applicable sources and
give the next action. Delegate request-evidence work to `tts-log-diagnose` with the
actual Request ID. Do not merely repeat the error or automatically add trial API
calls.

For SDK questions, explain that the current API Testing Tool is not a transparent
HTTP Proxy. Retain the `testing-tool proxy start` entry-point design, but do not
claim it replaces Proxy or verifies an SDK's real signature until HTTP status,
response headers, Method, content type and request decoding are covered.
While Proxy is disabled, offer a verified API Testing Tool page or direct OpenAPI
SDK integration. testing-tool call can handle one request, but does not provide
transparent SDK proxying. Do not automatically run validation to lift the
restriction.

## Current Command Usage

The IDs, App Key and markets below must come from actual candidates or facts the
user has confirmed. Do not execute these business commands when the user wants
guidance only or prohibits trial calls.

```bash
tts_open_toolkit testing-tool api list --keyword "order" --json
tts_open_toolkit testing-tool api get API_ID --json
tts_open_toolkit testing-tool app list --api-id API_ID --api-version YYYYMM --json
tts_open_toolkit testing-tool market list --app-key APP_KEY --json
tts_open_toolkit testing-tool shop list --app-key APP_KEY --target-market GB --json
tts_open_toolkit testing-tool session create --app-key APP_KEY --shop-id SHOP_ID --target-market GB --mode quick --yes --json
tts_open_toolkit testing-tool session get SESSION_ID --json
tts_open_toolkit testing-tool session create --session SESSION_ID --yes --json
tts_open_toolkit testing-tool call --api-id API_ID --api-version YYYYMM --request-file request.json --dry-run --json
tts_open_toolkit testing-tool call --api-id API_ID --api-version YYYYMM --session SESSION_ID --request-file request.json --dry-run --json
```

After preview, pin the displayed api-version, API, session and request file.
Replace dry-run with yes only after the user explicitly authorizes this business
call. Current details lack a trusted business-risk policy, so all actual calls
require yes for unknown risk. Do not infer read-only behavior from HTTP Method.

Request files accept only path_params, query and body. Check known fields and
required inputs against target details; allow business extension fields.
Mark missing/conditional types as validation gaps for the backend to judge instead
of forcibly rejecting them. Query supports only scalars and scalar arrays using the
tool page's comma encoding; arbitrary transport Header is not accepted. The CLI
injects Token, cipher, common parameters and version; top-level Query/Path cannot
override them. Body and nested business fields are not rejected because of names
such as password/secret; public output remains redacted. Never paste actual
credentials in chat. Delegate structured Query, multipart and unsupported Methods
to the page or direct OpenAPI integration.

The default session directory is testing-tool-sessions beside the selected OAuth
configuration file, with directory mode 0700 and file mode 0600. sessions-dir may
select a private directory. The Agent uses session get for metadata, not plaintext
credentials; the CLI consumes actual values internally. Reuse an unexpired session
for the same objects. If cipher retrieval fails, retain the valid Token and resume
retrieval. When optional shop.site in the issuance response is UNKNOWN(0) or absent,
retain the Shop/market/site already verified by this operation's same-source list.
Still reject an explicitly different site.

A shop_list failure is tool_request_failed with safe HTTP/code/Request ID, not a
storage failure. If cipher returns not login, investigate backend authentication
using LogID. Do not repeatedly issue credentials or infer that Toolkit has logged
out. For missing, expired, issuance_pending or authorization_invalid credentials,
use session create --session ID --yes to continue authorized preparation. Retain
old CLI credentials/attempts in private history; issue at most once per preparation.
Neither new-session nor another confirmation is required. Do not automatically
replay business requests.

Without a credential file, standard remains awaiting_authorization and goes
directly to the official authorization page. Creation requires only App; no-open
can save the waiting state. For matching private credentials, import using
credentials-file, shop-id, target-market and the original session. See
[session-and-call.md](references/session-and-call.md) for fields and restrictions.
An import declaration is not online permission verification.

example returns a request with placeholder credentials by default. Only after
explicit export authorization, use example --signed --output PRIVATE_FILE --yes
to save a real cURL to a new private file. Do not display or execute it, or overwrite
an existing file. dry-run does not export signed examples.
