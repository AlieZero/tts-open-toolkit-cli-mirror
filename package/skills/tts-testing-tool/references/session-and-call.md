# Private Call Context and Requests

Default quick uses a sandbox shop for the App at the current site. A session ID
identifies private call context, not an Agent session. metadata and credentials
are stored in separate files. Read credentials only for an actual call, signed
export or explicit credential reuse/import. Preview/default example/session get
does not read them.

The Agent receives only sessions/references/status; a controlled program consumes
actual values internally. General ownership is Token=AppKey+SellerID,
cipher=AppKey+ShopID and Secret=App. Isolate source and account, and record scope,
version and expiry separately. The current implementation remains private plaintext
JSON bound to context, with no SellerID field or general credential reference.
Do not change the existing import fields below or invent cross-shop reuse.
ShopID does not establish SellerID; without an actual mapping, do not infer reusable
ownership.

| Parameter | Purpose and constraint |
| --- | --- |
| api-id | Actual API ID. Read details directly by ID/version, without relying on catalog availability. |
| api-version | YYYYMM from that API's selectable list. Default to the latest; explicitly pin it after preview. |
| app-key | An App belonging to the current Partner, with NeedApi=true, not deactivated and matching the target API permission package. |
| shop-id | Actual Shop ID, not Seller ID. Required for quick and standard import; may be unknown before standard authorization. |
| target-market | The shop's operating market, evaluated separately from the OAuth source site. |
| sandbox-site | Automatically identified for official OAuth domains. Custom domains require explicit ROW/US_TTP/EU_TTP. |
| session | Required for actual call/signed export; optional for preview. create recovery automatically retains known App/Shop/market/mode and rejects explicit conflicts. |
| sessions-dir | Private directory; defaults beside the current OAuth configuration file. |
| new-session | Optional independent context. Recover missing/expired credentials in the same session; this flag is not required. |
| credentials-file | standard only. Import from a local 0600 file; do not show its contents in chat. |

Illustrative standard private input follows. An already authorized controlled
backend can write actual Token to a private file, or the user can supply it in
secure configuration. The Agent provides only the file location and must not read
or print its contents:

```json
{
  "mode": "standard",
  "app_key": "<selected App Key>",
  "shop_id": "<actual Shop ID>",
  "target_market": "GB",
  "sandbox_site": "ROW",
  "access_token": "<fill in only in a private file>",
  "access_token_expire_in": 0,
  "shop_cipher": "<fill in a private file when required>"
}
```

access_token_expire_in is an absolute expiry timestamp in seconds, not a duration
in seconds. It must be later than the current time. access_token_expires_at is
derived display only; its absence or a different display format does not invalidate
credentials. App/Shop/source in a standard import are user assertions.
The CLI verifies the file, fields, context and expiry; the target API backend
ultimately verifies authorization scope. If an API requires cipher and it is
missing, stop rather than substituting another shop's cipher. Without a supported
callback contract, successful page authorization does not automatically make the
CLI ready.

Before standard import, open the official merchant authorization URL directly,
consuming GetPCSign internally. dry-run/no-open does not obtain a signature.
Only App is needed before authorization. After confirming Shop/market, import
using the same session and credentials-file. PPE Header does not change the browser
host. Only the production merchant page is supported. Do not output signatures, full
signed URLs or credentials.

Distinguish quick preparing/issuance_pending/authorization_invalid/pending_cipher/
credentials_ready. pending_cipher is only for a safely saved Token.
If an old pending/ready session lacks a .credentials file or the file is unsafe,
session get checks attributes only. Return credentials_unavailable with the
specific missing/empty/permissions/link/ownership reason; do not read Token or
change permissions. With existing preparation intent, use
session create --session ID --yes to continue without another confirmation.
Failures report fixed stage/reason/field and tool HTTP/code/LogID; do not output raw
responses, exception bodies or credentials.

Valid quick recovery reads the saved Token first and no longer depends on the shop
list. Duplicate Shop identities are not ambiguous. If a new issuance response has
shop.site=UNKNOWN(0) or no site, retain ownership verified by the same-source list.
Still reject explicitly conflicting sites, Shops or markets. shop_list failures
are tool_request_failed: retain safe HTTP/code/Request ID and do not report
private_storage_failed. For cipher not login, investigate backend authentication
by LogID; retain valid Token and do not repeatedly issue.

Clean up new empty placeholder files when failure occurs before an issuance attempt.
Existing safe empty files can proceed directly to preparation. Without a valid
Token, retain old CLI credentials/attempts for the same context in private history,
then prepare a temporary PC Token once. Tighten permissions on safe files/directories
owned by the current user only during preparation. Do not overwrite nonempty
non-CLI files or mismatched context. Missing/expired standard credentials can also
be replaced by matching imports in the same session, retaining private history of
the replaced credentials.

Business request files contain only the following locations. Fields are determined
by actual details for the selected API:

```json
{
  "path_params": {},
  "query": {},
  "body": {}
}
```

API-detail quries, bodies and path_variables support required-field and basic-type
checks, not complete JSON Schema validation. Verify business enums, object states
and conditional constraints against OAS and knowledge for the same ID/version.
Body retains JSON number/boolean semantics; large INT64 values can use strings.
Query supports only scalars or scalar arrays. Convert arrays using the tool page's
comma rule; preserve explicitly empty strings.

Allow undeclared business extension fields. Mark unknown/conditional types and
optional null as validation gaps; do not infer prohibitions from incomplete
details. Actual calls still check declared required fields/basic types.
Path uses raw segment values, encoded once by the CLI; do not submit preencoded
values. The selected version is injected into template version. Top-level
Query/Path cannot override App, Token, cipher, sign, version or transport
authentication Header. Body/nested fields are not disabled because of names such
as password/secret. Retain actual values when sending and redact public output.

All actual calls currently require yes for unknown business risk.
dry-run/default example may omit session. Read only API details and optional
session metadata, not Token; do not check App execution eligibility.
Use placeholders for missing common parameters. prerequisites/validation lists
missing conditions and does not prove executability. Do not issue, export or call
the target API. After preparation, execute InvokeAPI only once.
Generate examples separately; example failure must not repeat a business request.

Output distinguishes execution, tool_result and api_result. Target HTTP status and
response headers are currently unknown. Tool HTTP200 does not prove target success;
a missing business code also means unknown. Use tool LogID and API Request ID
separately for diagnosis. Delegate failures to log-diagnose and knowledge-search;
do not automatically make trial calls.
