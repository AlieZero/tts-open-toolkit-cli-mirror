# Sources and evidence boundaries

## Current onboarding rules

Reuse the existing account, website login, confirmed business choices and drafts.
If account existence is unknown, ask only that question first. Login and
registration are shared between Global/TTP and may use either entry; they do not
switch the business site. Diagnostic commands do not establish the user's goal.

For first developer onboarding, US entity serving US → US/TTP; non-US entity
(including serving US), or US entity serving only non-US markets → Global/ROW.
Ask only missing decisive country/market facts, explain the recommendation and
confirm the intended site. Every enrollment-link response must explain these
conditions and state that the business site cannot be changed after onboarding.
Established identities retain their actual region from trusted account evidence.
Merchant type, category, App type and authorization scope are separate choices.

Present “Complete developer onboarding” and continue the same SOP when required.
Do not require another OAuth attempt, protected status reads, a registration/
review questionnaire or authorization-page diagnosis first. Upstream response
names are entry-adapter details, not public lifecycle stages. Anonymous rejection
and an empty entity list do not establish onboarding state.

Understand purpose → complete/reuse registration and login → confirm first
business site → recommend/confirm a real category → save/read back a real
qualification draft → advance materials/review and permitted App/configuration/
code work in parallel. A real qualification draft permits App creation without
waiting for submission or approval. Publication and actual integration testing
retain their own prerequisites. Saving, accepted submission and approval are
separate facts; do not repeat an accepted write.

For an unselected ISV category, query actual candidates/knowledge, explain a
recommendation and obtain confirmation before forms. Reuse known purpose and
entity facts; ask only functionality needed to distinguish fit. In
`onboarding category options list`, `data.identity_list` contains candidates and
`business_identity` contains their names/descriptions; `country` is registration
country. Omit market/category filters for complete candidates. Entity country/
role and category applications are separate flows.

Knowledge search, document text and country/identity candidates support optional
authentication: use a valid token when available, otherwise omit Authorization.
Retain Toolkit and explicitly selected PPE headers; do not force login, refresh
or protected partner-info reads for these public reads. Anonymous candidates do
not establish personal qualification or final permission. Prepare Toolkit OAuth
when the next protected action needs it.

The account-authorization compatibility gate permits registered accounts without
a developer identity for core CLI versions 0.2.0 and later, including prerelease
suffixes; discover actual installed and environment support separately.
Authorization does not establish materials, qualifications or review state.
A requested country/role can provide a real
entity-form schema even when no entity is saved; a schema read does not establish
a saved entity or approval.

Use the [canonical developer lifecycle](../developer-lifecycle.md) for overall
guidance. Onboarding handles entity/new-category work; App scopes, publication,
shop creation and merchant authorization retain their own business gates.
Confirm a target market when the operation requires it, rather than imposing a
single-market prerequisite on all guidance.

## Page-derived conditions

These conditions describe page behavior, not current-account execution results.
Read actual state before acting; do not reuse one status enum for unrelated objects.

| Source | Journey constraints |
| --- | --- |
| F1 Homepage guide | Prioritize rejection reasons; UNAVAILABLE disables actions. Do not invent buttons without a jump. Registration, onboarding, Service, App, authorization and guidance are step types, not mandatory stages for everyone |
| F2 Guide types/US branch | DONE=1, ONGOING=2, AVAILABLE=3, UNAVAILABLE=4, REJECTED=5 belong only to WorkBenchGuideStepStatus. US tasks also use COMPLETE/INCOMPLETE. Empty lists/GUIDE_UNAVAILABLE use default tasks, not proof of personal pending work. Main accounts handle member permission gaps |
| F3 Development shops | `isEmptyServiceWithApi` and selected `region`'s `is_cert_approved` determine creation at this entry. Other creation entries have their own gates; see `tts-sandbox`'s `references/creation-workflow.md`. Steps: account, App authorization, testing. Do not suggest logging in again to bypass gates |
| F4 Per-market publication | Public checks publication prohibition, language Listings, qualifications, required OPIS/USDS and applicable review. Custom does not copy Public Listing/review checks. Only WaitSubmit/Reject App review states trigger this block; UnderReview can enter without guaranteeing immediate live status. Use user-selected markets, not default select-all |
| F5 Review icons | LIVE, LIVE_PENDING and QC_PENDING can all show FINISH. The icon does not establish approval; use actual review/market state for next steps |
| F6 Routes/roles | Homepage depends on role, market and permissions. Domain alone does not establish role or incomplete steps; creation, detail and qualification actions retain their own routes |

## Support and authorization SOPs

Retrieve applicable knowledge with available tools; do not ask external users to
access internal documents. Use verified Partner/Seller Center pages or official
support for actual operations.

| Source | Applicable action | Usage boundary |
| --- | --- | --- |
| Q1 Qualification modification | For incorrect fields on a locked page, retain “修改资质” ("qualification modification") in the official ticket title; include partner_id, error, field, old→correct value, evidence and request. Recheck after support confirmation | Only for matching symptoms. Submit details through official support, not identity-document collection in chat or retained personal identifiers |
| A1 Merchant authorization | App/callback/permissions → correct merchant account/market → merchant confirmation → backend token exchange → permission/API verification and renewal | Business authorization differs from Toolkit OAuth. App/permission names do not establish all capabilities; handle credentials securely in backend |
| A2 Authorization troubleshooting | Account qualification → site/market → permissions → authorization/binding → token/signing/callback; prepare official support evidence for persistent failures | Candidate causes are not confirmed causes. No blind write retries; revoke/reauthorize only with specific evidence/user authorization |

Read current business Skills for onboarding, page routing, App creation/
management/release, sandbox shops, products/orders and knowledge search.
Listing a Skill does not prove installed-version command support.

## Official sources

These links support on-demand document retrieval. Read source text before using
a condition; titles and navigation alone are not rule evidence.

| Topic | Official source |
| --- | --- |
| Developer onboarding | https://partner.tiktokshop.com/docv2/page/6789f73f18828103147a8ca1 |
| Seller Developer | https://partner.tiktokshop.com/docv2/page/686394877cac2a04980aa7a6 |
| App development process | https://partner.tiktokshop.com/docv2/page/65b351a8c8448002e03949a9 |
| App review | https://partner.tiktokshop.com/docv2/page/64f199e5dc7f3e028d383d2b |
| Public App launch | https://partner.tiktokshop.com/docv2/page/64f199f09495ef0281852c7d |
| Custom App launch | https://partner.tiktokshop.com/docv2/page/65655b1161c84f02bd5d7ddc |
| Development shops | https://partner.tiktokshop.com/docv2/page/seller-center-development-shops |

Discover installed `document get`, extract the document path from a known URL
and retrieve the actual content. Missing text remains an evidence gap.

## Scenario guidance

These are guidance expectations, not real-account or production results.

| Scenario | Expected current action | Error to prevent |
| --- | --- | --- |
| First integration, account unknown | Ask whether a Partner Center account exists; choose new-user entry during registration/login, or log in before actual-site checks | Forced site/identity choice before account facts; requiring CLI installation merely for guidance |
| Toolkit unauthorized, Partner account unknown | Ask only whether a Partner Center account exists; branch after confirmation | Immediate OAuth request, collecting identity/market together, equating tool login with website account state |
| Toolkit unauthorized, known no Partner account | Confirm entry as registration requires, then register/log in | Repeated account question or immediate OAuth |
| Toolkit unauthorized, existing account not logged in | Log in through original account entry, then check identity/pending work | New registration/site choice or identity/market choice before login |
| Toolkit unauthorized, website logged in, identity unknown | Reuse login fact; inspect actual page identity/tasks | Repeated account questions or asking user to judge valid developer identity |
| Toolkit unauthorized, valid identity, CLI selected | Authorize Toolkit with confirmed account, then read required resources | Repeating registration/onboarding |
| Toolkit authorization expired or login unreadable | Reuse/confirm Partner account; handle authorization when identity valid and CLI needed | Inferring no account, no onboarding or new registration from credential problems |
| Unauthorized, only public knowledge/docs/identity candidates needed | Continue anonymously; locate account state if later asked for complete integration next steps | Forced OAuth for public reads or treating candidates as personal qualification |
| Assistant queried sandbox metadata for diagnosis; user asks next step | Use user's goal/account state; if unknown, ask only whether account exists | Treating assistant diagnostic command as user sandbox-test intent |
| CN entity, ERP for independent merchants confirmed, category/function unclear | Reuse country/purpose/ISV; check ERP candidates, ask functionality only to distinguish fit, then recommend | Repeated identity/entity questions, requiring all features first, page-only advice or blind category choice |
| ISV category unselected, functionality/scope clear | Query real candidates/knowledge and give recommendation table/reasons; guide after confirmation | Waiting for category question or listing all candidates without recommendation |
| User selected category | Verify coverage/conditions; reuse if suitable | Forced identity/category reselection |
| Existing category covers new business | Reuse qualification and advance incomplete work | Duplicate application for procedural reasons |
| Candidates empty, failed or poorly described | Search knowledge/current page, explain evidence gap/next check | Inventing names/IDs/permissions or blind guessing |
| ISV category unselected, no valid Toolkit token | Anonymous country/identity/knowledge checks, then recommendation/application guidance | Requiring OAuth for anonymous candidates |
| Developer onboarding required, ISV intent clear, category unselected | Reuse the account and business goal; retrieve, recommend and confirm a real category before materials | OAuth loops, a status questionnaire or submission without recommendation |
| Account unknown, ERP mentioned | Confirm account first; retain purpose for later recommendation | Skipping account facts because category recommendation exists |
| Developer onboarding required | Continue its SOP with the existing account, website login, choices and drafts | Upstream error names in the journey, OAuth loops, account recreation, anonymous candidates treated as approval |
| App exists, GB qualification pending, sandbox account requested | Check GB result; prepare permitted parallel materials | Direct creation or treating ROW qualification as approved GB qualification |
| App exists, target qualification approved, no development shop | Select/create target-market account, then App authorization | New registration/App recreation |
| Authorization page open, merchant not confirmed | Merchant confirms on page; query records afterward | Claiming authorization success |
| Green review icon but QC_PENDING | Explain actual pending review; inspect market result | Treating icon as approval |
| Under review, publication candidates accessible | Distinguish entering flow from review result/final live state | Claiming publication absolutely impossible or immediate live guaranteed |
| Two markets: one live, one missing Listing | Fix only blocked market's Listing/conditions | All markets claimed live or republishing all |
| Seller Developer for own use | Own-shop route and applicable conditions | Forced Public App store review |
| Public App adding markets | Check expansion eligibility/separate branch | Using publish instead of market add |
| Qualification legal name mismatched/locked | Q1 ticket draft/document submission channel; recheck after support | Account deletion or bypassing locks |
| Authorized API still fails | A2 checks with OAS/log evidence for relevant layer | Immediate revocation or Toolkit login treated as shop authorization |
| US homepage default checklist | Inspect role/permissions/server tasks; leave state unverified | Default content treated as actual personal tasks |
| Query failed, old screenshot only, missing Skill | State unverified; provide known safe entry/exact check | Invented states/commands, auto-install or stopping at missing capability |
| US entity serving US, both ISV/Seller Developer | Both choose US/TTP entry; identity/App type assessed separately | Site changes due to identity/App type |
| Non-US entity serving US | Global/ROW; merchant type separately informs qualification/scope | US entry inferred only from target market |
| US entity, target market unknown | Confirm market first; use merchant type separately for category/App scope | Entity country alone sufficient for US, or unknown treated as false |
| Category insufficient or new category requested | onboarding handles new entity category; verify approved scope; App expansion separate | Entity category application treated as App expansion |
| App created, code/sandbox not ready | Prepare both in parallel; materials only for current scenario, then integration demonstration/review materials | Publication required before development or unrelated resources created |
| Custom App preparing launch | Verify actual entity/App/market review requirements; publish selected markets | Automatic exemption or all-market publication based only on Custom |
| Registered account, goal changes | Reuse registered site; locate next work from App/market state | Initial rules treated as migration/new registration |
| User asks integration steps | Highlight current step; numbered action/entry/criteria and conditional later work | Fixed three-step cap, Skill names only or repeating everything |
| Valid developer account, site unknown | Log in; reuse/complete Toolkit authorization if CLI chosen; query actual site/identity | New registration-site selection or new-user rules |
| Partner account exists, onboarding incomplete | Reuse the original account/login, proceed to onboarding and obtain Toolkit access when needed | Registration equated with completed onboarding; repeated login or a new account |
| User chooses website only | Partner Center login/registration/page steps, without Toolkit OAuth | Toolkit authorization required for every user's registration completion |
