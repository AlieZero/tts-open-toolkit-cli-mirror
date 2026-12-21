---
name: tts-page-cli-guide
description: Open verified Partner Center, sandbox and Seller Center pages for an explicit page choice, verified tool gap or required human step. Discover CLI support and resume the original task on return.
---

# Choose a Partner Center page or CLI

For business tasks, first follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Explicit page choices and documented link-only requests retain their direct routes.

## Module prerequisites

Known links do not require installation or OAuth. Route business pages by the confirmed first-onboarding site or an established identity's actual region, and sandbox pages by the selected shop market. Navigation does not establish creation eligibility. For new sandbox creation, delegate to `tts-sandbox` to verify qualification, quota and App requirements for the actual market, Core/Full mode and CLI/page entry. The current CLI's matching API App gate does not apply uniformly to every official Full/page entry. Opening a page does not establish eligibility or bypass an applicable gate.

Before transferring a business task to a page, discover the installed command and its access requirements. Transfer only for the user's page choice, a verified tool gap or diagnosed access restriction requiring page handling, or a necessary human step. Missing OAuth, undiscovered capabilities and form length do not justify a page-first route. When the flow requires a method choice, present the complete page link and discovered CLI option before collecting inputs, with business effect and actual requirements. Reuse an existing choice.

App creation and business form/material upload flows start with this local/file
or original Partner Center page choice when the user has not selected a method.
For supported category forms, recommend local Agent/file handling and present
the original page as an alternative; confirm only an undecided method. Retain
an explicit page choice. Missing materials do not reopen the method choice.
For forms, show the actual operation command and complete routed page URL,
not only an API route. State installed/deployed availability; use a local path
only after the local method is selected. An existing preference carries across
fields and attachments. Local visual form commands are currently paused.
Hand over only the unsupported upload/verification step; preserve prepared
materials and read back the same application before resuming local work.
Missing required values or attachments, unresolved validation, a precheck
issue or a local file error does not require a page. Follow onboarding's
same-draft recovery first. Before opening any fallback, verify the same
account, business site, environment/lane and original application; a standard
page URL does not establish PPE routing. If that context is unknown, retain
prepared materials and resolve it before opening a page.
Use tables for the relevant form/CLI options with their
available values, business meanings and constraints. `tts-app-create` owns
the creation flow and fixes `need_api=true` in both methods; do not offer API off.

For a page/link-only request, answer directly from the confirmed paths below or the supplied page Path. Do not require CLI installation, login, help or network calls just to provide a documented link.

## Stage handoff

For integration or repair, follow `tts-open-toolkit`'s `references/task-completion.md` to complete automatable work first. Hand over only necessary human actions, with completion criteria and an exact resumption action; continue the original task on return. Page-only requests still require only the entry. Opening a page does not complete configuration, authorization or a business goal.

Assess login requirements for the target operation. When login is required and a command exists, use `tts-open-toolkit` to check/recover authorization. If not logged in and recovery is impossible, explicitly guide `auth login`, then resume. Link-only requests do not need OAuth; handle website login only when the target page needs it. Global/TTP login and registration interoperate. Do not identify original login domains first or select login by country/market; verify business region from actual settled_area, not login entry.

When developer onboarding is required, follow `tts-developer-onboarding-guide`'s **New developer flow** with the existing account and website login. Reuse the confirmed site, category and drafts; recommend and confirm only missing business choices. Do not expose upstream error names or repeat registration/OAuth. A qualification draft permits App creation; evaluate sandbox and testing prerequisites separately.

For onboarding, new-category, App market-expansion, USDS/OPIS, Listing and App Review forms, the business Skill discovers supported actions and actual requirements first. Open the exact current-object page only under the transfer conditions above. Explain the required fields/uploads and completion checks for that step. Read back and continue after automatic approval; retain tasks/recheck entries during manual review and correct rejections by reason. Return to the original stage after completion.

## Resolve the page

Login and registration paths are available at either Global or TTP origin. Reuse the current entry; do not require SiteRegion discovery for these two tasks. The following region rules apply to business pages.

For first developer identity onboarding, follow `tts-developer-onboarding-guide`'s **Choose the first business site**: US entity serving US → US/TTP; non-US entity or non-US-only markets such as MY → Global/ROW. With every Global/US enrollment link, explicitly state that the business site cannot be changed after onboarding, show the applicable decision conditions and explain the recommendation in that same response before opening the page. Confirm the site only if no choice already exists; do not ask again for known facts. Registration/login/OAuth at either origin does not select or switch the onboarding business site. Do not force OAuth/settled_area discovery for a new identity.

For established developer identities, use the user's already confirmed `SiteRegion`/`siteRegion`, or the current account's verified `tts_open_toolkit auth status --json` value. The CLI derives that value from `partner_info.settled_area` (1 → ROW, 2 → US). If permitted CLI access can resolve a missing region, `tts_open_toolkit account partner get --json` obtains it. Do not apply new-user recommendations to migrate existing accounts.

| SiteRegion | Page origin |
| --- | --- |
| ROW / Global | https://partner.tiktokshop.com |
| US | https://partner.us.tiktokshop.com |

Resolve the provided relative page Path against the selected origin and ensure the resolved URL retains that origin. Preserve its path, query and fragment; use a documented regional Path override when supplied. Do not append `-us` or otherwise change paths by convention.

- Accept a relative page Path starting with a single `/`; reject protocol-relative paths such as `//other-host/path`. A supplied full URL must be a confirmed official Partner Center page before using its Path.
- A business API path such as `/api/...` is not a page Path. If the page Path is missing, obtain it from the user or verified documentation rather than guessing.
- Do not infer an established account's region from target markets, seller/shop data, IP, OAuth token or legacy profile fields, an OAuth origin or a supplied URL's host. The first-identity recommendation above is separate. API hosts such as `api-partner-sg.tiktokshop.com` are not page origins.
- If the business site is unresolved, show labeled links without opening either. For first onboarding, explain the entity/market rule and ask the missing business fact before recommending; do not just ask "Global or US?". For established accounts, resolve the existing site using available facts. Link-only requests can retain both alternatives without login.

## Known task paths

| Task | Global / ROW Path | US Path | CLI candidate |
| --- | --- | --- | --- |
| Log in to an already registered Partner Center account | `/account/login` | `/account/login` | Website login; Toolkit OAuth does not establish browser login |
| Register only after confirmed unregistered | `/account/sign-up` | `/account/sign-up` | Either Global or TTP entry; login/registration are interoperable |
| Create a Partner App | `/service/create` | `/service/create` | `app create`, guided by `tts-app-create` |
| Inspect/manage an existing Partner App | `/service/gather?service_id=ID` | `/service/gather?service_id=ID` | `app detail` and operation-specific commands, guided by `tts-app-manage` |
| Edit Partner entity materials from an existing App | `/service/gather?service_id=ID` | `/service/gather?service_id=ID` | Locate the actual entity form; `onboarding entity form list/get/update/submit`, guided by `tts-developer-onboarding-guide`. No verified generic entity drawer deep link |
| First developer identity onboarding | `/approval/profile/apply-certificate` | `/approval/profile/onboarding-us` | `onboarding category page open --action enrollment`; user fills and submits in the browser |
| Apply for a new category qualification | `/approval/profile/apply-certificate` | `/approval/profile/apply-certificate-us` | `onboarding category page open --action apply`; local preparation uses `category apply --output FILE`, then `form upload/save/submit`; candidates via `options list`, personal state via `list` |
| Apply for an ordinary existing category in a new market | `/approval/profile/apply-certificate` | `/approval/profile/apply-certificate-us` | `onboarding category page open --action market-apply --category-id ID --market CODE`; qualification only |
| Refresh approved self-developed category markets | `/approval/profile` | `/approval/profile` (application developer `?tab=4`) | `onboarding category market refresh`; ordinary L2 write, no `--yes`, all eligible missing markets, no market selector. Use the actual self-developed refresh button if available, then read back qualifications; App markets are separate |
| View, correct or edit an existing qualification | `/approval/profile` | `/approval/profile` (application developer `?tab=4`) | `onboarding category review get ID`; `category page open ID --action update|resubmit` locates the original record on the page |

## Sandbox and Seller Center

Use `tts-testing-tool` separately for API Testing Tool authorization. `market list --app-key KEY` and `shop list` query actual App shops by source site+market, not the ordinary sandbox market routing below. For production shops, `testing-tool authorization open --app-key KEY --yes` opens the verified OAuth page directly. The CLI injects signing internally, without displaying it in chat. For link-only requests, provide the corresponding PC tool page; do not assemble pc_sign manually. Website authorization completion does not prove CLI credential receipt; remain waiting or use private import.

Sandbox pages use the **shop operation market**, independently of Partner
account SiteRegion. Verified paths are `/v2_sandbox/guide`,
`/v2_sandbox/config?activeTab=manage_account` (accounts/setup) and
`/v2_sandbox/config?activeTab=test_function` (test tools). Preserve `region`
when known. The frontend routes US to `https://partner.us.tiktokshop.com`,
GB/IE/ES/DE/FR/IT/PL/BE/NL/AT/CZ/GR/PT/HU to
`https://partner.eu.tiktokshop.com`, and other confirmed markets to
`https://partner.tiktokshop.com`. This is a sandbox-specific page rule.

For example, GB account setup is
https://partner.eu.tiktokshop.com/v2_sandbox/config?activeTab=manage_account&region=GB.
If the market is unknown, show labeled complete alternatives without choosing:

- [Global sandbox](https://partner.tiktokshop.com/v2_sandbox/config?activeTab=manage_account)
- [US sandbox](https://partner.us.tiktokshop.com/v2_sandbox/config?activeTab=manage_account)
- [Europe/UK sandbox](https://partner.eu.tiktokshop.com/v2_sandbox/config?activeTab=manage_account)

When the installed version supports it, open with
`tts_open_toolkit sandbox page open --page accounts --target-market GB`.
Use `--page testing` or `--page guide` for those tasks. `--no-open --json`
prints the links. This page command needs no business login; do not install or
log in just to provide a known link.

For Seller Center forms, `tts-sandbox` owns shop setup and authorization;
`sandbox-order-lifecycle` owns products and orders. Both use the shared
`tts-sandbox/references/page-handoff.md` for `sandbox seller-center open`;
shop authorization uses `sandbox shop authorize`. Those commands
resolve the selected sandbox account, seller type/base region and app state,
then obtain a one-time login ticket only when opening. Do not construct the
ticket URL in the conversation or use Partner account region as the Seller
Center region. An old installed version can use the account page and its
Authorize/Go to Seller Center buttons.

The complete routes are in `tts-sandbox/references/lifecycle-routes.md` and `sandbox-order-lifecycle/references/product-order-flow.md`. Wait for/read back normal Core automatic onboarding. Required Full KYC and new-product publication are explicit page nodes. When actual work is requested and opening is authorized, use the ticket to open, verify the target account and continue authorized forms/configuration. Do not merely print links/example commands or stop at dry-run. Without browser tools, state "opened, awaiting page action" and read the same node on return; do not claim forms were filled.

When a merchant/shop is confirmed not to support the requested CLI scenario,
or the CLI cannot represent the required form, present a direct choice instead
of ending at the limitation:

- continue with a verified CLI alternative, when one exists;
- open Seller Center with the selected sandbox account's one-time login.

Do not ask again when the user already chose a method. Before a Seller Center
handoff, state the execution path. For product creation:

```bash
tts_open_toolkit sandbox seller-center open \
  --seller-id <seller-id> --target-market GB \
  --page product-create --dry-run --json
tts_open_toolkit sandbox seller-center open \
  --seller-id <seller-id> --target-market GB \
  --page product-create --yes --json
```

The first command is a preview. The second obtains a fresh login ticket and
opens the `/product/create` destination after user authorization. Use
`seller_id`, not shop ID; warn that the browser seller session may switch.
Name the remaining page action and the readback step. Opening the page is not
evidence that the product was submitted or became active.

Follow `tts-sandbox/references/page-handoff.md` to hand over the current shop, market, pending actions, completion criteria and return reads. Warehouse, delivery, template and stock page values must exist in installed help; otherwise use a supported home entry to locate the actual menu. Frontend path hints are `/profile/seller-profile?tab=warehouse_address`, `/logistics/delivery`, `/logistics/shipping-template` and `/product/stock`. Cross-border also has `/product/global/create`; do not convert every product-create route into global-product creation.

These paths do not prove new CLI enum support or verified target-site deep links. Obtain actual product/inventory/warehouse states separately; leave Active unknown when absent from lists, and sales warehouse unknown when absent from logistics data. Resume the original action on return. Query uncertain write results first; switching pages does not justify another creation.

Resolve the safe destination domain and `shop_region/global_seller_id`, then give the complete operation link, not only a relative path. If not logged in, use one-time login for the same account before the deep link. After-sales/negotiation `/order/return`, product management `/product/manage` and US tax `/settle/tax-staged` follow the same existing page enum boundaries; if not wrapped, log in through home and continue.

## Browser interaction and return

1. Identify the intended task and reuse known market/account/app choices.
   Give the complete destination link and explain the next page action.
   Apply the page-transfer conditions above; retain supported CLI work.
2. If the user already asked to open the page, open it now using the available
   browser tool or supported page command. Do not ask them to select the same
   method again. A request for a link alone only needs the link.
3. Inspect the opened page when browser tools are available. Help locate the
   form/action and reuse provided non-sensitive values. Let the user complete
   login, CAPTCHA or private fields in the browser. Preserve any required
   submission confirmation; opening is not permission to submit or authorize.
4. After the user returns, query the resulting account/app/authorization state
   through a supported read command or inspect the page result. Report verified
   success, failure or pending confirmation. Do not claim success from browser
   launch alone. Check state before retrying any uncertain write.
5. For an operation problem, use `tts-knowledge-search` to find the documented
   remedy as well as offering the page. If browser tools are unavailable or the
   launch fails, provide the safe complete link and exact manual next step.

Qualification paths follow the supplied and pinned frontend evidence. Inspect installed `commands onboarding --json` and target help; source is not installation evidence. Personal state uses `category list`, anonymous candidates use `category options list`. Reuse actual candidates and known filters; country is independent of SiteRegion/market. `category apply`/`market apply` prepare an original form; confirmed material writes use `form save/submit`. Website actions use `category page open --action apply|enrollment|market-apply|update|resubmit`, with zero-request `--dry-run` or inspected-link `--no-open`. Existing records require the original Identity and real status. There is no verified generic Identity drawer deep link; locate Identity/category/market on management and select the matching control. Opening leaves `submitted=false`; return to list/review after the user finishes. Entity materials use separate `onboarding entity form list/get/validate/update/submit` per `tts-developer-onboarding-guide/references/entity-workflows.md`, with private files, previews, original API effects and confirmed writes. App operations remain with `tts-app-manage`; eligibility questions use the onboarding guide or knowledge search.

For App details, replace `ID` with the confirmed GlobalService ID; never use
an App Key or LocalService ID. If no ID is known, reuse the supplied official
page URL or discover it only when CLI inspection is requested. Verified
`packageDrawer=scope|spi` opens the corresponding drawer on this page.
Add-market, seller-type edits, market deactivation, C2P and Listing
draft/translation/exposure may require the page in the current Toolkit.
Use `tts-app-manage` for source-backed checks; a grey button alone does not
establish its blocker.

For an existing App Secret, use `tts-app-manage` to reuse protected App-scoped
configuration or an existing App detail response; otherwise prefer the App
detail API through a supported controlled consumer. Secret create/list/revoke
are disabled; lifecycle/history absent from details remains unknown.
Existing `app detail` / `app settings get` internally saves a returned Secret
before redacted output; Agent sees only `credential` metadata. Explicit
`--env-file .env --yes` on the same detail command exports private configuration.
Check installed support; an old runtime is a version gap, not a default
request for the user to copy Secret. Follow the shared credential workflow
in `tts-open-toolkit`; secrets never enter chat, visible terminal input
or command arguments.

## Offer the available methods

1. Give the routed complete **Partner Center page** link so the user can open it and fill the form. Collect page-specific inputs only if the user asks for help with them.
2. For a mixed page/CLI request, use existing capability evidence or read-only `tts_open_toolkit commands --json`, then `tts_open_toolkit help <command...> --json` to verify a suitable **Toolkit CLI** command and its supported inputs. Inspect `executable`, `availability` and the help's requirements/reason, then check observed local platform or account restrictions; registration does not prove runtime access. State a concrete known blocker or mark availability unverified. Treat the table's command as a candidate until verified against the installed version. If no command fits, say CLI submission is unavailable or unverified and offer the page; do not invent a command or call a guessed raw API. If the CLI is not installed, show the known candidate as unverified without making installation a prerequisite for the page.
3. When the user chooses or has already authorized CLI work, follow the relevant business Skill. For App creation, use `tts-app-create` for live category selection, optional logo, dry-run validation, single submission and detail readback.

Offering methods does not authorize submission. A request to open a page
authorizes navigation; follow it without an extra method-selection question.
Preserve existing CLI confirmation and dry-run gates for login-ticket issuance
and business submissions.

When a required CLI operation lacks authorization, follow `tts-open-toolkit`
to recover it or explicitly guide `auth login`, then resume that operation;
do not silently switch to the page. For other CLI failures, report the observed
failure and offer the matching documented page link. Respect a Toolkit-only
execution constraint while still supplying the link. If a write may have
succeeded, inspect its returned ID or state before any new submission through
either method; never automatically retry a write to obtain a link.

Keep formal page links distinct from PPE API lanes. Do not invent PPE page URLs or promise a formal page writes to PPE. With a local Toolkit checkout, use its current bundled Skill and live CLI help; refresh an installed copy only when skill updates are authorized.
