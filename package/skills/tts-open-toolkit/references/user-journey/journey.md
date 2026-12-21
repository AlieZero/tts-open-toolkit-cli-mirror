# Journeys and next steps

A qualification draft satisfies only App creation's qualification prerequisite. Materials, submission/review, permitted configuration and code preparation may proceed in parallel. Delegate new sandbox creation to `tts-sandbox` to verify App/qualification/quota by target market, mode and actual entry; delegate products/orders to `sandbox-order-lifecycle`. Actual integration testing waits for the required shop, materials, permissions and credentials. Check publication prerequisites separately.

This is a goal-based dependency table, not mandatory sequential steps for every user. Match its conditions to the current object's state; source codes are in sources.md.

Read the [canonical developer lifecycle](../developer-lifecycle.md) for the overall route. Use this table only to locate current state. Reuse existing accounts, identities, categories, Apps and shops rather than repeating every stage.

| Stage | Starting condition | Required action | Completion result |
| --- | --- | --- | --- |
| 1. Prepare registration/login for the operation | Login required with no usable/recoverable authorization, or truly unregistered | Explicitly guide login when a command exists; delegate Toolkit login/refresh to `tts-open-toolkit`, then resume. General knowledge/link-only requests may skip | Verify website login, OAuth, business region and identity/application separately; do not infer business data center from entry |
| 2. Entity onboarding or new category | No qualification record, missing materials/submission or insufficient scope | Reuse records; save a qualification draft first only if no record exists. Track materials/submission independently | At least one draft permits App creation; record saving, submission and review separately |
| 3. Create/reuse App | App needed, with at least one qualification draft on the current account or reusable resources | Do not wait for qualification submission/approval; create/reuse alongside permitted configuration, coding and test preparation. Actual integration testing keeps its own prerequisites | App created and read back; publication still requires all applicable prerequisites |
| 4. Fill configuration gaps | Existing App with missing configuration/scope | Add only required permissions, Redirect URL, Webhook address/subscriptions, security IP or SPI. Handle entity qualifications separately from App scope expansion | Configuration/permissions effective; recheck review and shop authorization scope after changes |
| 5. Develop code alongside sandbox preparation | Code may be implemented first; shop Skill verifies new-shop region/mode/entry prerequisites | Create → activate/onboard → products/inventory/logistics → Core/Full ordering. Read existing orders first; wait only for actual dependencies | Record code, shop, materials, orders and credentials separately |
| 6. Verify shop authorization | Test shop exists; authorization insufficient | Reuse valid authorization; otherwise user confirms under the correct Seller Center account | Valid authorization and required scope verified for the same App/shop |
| 7. Integration testing | Code, materials, authorization and permissions ready | Verify functionality, target API, Webhook/SPI and necessary exception cases; fix issues and produce actual demonstrations | Expected scenario results and real review materials |
| 8. Applicable review | Integration testing complete; preparing to serve real merchants | Prepare materials early; perform only compliance, Listing and service/functional reviews required for this App/market. Check actual Seller Developer exemption conditions | Selected markets eligible for publication; Custom alone does not establish exemption |
| 9. Publish target markets | Publication conditions satisfied | Explicitly select markets, submit publication and query actual state | Selected markets actually live |
| 10. Integrate real merchants | App can serve this merchant | Production authorization, backend credential exchange and target API verification | Merchant can actually use App capabilities |
| 11. Ongoing maintenance | Production service started | Manage authorization expiry, permission changes, Webhooks and runtime failures | Continued service availability |

### Stage 1: Prepare login for the operation, then read necessary state

1. For personal next-step questions or business requests, determine whether login is required. General knowledge, public candidates and link-only requests may skip it. Register only if truly unregistered; if unknown, ask only for necessary gaps. Missing OAuth does not prove no registration. Global/TTP login and registration are interoperable; do not first ask for entity country, market or original login domain.
2. When Toolkit OAuth is required, check `auth status --json` and follow `tts-open-toolkit` to reuse/refresh. Explicitly guide `tts_open_toolkit auth login` if not logged in and credentials cannot be recovered, then resume the original task. Website login is needed only for the target page, not as a CLI authorization prerequisite. Missing authorization does not force a page route. Do not require onboarding submission before every authorization attempt or promise the server will always allow access.
3. Once authorized, read necessary identity/application facts; read Apps only for an App decision. Do not ask users for queryable state/IDs. Verify business SiteRegion from actual settled_area/cache, not login domain, country or market.
4. When developer onboarding is required, continue `tts-developer-onboarding-guide`'s **New developer flow** directly with the existing account, website login, choices and drafts. Confirm an undecided first business site and real category before materials. Ask only for missing business choices or actual form materials; do not require protected status reads, a registration/submission/review questionnaire or authorization-page diagnosis. Preserve the original task and avoid OAuth loops.
5. At least one real qualification draft permits App creation under its own conditions. If no record exists, first save/read back the minimum draft permitted by its current schema and backend; collect full submission materials later. Candidate templates and seller verification alone are not drafts. If self-developed verification only binds the seller, continue the original draft path without repeating it. Resolve different full returned seller-market sets by user acceptance or cancellation before continuation; keep the original target and do not automatically refresh. Cancellation does not undo accepted writes. Materials, submission and review proceed independently in parallel; publication still requires target-market prerequisites.

| Entry | Login | Registration |
| --- | --- | --- |
| Global | https://partner.tiktokshop.com/account/login | https://partner.tiktokshop.com/account/sign-up |
| TTP | https://partner.us.tiktokshop.com/account/login | https://partner.us.tiktokshop.com/account/sign-up |

ISV/Seller Developer, Custom/Public and merchant authorization are separate choices/facts. Interoperable login/registration does not make business pages, Apps, qualifications or markets interchangeable. See sources.md.

## Initial integration and App lifecycle

Use the account branches above during registration/login. Prepare access for the operation, verify business site/identity separately and continue from the current unfinished stage.

| Current situation | Action now | Entry/business Skill | Completion criteria and follow-up |
| --- | --- | --- | --- |
| No Partner Center account | Choose entry under registration/login rules, register and log in; then confirm developer identity/onboarding conditions | onboarding-guide; registration entries above | Access to own account; registration is not valid developer identity or Toolkit authorization |
| Existing account; target operation lacks login or state confirmation | Prepare required login. Reuse/refresh Toolkit authorization first; guide `auth login` only if unrecoverable, then read necessary state and resume. Knowledge/link-only requests may skip | Target page login; `tts-open-toolkit` for OAuth | Verify website login, CLI authorization and personal state separately; no new registration or original-login-domain question |
| Developer onboarding required | Continue its SOP with the existing account, website login, confirmed choices and drafts; confirm only missing business choices or actual materials | onboarding-guide; anonymous reads remain available | A real draft permits App creation under its own conditions; materials/review and permitted development proceed in parallel; authorization is obtained when needed |
| Qualification awaiting submission/materials, or rejected | Reuse the original draft and selected method. Collect missing required values/files, resolve field issues and submit locally within existing authorization; hand over only a confirmed unsupported step | onboarding-guide / knowledge-search; original page only for the chosen page method or a verified gap, with the same account/site/environment/application | Qualification approved for required role/market; saved form or accepted submission is not approval |
| Category under review, no additional-material notice | Continue OAuth/App creation while tracking review independently and preparing materials | open-toolkit, app-create and current application/home | OAuth/App creation parallel to review; separate review readback, no repeat submission or promised duration |
| Qualification field mismatch and locked page | Prepare a ticket draft under qualification-modification SOP; retain title keyword “修改资质” ("qualification modification"). User submits through official support | Q1; verified support entry | Recheck after support confirmation and resume original application; no account recreation or forced locked-field change |
| Category insufficient or user requests new category | Recommend/confirm category and materials by functionality/API, market, merchant type and entity qualification country. Existing choice may skip recommendation assessment | onboarding-guide + page-cli-guide | New category approved and available scope read back; App market expansion remains separate |
| Qualification draft exists; no suitable App or user wants new one | Check reuse/creation without waiting for submission/approval. New sandbox creation separately waits for target-market qualification approval | app-create + page-cli-guide | App creation does not satisfy sandbox/publication prerequisites |
| App exists; OAuth callback, permissions or configuration missing | Configure Redirect URL for the first target API and verify valid permission packages. Configure Webhook callback/subscriptions only if needed | app-manage + openapi-guide; existing App detail page | Consistent configuration readback and effective permissions; distinguish permission application from enablement |
| Sandbox needed; no usable development shop/account | `tts-sandbox` checks market, mode, entry gates and quota before creation/recovery. Explain official Full versus CLI App differences separately | Shop Skill + page-cli-guide; exact account pages and one-time login | Separate market qualification, creation, activation and onboarding confirmation |
| Shop exists; missing products/warehouse/stock or stuck order | `sandbox-order-lifecycle` reads current-action facts and fills gaps. Read existing orders precisely; do not recreate | Product/order Skill; exact Seller Center pages/readback | Actual product/logistics states, order/reverse IDs and results; do not retry uncertain writes |
| Development shop exists; call credentials missing or authorization testing needed | Check App scope. Default API testing to quick; use standard and page confirmation for merchant authorization testing | tts-sandbox credentials + page-cli-guide | Verify credential readiness separately from valid merchant authorization; opening a page is not completion |
| Development/sandbox preparation incomplete | Develop code alongside shop/scenario materials. Reuse Secret references/protected configuration under shared workflow; use a secure page if controlled tooling is unavailable | openapi-guide with code capabilities + tts-sandbox / sandbox-order-lifecycle | Converge when code, materials, permissions and credentials are ready; do not universally wait for publication |
| Code, materials and credentials ready; integration testing needed | Under authorization, verify business results, permissions, Webhook/SPI and necessary exceptions; fix issues and create real demonstrations | sandbox-order-lifecycle + openapi-guide; failures to log-diagnose + knowledge-search | Expected link results; sandbox simulation does not establish production behavior |
| App/market requires review; materials missing | Read actual requirements. Prepare materials early; demonstrations/screenshots/videos come from development/integration. Open complex forms on the website | app-release + app-manage + page-cli-guide | Distinguish complete materials, submission and approval; verify Seller Developer exemptions, not automatic Custom exemption |
| App under review or market rejected | Wait/recheck pending items; correct the rejected market's specific materials by reason | app-release + knowledge-search | Actual state change in relevant market; no resubmission of every market |
| Launch requested; publication conditions unverified | Check selected App type/markets: qualifications, publication-disabled flags, required compliance, Listing and applicable review. Handle only real blockers | app-release; detail-page candidates/preview | Verify actual live result only in explicitly selected markets; acceptance is not live |
| App can serve merchant; production authorization integration incomplete | Verify market/seller type/permissions and Redirect URL. Merchant confirms authorization; application backend exchanges/stores token securely | A1 + openapi-guide; authorization-manage for state | Valid authorization, successful backend credential handling and verified target API; Toolkit OAuth does not replace merchant authorization |
| Live App needs maintenance/recovery | Address only the current issue/change: renewal, permissions, logs, Webhooks or configuration. Keep existing objects | Relevant Skill; A2 for authorization failures | Original failure resolved or consistent change readback; no App recreation or unjustified authorization revocation |

F3 describes only its own creation entry's App/qualification gates. Consult the shop Skill for current entry differences; do not turn F3 into a global rule. After creation/activation/onboarding, hand off products/orders. Default API testing to quick; use standard only for merchant authorization tests, not every simulation.
F4/F5 support per-market publication and review-state boundaries. A1/A2 support authorization/diagnostic dependencies. Categories, materials, supported markets and quotas change; refresh official rules through the relevant Skill when used.

## Existing-App branches

| Goal | Check first | Next step |
| --- | --- | --- |
| Add market/seller type | Current scope, entity category/target-market qualification, editability, review reuse and compliance | onboarding-guide for qualification gaps; once satisfied, app-manage expands Market＋SellerType／Base, then rechecks review/authorization scope |
| Custom to Public | Current type, conversion eligibility and ongoing review/conversion tasks | app-manage public-upgrade, then Listing/review checks; no App recreation |
| Change live Listing | Current online/draft, market/language and editability | app-manage draft/Listing; separately check whether saved draft needs review/publication |
| Add API capability | Target API's permission package/type, application/effectiveness and existing merchant authorization scope | app-manage; guide reauthorization via A1/A2 when needed. Package name does not establish effectiveness |
| Authorization succeeded but API fails | Correct account/shop, market/seller type → permissions → authorization/binding → token/signing/callback | A2 + authorization-manage + log-diagnose + openapi-guide; fix only evidenced issues |
| Disabled button, insufficient permissions or no usable shop | Current object's error/conditions, main/member permissions and applicable SOP | knowledge-search; page entry is a method, not cause analysis |

## Resolve page entries

Prefer a safe `jump_path` returned by the current page or a verified page-cli-guide path. Do not treat `/api/...` as a page, guess unknown paths or assemble one-time ticket URLs.

| Task | Verified path | Region handling |
| --- | --- | --- |
| Home/qualifications | `/home`, `/approval/profile` | Verified Partner SiteRegion: ROW `https://partner.tiktokshop.com`, US `https://partner.us.tiktokshop.com` |
| Create App | `/service/create` | Draft permits creation; login entries interoperate, business region is read separately. Verify actual options/permissions/quota |
| Existing App | `/service/gather?service_id=ID` | Same region handling; ID is a confirmed GlobalService ID, not App Key or LocalService ID |
| Development-shop guide | `/v2_sandbox/guide` | Use sandbox-specific routing for the shop operation market |
| Development-shop accounts | `/v2_sandbox/config?activeTab=manage_account` | Retain `region=market-code` when known |
| Sandbox testing | `/v2_sandbox/config?activeTab=test_function` | Same as above |

Sandbox routing follows confirmed market: US uses `partner.us.tiktokshop.com`; GB/IE/ES/DE/FR/IT/PL/BE/NL/AT/CZ/GR/PT/HU use `partner.eu.tiktokshop.com`; other confirmed supported markets use `partner.tiktokshop.com`. Domain mapping does not prove market eligibility. For unknown regions, provide labeled complete links or ask only for this action's required region. Partner site does not replace shop market.

onboarding-guide/page-cli-guide provide registration/new-qualification regional paths. Initial onboarding and additional category qualification are distinct actions. Seller Center uses official redirects for the selected account or verified page commands, retaining merchant confirmation/readback.

## Command candidates to verify

Use only if CLI is selected and the installed version supports the command. Read `commands`, then relevant `help`; missing commands do not prove missing business capability.

| State to verify | Command candidate |
| --- | --- |
| Toolkit login | `tts_open_toolkit auth status --json` |
| Partner/personal qualifications | `account partner get`, `onboarding category list`, `onboarding category review get ID`, `account status check` |
| Category/market candidates | `onboarding category options list` |
| Entity forms | `onboarding entity form list/get/update/submit`; use the entity-form flow in `tts-developer-onboarding-guide` |
| Qualification application/correction | `onboarding category apply` / `market apply` prepare one form; material writes use `form save/submit`. Original website flows use `category page open --action apply|market-apply|update|resubmit`, followed by readback |
| Existing App | `app detail --service-id ID --json` |
| Configuration/permissions | `app settings get`, `app scope search` |
| Listing | `app listing get --service-id ID --json` |
| Publication candidates | `app publish --service-id ID --dry-run --json`; use only after help confirms read-only preview |
| Sandbox account | `sandbox account list`; market parameters follow help |
| Merchant authorization | Choose necessary reads from `commands authorization --json` |
| API/Webhook logs | Select from `commands log --json` under the relevant Skill |

Homepage `GetWorkBenchGuide`/`GetWorkBenchNewUserGuide` are frontend read sources, not invented CLI commands. If no query exists, inspect original homepage tasks.

## Example guidance

The user has an App and approved GB qualification, but no development shop:

> You can prepare a GB sandbox account now and complete testing as follows:
>
> 1. **Current: prepare a development shop.** Open https://partner.eu.tiktokshop.com/v2_sandbox/config?activeTab=manage_account&region=GB and select/create an account matching the scenario. Prepare the scenario, shop type and existing App to authorize; confirm account/shop usability.
> 2. **Once the account is ready: authorize the App.** Check its supported scope and complete merchant confirmation in the corresponding Seller Center. Confirm a valid authorization record for the same shop.
> 3. **Once authorization and permissions are ready: test API integration.** Prepare scenario materials and call the target API. Confirm expected query results and necessary callbacks.

If GB approval is user-reported, label it "based on the state you provided". If unverified, change the current action to checking qualification; do not assert that account creation is available.
