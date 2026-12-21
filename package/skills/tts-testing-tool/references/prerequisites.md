# testing-tool Prerequisites and Candidate Filtering

Apply these candidate and readiness rules to the current API, account and session.
Documented rules do not prove current candidates, online access or a successful
business call.

## Eligible Apps

Identify the target API's ID, Method, path and business version first, then retrieve
App candidates for that API. Do not treat every App in a general `app list` as an
eligible call candidate.

APIs are released by business version; one API may have multiple versions.
If no version is specified, read its selectable-version list and recommend the
latest valid YYYYMM. Retain a valid older version explicitly selected by the user.
Display and pin the version explicitly; do not infer it from CLI version, current
date or similar APIs.

| Condition | Actual basis |
| --- | --- |
| Belongs to the current Partner | `LoadPartnerAPPsInfo` queries `GetServiceListV2` using the resolved Partner ID. |
| API capability enabled | Query explicitly sets `NeedApi=true`. |
| Has an App Key | The frontend renders only candidates with `app.key`; actual authorization/calls also require a valid App Key. |
| Not deactivated | GetAPIAPPs excludes `PARTNER_DEACTIVATE` and `PLATFORM_DEACTIVATE`. |
| Available for the target API | Match the App's permission packages against those returned by `GetScopesByAPIPath(path, method)`; a match sets `app.is_available=true`. |
| Selectable in the frontend | Dropdown uses `disabled={!app.is_available}`; appearing in the list does not make an App selectable. |

This query does not additionally apply a universal Public/Custom or "published"
filter. Do not add prerequisites such as "must be Public," "must be published
first" or "qualification approval is required to select any App." Other App
state/scope conditions depend on actual candidates and the current authorization
policy. Do not extrapolate admission rules for every business from this code.

`is_available=false` means not selectable in this API candidate query. Do not
automatically attribute it to identity review, category review or publication
failure. For failed requests, missing fields or empty candidates, verify the
current account, site, target API and permission scope first. Do not infer that
the account is unregistered, has no Apps or has no draft.

Platform-example selection is independently controlled by
`platform_app_available`. Its permission comes from the platform App and does not
prove user App permission. Do not switch automatically when the user App is blocked.

## Callable APIs

Candidates come from `GetDeveloperAPIs`, not every OpenAPI or OAS path:

- Retrieve Public permission packages and the current App/platform App permission
  packages; filter out Global Selling Supplier packages.
- `getScopeAPIS` and `pack` explicitly skip `APIConfigVersion_LEGACY`. The earlier
  proposal saying legacy APIs "may appear" was inaccurate; the current default
  catalog excludes them.
- The backend marks API `is_available` from the retrieved Seller permission
  packages. Unavailable display items may appear in the catalog; do not execute
  them automatically.
- The current detail interface additionally requires API `AuthType=SELLER`.
  Creator and other types are outside the call plan. Read details directly by API
  ID/version; catalog presence/availability is not a reading prerequisite.
  Obtain Method/path from actual details instead of constructing them.
- APIs classified by the backend as new-style form-data are filtered from the list
  and rejected at execution/example entry points. Do not promise file upload or
  multipart calls.
- Current Methods are POST, GET, PUT and DELETE; there is no tool contract for
  PATCH/HEAD/OPTIONS.

The catalog represents permission package → API; the same API ID may appear under
multiple packages. Backend getScopeAPIS first builds apiMap by SourceId; pack then
places the same API into each package. The CLI merges display entries by API ID,
retains all deduplicated membership in packages and aggregates availability using
actual API flags. Package membership does not prove the package itself is granted.
Details/versions are read by API ID; the raw catalog need not contain only one row.
Apps are merged by actual Key, but the selected Key still requires
is_available=true. Retain Shop source/ownership validation.
Do not invent pkgId; the page can restore the same API using apiId and optional
versionId alone. Page hints do not query API/App metadata; if version is omitted,
let the page read it.

**Catalog availability is display information. Actual calls independently verify
`is_available=true` for the selected App.**
The API availability flag may come from the platform App or another App on the
account and does not establish a match for the selected App. `call` also requires
matching valid credentials and actual business parameters; those conditions do
not prove gateway acceptance. api list retains unavailable display items.
api get retains details even if the App query fails, marking eligibility unknown.
Details/App lists add packages after obtaining details. A failed package query
marks package_metadata=unknown; neither catalog presence nor an availability flag
for the ID is required.

## Actual Call Requirements

| Item | Condition |
| --- | --- |
| Tool access | Reading your Apps/issuing quick credentials requires current Partner identity, valid Toolkit OAuth and actual access eligibility for the HTTP route. quick also requires Sandbox membership permission. |
| Call identity | Pin API ID, business version, Method and template path. Do not silently switch API or version. |
| App | A valid, available selected App is present among the target API's candidates. The backend can load its App information and server-side Secret; the Agent does not read Secret. |
| quick shop | Query/match candidates only for new issuance. Merge duplicate Shop ID+site+market rows. Restoring valid credentials does not require another list read. |
| Issuance response site | If optional shop.site is UNKNOWN(0) or absent, retain ownership verified by the same-source list. Still reject an explicitly different site; an unknown value does not prove ownership. |
| Credential recovery | Existing preparation authorization retains the same session. For missing/expired/invalid/unconfirmed credentials, prepare once and retain history. The CLI tightens safe file permissions; standard permits replacement import. |
| Business Token | General ownership is AppKey+SellerID. Token must be unexpired and actual authorization must cover this Shop/scope. The current session does not record Seller ownership; do not claim cross-shop reuse. Toolkit OAuth is separate. |
| cipher | The protected identifier belongs to AppKey+ShopID. Retrieve it internally when the target API requires it, using the actual shop market, not the entity's BaseRegion. |
| Business inputs | Required Path/Query/Body inputs satisfy the target schema. Judge specific orders, SKUs and object states under that API's contract. |
| Side-effect authorization | The user explicitly requests this call. Confirm writes and unknown risks; do not automatically classify HTTP GET as read-only. |

standard additionally requires merchant page confirmation and supported credential
return. The old SSO entry point returns only `awaiting_confirmation`, not a valid
callable session. Without a callback contract, retain `awaiting_authorization`.

Preview/default example needs only API details; session and App/Shop/market may be
absent. List missing parameters and unchecked execution conditions. Do not read
Token or require App permission first. Only actual calls and signed exports require
a ready session, permission and valid expiry. Allow business extension fields and
unknown/conditional types to pass through while listing validation gaps.
Do not treat incomplete details as a closed schema.

An existing valid sandbox shop need not be recreated for Testing Tool.
If a new shop is necessary, delegate to `tts-sandbox` to verify the selected market,
mode, quota and actual entry-point conditions. Official Full creation and the
current CLI/guide have different App gates. Delegate products/orders to
`sandbox-order-lifecycle`. Missing creation prerequisites block only actions that
depend on a new shop.

Record account/source candidate availability, Token/cipher readiness and actual
gateway call success separately. Proxy remains disabled.
These page rules are not evidence of online permission or successful business calls.

## Contract references

Read [capabilities.md](capabilities.md) for the HTTP interfaces and their limits.
Use installed CLI discovery, the selected API's actual detail response and current
authorization records to establish candidate eligibility. Use
`tts-openapi-guide` for API contracts and `tts-knowledge-search` for operation gaps.
