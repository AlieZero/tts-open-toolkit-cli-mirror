# testing-tool Capabilities and Interfaces

Discover installed capabilities before selecting a command. This table describes
interface contracts, not a successful call or current-account eligibility.

`openapi proxy` is temporarily disabled because complete
evidence of real upstream authentication/forwarding is unavailable. The CLI and
underlying startup reject it before Proxy side effects; source discovery marks it
blocked. testing-tool proxy start is registered as disabled. Do not bypass the
restriction or claim a replacement is already available. The published npm package
may differ from the installed capabilities.

The old `app api-test applications list`, `authorized-shops list` and scopes list
entry points are not retained. Their HTTP contracts moved to the single
testing-tool catalog.

## Related guidance

Use [prerequisites](prerequisites.md) for eligibility and
[the API call SOP](api-call-sop.md) for preparation, execution and readback.

## Complete Interface List

All 16 related HTTP interfaces below are owned by Developer Center
and recorded in src/api/testing-tool.json. Three App definitions and three sandbox
quick definitions moved out of their original modules. The main page directly
calls 12 interfaces; auth_scs and the three seller paths support authorization.

| HTTP interface | Consumer/task | Constraint |
| --- | --- | --- |
| GET `/api/v1/open/api_test/apis` | api list | Account/App-related catalog and availability. |
| GET `/api/v1/open/bso/api_test/api_versions` | api get | Obtain business versions by actual API ID. |
| GET `/api/v1/open/api_test/api/detail` | api get, call planning | Current detail handling rejects non-Seller-authenticated APIs. |
| POST `/api/v1/open/api_test/api/apps` | app list, eligibility | Derive path and Method from the selected API. |
| GET `/api/v1/open/api_test/pc_mock_token` | Contract recorded; not currently consumed by CLI | Platform examples are page-only and cannot replace user App credentials. |
| GET `/api/v1/open/api_test/pc_sign` | Internal standard authorization | Do not expose credentials in chat/logs. |
| GET `/api/v1/open/api_test/auth_scs` | authorized-shops list | Read authorization records associated with the PC signature; retain actual response semantics. |
| GET `/api/v1/open/api_test/seller/shops` | Merchant page | Requires Seller Center context; Partner OAuth cannot replace it. |
| GET `/api/v1/open/api_test/seller/app/scopes` | scopes list/page | Same boundary; use the page when a supported merchant context is unavailable. |
| POST `/api/v1/open/api_test/seller/pc_code` | Merchant confirmation page | Not an Agent command for skipping merchant confirmation. |
| GET `/api/v1/open/api_test/pc_token` | Contract recorded; callback not enabled | The CLI currently only waits for the page/imports private credentials. Do not assume loopback support. |
| GET `/api/v1/open/api_test/sandbox/shops` | shop list, quick preparation | Match App, site and market independently. |
| POST `/api/v1/open/api_test/sandbox/authorize` | quick session create | Authorized preparation may prepare a temporary Token once more in the same session; issue at most once per preparation. |
| GET `/api/v1/open/bso/api_test/api/shop_cipher` | Session preparation | Use the returned actual shop market, not BaseRegion. |
| POST `/api/v1/open/api_test/request_demo` | example --signed | Does not call the target API, but the returned example may contain actual credentials. |
| POST `/api/v1/open/api_test/api/invoke` | call | Target API side effects are separate; new-style form-data is rejected. |

Read details by ID/version only; catalog availability is not a prerequisite.
If an App query fails, retain details and mark eligibility unknown.
Page API hints do not call metadata interfaces. Preview/default example reads only
details and optional session metadata; neither business Token nor App execution
eligibility is required. Actual call/signed export separately verifies readiness
and permission. Retain business extension fields, unknown/conditional types and
optional null, reporting validation gaps. Sensitive names in Body/nested fields
are redacted in public output, not prohibited as input.

Reusing valid quick credentials does not query the shop list. An ISO expiry display
is not a credential-validity condition. Missing, expired, invalid or unconfirmed
credentials can continue authorized preparation in the same session while retaining
old attempt history; standard can also import replacement credentials.
During preparation, repair permissions on safe files owned by the current user.
session get neither reads Token nor changes permissions.

Internal HTTP forwarding does not change interface types or business modules;
both `/open/bso/` paths are ordinary HTTP. Actual gateway execution and signing
occur in the server-side gateway; the Agent need not hold App Secret.

## Capability Limits

- Method: POST=1, GET=2, PUT=3, DELETE=4. There is no current PATCH/HEAD/OPTIONS contract.
- DemoMode supports only CURL=1. Do not claim other-language SDK examples as a
  current server capability.
- `queries` and `headers` are string maps. Handle duplicate keys and array encoding
  according to the target contract. The frontend's comma-joined arrays do not
  establish the correct rule for every API.
- `InvokeAPIResponse.data.dataJson` is a string. Internal RPC has HttpCode, but the
  current PC adapter does not expose it; original response headers also have no
  output path. Do not fill unknown values with tool HTTP200.
- Current `sandbox shop authorize --mode standard` only opens Seller Center.
  The API Testing Tool standard flow requires pc_sign, the merchant page, code,
  Token and cipher. A PC page redirect does not prove a usable CLI loopback callback.
- The latest backend tool catalog explicitly filters legacy APIs. Match OAS and
  tool details by the same ID/business version. Missing schema is not permission
  to guess fields or substitute a similar API.
- Current Proxy forwards Toolkit OAuth/broker Header. The new call capability uses
  App business Token and real server-side signing. SDK entry-point migration must
  not silently change the authentication protocol; investigate upstream access
  eligibility separately.
- Neither flow proves that real SDK App Secret signing or the external network
  entry point has been validated.

## Naming Migration

The only canonical entry point is testing-tool. The `app api-test ...` entry
points have been removed; retain neither commands nor compatibility aliases.
sandbox quick authorization reuses the same credential implementation.
Proxy is currently disabled, and any future compatibility entry point must obey
the same availability state. The new Skill does not list old paths as parallel
primary entry points. Ordinary App management and sandbox shop/product/order
operations remain with their original business modules.
