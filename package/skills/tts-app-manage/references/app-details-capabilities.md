# App details: capability and availability checks

A qualification draft satisfies only the qualification prerequisite for App
creation. Materials, submission/review, permitted configuration and code
preparation can proceed in parallel. Use `tts-sandbox` to check shop creation
by region, mode and entry point, and `sandbox-order-lifecycle` for products
and orders. Actual integration testing waits for the required shop, materials,
permissions and credentials; publication has separate applicable prerequisites.

Use this reference for `/service/gather` questions, disabled actions, target
markets/seller types, review status, credentials, authorization links, API
permissions and related settings. Check the installed version before using
any command below. These are existing candidates, not a promise of live access.

## Check only the requested operation

1. For a page link only, use `tts-page-cli-guide`; no CLI or login is needed.
2. Run `commands app --json` and `help <command...> --json`. Inspect
   `executable`, `availability`, `requirements`, input flags and
   `api.execution.availability.reason` where present. A blocked command can
   still have `executable: true`: that field means a handler exists, while
   `availability: blocked` prevents its execution. An absent command is a local capability gap.
   `completeness.gaps` records uncertainty and is not an execution switch.
3. Check `auth status --json` for the selected account and verified SiteRegion.
   If the user asks only for a check and authentication is unavailable, report
   that state before launching an interactive login. Use the login workflow
   when already authorized. Keep GlobalService ID, LocalService ID and App Key
   distinct.
4. Read `app detail --service-id ID --json`; use returned `service_info.app_key`
   for Developer Center commands. Read only the extra state needed below.
   Keep raw responses private and summarize nonsecret fields: some detail
   contracts contain review credentials; retain controlled detail redaction.
5. Report separately: installed command support, static execution permission,
   account/object prerequisites, and observed server access. A successful read
   proves access to that read route at that time; it does not prove a different
   write route's OAuth allowlist or business admission.

Use actual response field names and the installed schema/enum mappings.
Missing fields, unknown enum values, expired evidence and failed reads mean
**unverified**, not false or eligible. Distinguish transport/HTTP failure,
business rejection and incomplete contracts. Include the concrete blocker and
the next read/page action. Do not probe availability with a real write or use
`--yes` for detection. Only task handlers documented to implement `--dry-run`
may be used as read/validation checks; generic API commands do not all have it.

## Existing command candidates

| Intent | Read/check first | Authorized action |
| --- | --- | --- |
| Name, logo, support email | `app detail` | `app update --dry-run`; no market changes |
| OAuth redirect URL | `app settings get --app-key KEY` and App review state | `app settings update --dry-run` |
| Existing language Listing | `app listing get --service-id ID` with explicit online/draft view | `app listing update --dry-run`; requires existing local market/language |
| Submit App review | Detail, review regions, API packages and uploaded materials | `app review submit --dry-run`, then `tts-app-release` |
| Publish existing markets | `app publish --service-id ID --dry-run --json` | Explicit eligible LocalService IDs, then `tts-app-release` |
| Existing Secret retrieval | Existing `app detail` / `app settings get` captures returned Secret internally, returns redacted detail plus `credential`; optional `--env-file .env --yes` | Secret create/list/revoke are disabled in this version; no raw HTTP bypass |
| IP allowlist | `app ip-allow-list get --app-key KEY` | `app ip-allow-list save` |
| API scopes (permission packages) | `app scope search --app-key KEY`; read type, state and `need_apply_scope`; `app scope list` aggregates the account's Apps | Apply with `app scope apply` only when the Custom package needs an application; otherwise enable an eligible package with `app scope switch` |
| APIs inside a package | Discover `commands authorization --json`; `authorization open-api list --pkg-id ID --app-key KEY` | Read only |
| SPI | `app spi list` / `app spi config get` with help-derived flags | `app spi test-url save`, `url verify`, `publish` |
| Webhook URL and events | `app webhook get --app-key KEY`; `app webhook event list --service-id ID` | `app webhook save`; `app webhook subscription update --app-key KEY --event-type TYPE --action 1\|2 --yes` |
| Widget domain | `app widget domain get` | `app widget domain save` |
| App OnHold declaration | Disabled in this version | Do not execute or bypass the disabled routes |
| App Review API selection | `app api-category list` supplies categories/API IDs for `integrated_apis` | Read the selected review schema; `packages` uses permission-package IDs |

For direct API actions, inspect help and preserve their own confirmation
contract; do not assume the task handler's dry-run/readback semantics.

## Scope (permission-package) application and enabling

Most packages do not need an application. Read `app scope search
--app-key KEY --json`, then inspect each package's
`package_meta_info.package_type`, `status` and `need_apply_scope`:

- Public packages do not need `app scope apply`; enable an eligible
  package with `app scope switch`.
- `need_apply_scope: true` identifies a Custom package that was NoPermission
  before response state merging and currently needs an application. Submit the
  reason and required materials; submission success is not approval or enabling.
- Approved or disabled Custom packages do not need a repeat application. The
  switch checker accepts Custom/Private packages only when their underlying
  status is Disabled or Achieved.
- Search merges Disabled into NoPermission after calculating `need_apply_scope`.
  NoPermission alone cannot distinguish a required application from reenabling
  a disabled package. An absent flag, unknown type/status, rejected application
  or incomplete response needs further state verification; do not guess an
  action or infer that every Custom package needs an application.

The apply checker accepts visible Public/Custom package types, but this type
check does not mean either type always requires an application. If the apply
route returns `package status is invalid`, reread the package state and choose
the applicable action. Do not retry the application or automatically invoke
the enable command. Obtain authorization for the selected write.

Permission-package application can return a CAPTCHA challenge on the page.
The CLI schema does not implement the page's fingerprint/CAPTCHA continuation;
report the observed challenge and offer the page rather than retrying.

## Market and lifecycle prerequisites

Qualification and App market applications are independent items. After actual
qualification-market submission, proceed with the App market application's own
checks and editable settings in parallel; do not add a blanket approved-
qualification gate. Record submission, review, enabled scope and actual use
separately. A field/market blocked by its real predicate affects only that
operation and its dependent tests, not the entire configuration/development
workflow. The source predicates below remain checks for their own actions.

- **Global enabled is not every market live.** Read each
  `local_service_list[].service_status`. Custom + any `BETA_TESTING` market
  shows the beta banner; its limit comes from
  `custom_beta_authorization_num`. Do not hard-code the screenshot's 25.
- **Add market:** use `app market add --global-service-id ID --local-service-list JSON --yes`. The frontend uses
  `ApplyAddServiceMarket`, not the generic global update or publish action.
  `app service-scope list --service-type 1|2 --json` can provide partial account/category
  evidence. It adds its own creation-permission/quota checks, so its
  `selectable` is not the page's complete add-market predicate.
  For the selected category, inspect `cert_id`, `has_auth`,
  `has_auth_publish_service`, existing markets, `seller_type` and any permitted
  CB `base_regions`. Do not infer App review reuse from these fields.
- Frontend `showAddMarket` is ISV, not the self-developed category, with global
  state CREATE/LIVE_PENDING/LIVE/PLATFORM_DEACTIVATE. That branch opens only
  when not platform-deactivated, not in C2P, and scope + add-market-review
  reads have both settled successfully. Its legacy branch checks platform
  deactivation, C2P and the add-market-review request. The button can appear
  through either branch. A screenshot cannot identify the failing predicate.
- Read `app market review-reuse get --global-service-id ID` for
  `GetAddMarketAppreviewSellerType`, and `app public-upgrade check
  --global-service-id ID` for `CanCustomUpgradeToPublic`. Frontend treats missing
  upgrade data as in-progress until verified; do not diagnose an actual C2P
  operation solely from that temporary state.
- **Edit seller type:** page blocks UnderReview App review; local
  QC_PENDING/LIVE_PENDING/BETA_TESTING/PLATFORM_DEACTIVATE; LIVE with language
  drafts; and C2P. It uses `ApplyEditSellertype`. Current `app update` and
  `app listing update` do not implement it; use `app market seller-type update`
  with the exact `local_service` JSON from the selected market.
- **Deactivate a market:** page offers it for LIVE, or Custom ISV
  BETA_TESTING; existing drafts disable it. It submits selected local IDs to
  `PartnerDeactivateServiceV2`, wrapped by `app market deactivate`. Pass the
  selected `--local-service-id-list` explicitly.
- **C2P:** must read `can_button_show`, `can_upgrade_public` and
  `whether_is_on_c2p` through `app public-upgrade check`, then use
  `app public-upgrade submit --global-service-id ID --yes` if authorized and eligible.
  Creation of a new Public App is not conversion of the current App.
- **Listing:** page saves only CREATE/QC_FAILED/PARTNER_DEACTIVATE markets.
  `app listing draft create` initiates `ApplyEditListing`; `app listing translate`
  runs `TranslateListing` with explicit source and target IDs/languages.
  `app listing draft markets list` reads existing drafts.
  `app market exposure update` is disabled. Online Listing installation methods
  follow `need_api`; drafts retain their existing method and the page locks the
  alternative option. Keep the internal `EditMarketExposure` save for Listing
  website URLs; do not use raw calls to replace the disabled command.
  Adding language entries still requires the page; saving content is not publication.
- **Review:** prefer `app_review_region_status_list` when present.
  At least one WaitSubmit/Reject region allows form work; all reviewing or
  approved regions do not. Validate status and nonempty markets. Fallback is
  global `app_review.app_review_status`; the CLI also checks API capability,
  Custom beta/live prerequisites and achieved permission packages.
  Partial approval is not approval of every selected market.
- **Publish:** dry-run reads changed/unchanged candidates and required
  compliance. Both lists include state names and `next_action`; a blocked
  dry-run is a completed read, not publication. Inspect `selectable` and `blockers` for ban, certificate,
  USDS/OPIS, Listing completion and review. UnderReview can enter the
  publication flow; it does not mean live. Empty candidates are not permission
  to create markets. Unknown/missing status contracts must stop the flow.
  Custom BETA_TESTING markets are excluded: if App review applies, submit/correct
  WaitSubmit/Reject, wait for UnderReview, and read back Approved. Approval
  advances Custom Beta to LIVE; do not repeat publish. Unknown review states
  require detail, and LIVE without a publishable change needs no republishing.
  Formal failures separate no-write blocks, rejection, unconfirmed submission
  and pending readback; inspect `write_attempted`, `submitted` and `next_action`.
- The page disables OAuth redirect/Webhook URL editing under global App
  QC_PENDING review; the CLI's basic update handlers do not fully reproduce
  page UI state gates. Report this difference and use server admission rather
  than claiming page parity.

## Links and credentials

For authorization-link requests, detail already supplies
`invitation_link_doc_type` and `auth_link_list`. Choose a returned `auth_type`
explicitly when multiple roles exist; do not construct hosts or paths.
The page disables copy for FORTH and has no button for its default/FIRST
state. The selected entry must have a nonblank official link. Preserve
existing query/fragment with URL parsing; set `service_id` for ordinary roles
and `app_key` for Creator, matching the page. Never substitute the string
`null` for a missing App Key. Server links determine available roles.

Secret lifecycle/history not returned by details remains unknown.
Secret create/list/revoke are disabled; do not infer effective or revoked
states from protected local storage, and do not bypass the disabled routes.

To retrieve a Secret, first reuse protected configuration or existing App
details. If the value is missing, prefer an App detail call.
`GET /api/v1/open/app/detail?app_key=<AppKey>` returns `data.secret`;
`GET /api/v1/app/detail?app_key=<AppKey>` returns
`data.app_basic_info.app_secret`. The controlled program saves/uses plaintext
internally. Use list for multiple keys, rotation, effective state or history,
not as a mandatory step for retrieving a Secret alone. Ordinary detail/list
CLI output filters plaintext; this does not prove the backend has no Secret.
Existing App detail handling saves returned plaintext internally; the Agent
sees only redacted details and `credential`. `stored` does not prove live
validity. Do not add a command.

Verify installed-version support first. If an older package lacks internal
handling, record the version gap and, with authorization, update it or add a
controlled backend. Do not default to asking the user to copy a value from the
page. Env export must be explicit, and the Agent must not read the file.
Retain account permissions and App ownership checks; return only references
and status to the Agent. Versions/effective times not provided by details
remain unknown. Query list only when those facts are needed. Do not claim
Secret ready without a storage result.
Do not invent a capture/import command to recover a field already omitted.

Discover installed capabilities and read the current App response before acting
on these conditions. This guidance does not establish current-account eligibility.
