# TTS Developer lifecycle

This is the canonical lifecycle reference inside `tts-open-toolkit`.
Read it directly for overall planning; do not hand off to a separately installed
legacy lifecycle Skill. Delegate individual actions to the current business Skills.

Before personal-state reads or business execution, follow `tts-open-toolkit`'s
`references/capability-entry.md`: discover installed capabilities without login,
prepare required access, then execute and read back. Preserve this entry and
the page-transfer conditions when delegating to each stage Skill. General
planning and explicit page/link requests keep their direct routes.

## Module prerequisites

Read the [eight module prerequisites](developer-lifecycle/module-prerequisites.md) first.
Evaluate preparation, saving, submission, enablement, shop creation, actual
integration testing and release separately for the current action. One blocked
action does not stop unrelated modules. An existing draft allows App creation.
Delegate sandbox creation prerequisites to `tts-sandbox` for checks by mode,
region and CLI/page entry; do not require an API App uniformly for every entry.

Recommend the next action toward the user's goal, call the eight business
modules, then continue using actual results. Numbers locate responsibilities,
not sequential stages. Each business Skill's current sources govern its rules,
commands and API contracts.

For first onboarding, reuse the account and read its actual state. Explicit
`settled_area=0` plus the user's confirmed first `--site` enables existing
category forms. Independent entities use `entity form submit --initial`
after a live list confirms no matching record. Self-developed seller accounts
prefer `onboarding seller auto-settle`; necessary email/SMS verification uses
the shared seller send/verify commands. Keep unknown seller state and business
restrictions distinct. Read back actual site, binding, qualifications and
markets. For a first ordinary application, prioritize minimum permitted draft
saving/readback before full submission materials; use the current schema and
backend eligibility, not an invented minimum field list. Seller verification
may only bind the seller: continue the original draft path if qualification is
absent, without repeated verification. Compare the full returned seller-market
set with the requested set and ask for acceptance or cancellation on a
difference before continuation. Keep the original selection; cancellation does
not undo an accepted write and a mismatch does not trigger market refresh.
These branches preserve App development in parallel after a real draft or
existing qualification and retain market-refresh/publication prerequisites.

## Execution rules

For a new first category application, **save and read back the draft before
completing the remaining submission materials**. Use
`onboarding category form save --body-file FILE --yes`: the CLI sends
`is_draft: true`. Keep the minimum requirements from the actual form/server.
After the real draft is confirmed, continue the same application to complete
remaining fields, attachments and verification; advance permitted App/code work
in parallel. Only when submission requirements are met, use
`onboarding category form submit --body-file FILE --yes`, which sends
`is_draft: false`. Do not manually add this flag to the private form file.
Reuse an existing real draft or qualification instead of creating another.
Seller binding alone continues this draft path; independent entity submission
and automatic qualification approval retain their own existing contracts.

Draft values may stay empty, but the original field structure must remain.
Use the exported schema-backed fields rather than `form_info_list: []`;
inspect an unsupported schema before writing. Only actual server readback
establishes that the draft was saved.

For other failed logins or `invalid token`, delegate to `tts-open-toolkit`'s
`references/authorization-recovery.md`. Retain completed website login and the
current business goal; diagnose the reported stage instead of repeating OAuth.
Give one concrete action, entry and completion check, continue applicable
onboarding page steps, then resume the same task after access is repaired.

1. Read the [lifecycle guide](developer-lifecycle/lifecycle-guide.md),
   [parallel handoff](developer-lifecycle/parallel-handoff.md) and
   [eight module prerequisites](developer-lifecycle/module-prerequisites.md). Reuse the
   goal. For personal state, inspect local authorization and read facts needed
   for the current action. Refresh expired credentials first; call the account
   module only when credentials cannot be recovered. Avoid unrelated full inspections.
2. Route a single request directly to its module. Split a complete goal into
   relevant work items. Lead with one action per turn and state which result it
   advances; offer at most two related parallel items. A sandbox demonstration
   request does not automatically extend to publication.
3. For personal next-step guidance or business work, determine whether the
   target operation needs login. When it does and the tool offers login,
   delegate authorization checks and recovery to `tts-open-toolkit`. If not
   logged in and credentials are unrecoverable, explicitly guide `auth login`,
   then resume the original task and read necessary identity/application/App
   facts. General knowledge, public candidates and link-only requests may skip
   login. Missing authorization must not hide a local method or force a page
   route. Ask only for necessary information, intent or real candidate choices
   tools cannot obtain. Handle website login only when the target page needs it.
   For supported category forms, recommend local Agent/file handling when no
   method is selected and show the original page as an alternative. Reuse an
   explicit page choice. Missing materials stay on the same local track:
   collect actual values/files and use upload/save/submit within authorization.
   Declarative conditional attachments follow the current form's visibility
   and editability; collect missing deciding choices locally. A conditional
   field alone is not a reason to open a page.
   Before category submission, use `form validate`; `issues=[]` alone is insufficient.
   Resolve critical unknowns and required attachments. If only
   `email_verification_status_pending` remains, `form submit` may perform the live
   check within existing authorization; it requires `submission_ready=true`
   before writing. An unchanged compatible plain email is reused only after
   matching the current server form. Keep existing tickets intact. New or changed
   verification emails require `onboarding email code send` and `verify` with
   the main account; validate the newly exported form. Draft saving keeps its own requirements. The server
   still validates business rules, tickets and nonblocking format/byte notes.
   Transfer only a confirmed unsupported step; inspect uncertain writes or
   read-only reviews before further writes.
4. Follow `tts-open-toolkit` for account reuse and authorization recovery.
   When developer onboarding is required, continue
   `tts-developer-onboarding-guide`'s **New developer flow** directly with the
   existing account, website login, drafts and known choices. Ask only for
   missing business choices or actual form materials, without another OAuth
   attempt or authorization-page diagnosis. After a real draft is available,
   advance materials/review and App/configuration/code in parallel under their
   own prerequisites, then resume the original task.
5. Apply the eight module prerequisites: drafts permit App creation; for a new
   sandbox shop, `tts-sandbox` verifies target-market qualifications, quota,
   mode and entry gates. Official Full creation and the current CLI/guide have
   different App conditions. Publication requires all applicable prerequisites.
   Qualification submission/review, permitted configuration and code preparation
   may proceed in parallel. Wait only for actual dependencies. An empty filtered
   result does not prove the account has no drafts.
6. Business modules return the action, object, fact sources and observation
   times, waiting conditions and next check. Record submission, approval,
   saving, enablement, authorization and live status separately. A blocked
   field or market affects only dependent operations. Retain pending items and
   continue available work under the same goal while waiting.
7. Reuse existing authorization for the current object and write scope.
   Recommendations do not authorize writes across the lifecycle. Read back
   uncertain responses before proceeding; do not retry blindly. When a new
   instruction changes the current focus, preserve the original goal and
   application. Recheck only affected facts after account/App/market changes.
8. When the user asks to complete integration or a repair, read
   `tts-open-toolkit`'s `references/task-completion.md` by name. Complete all
   available reads, changes and preparation. Hand over only the minimum actions
   requiring the user or an administrator, then resume. Diagnose empty permission
   packages, redacted fields or ineffective updates before calling them platform
   blockers. Route guidance alone does not authorize writes or establish
   unimplemented automatic monitoring/recovery.

## Eight business modules and Skills

| Module | Skill | Completion evidence returned |
| --- | --- | --- |
| 1. Account and access preparation | `tts-open-toolkit` | Account, site and CLI/page access required for this operation verified; return to the original action |
| 2. Entity onboarding | `tts-developer-onboarding-guide`; use `onboarding entity form` for entity materials and `onboarding category` for category applications | Read entity and category objects separately; track updates, actual submission and review independently |
| 3. Category and regional qualifications | Qualification subflow in the same Skill; approved Seller Developers expanding markets use `market refresh` | Track review for ordinary applications; automatically fill qualifying missing Seller Developer markets and read qualifications back; App markets remain independent |
| 4. App creation and reuse | `tts-app-create` | Creation conditions met; target App reused or created and read back |
| 5. App configuration and scope | `tts-app-manage` | Required field saves, region/permission applications and enablement read back separately |
| 6. Applicable review and publication | `tts-app-release` | Record applicable review submission/results and actual live status in user-selected markets separately |
| 7. Sandbox shops, products and orders | `tts-sandbox` (shop creation) → `sandbox-order-lifecycle` (products/orders) | Verify creation/activation/onboarding/authorization separately; new materials require a usable shop, existing orders permit direct precise reads; resume after page return |
| 8. Code development and integration testing | `tts-openapi-guide` with code execution capabilities | Separate evidence for implementation/local checks and actual integration testing; demonstrations support applicable review |

For cross-module questions, use `tts-knowledge-search` to verify conditions and
remedies; use `tts-openapi-faq-index` for FAQ routing. Pages, authorization
queries, logs and feedback provide support as needed, not separate lifecycle
stages. Use `tts-page-cli-guide` for method choices or a page step satisfying
the shared transfer conditions,
`tts-authorization-manage` for authorization readback, `tts-log-diagnose` for
operational diagnosis and `tts-open-toolkit-feedback` for user-confirmed feedback.

Delegate individual API discovery, versions, call credentials and execution to
`tts-testing-tool` in module 8, where module 5's permission packages and module
7's shop preparation converge. Call only when the App can use the selected API,
matching unexpired Tokens and necessary cipher are available, and business
inputs are ready. Default to quick; use standard only for testing merchant
authorization. Opening a page does not establish ready credentials. Do not
automatically attempt calls or stop code preparation because call inputs are missing.

Use the business Skill directly when the stage is clear.
`tts-user-journey-guide` locates actions from current state. Load available Skills
by name; do not assume adjacent directories or automatically install missing dependencies.

## Continue the sandbox lifecycle

For a complete sandbox goal, read `tts-sandbox/references/lifecycle-routes.md`
and follow:

regional rule group → local/cross-border and special direction → Core/Full →
create or reuse → Core automatic onboarding readback / required Full KYC page
actions → regional and goal-specific settings → current action available.

Each business Skill owns its detailed rules; do not duplicate regional enums.
For an existing-order question, begin at order reads rather than new-shop or
new-material flows.

Read `sandbox-order-lifecycle/references/product-order-flow.md` for products and
orders, selecting relevant P product creation, I inventory/logistics, O order
creation, T forward and R reverse routes. For new Full products, default to
actual ticket login to Seller Center for creation/publication. For Core, choose
CLI or page using current generation capabilities. Full orders require actual
test-buyer checkout; a seller ticket does not replace buyer login. Expand the
complete flow for the user's goal, show completed/current/pending nodes and the
basis for skipped nodes, and advance available actions each turn rather than
only presenting a route plan.

The shop Skill returns market, Seller ID, Shop ID, Core/Full, SellerType, entity
location, activation/onboarding status and pending items. The product/order
Skill reuses these facts and handles specific gaps. For missing warehouses or
stock, provide the exact Seller Center page. Preserve the original object and
recheck action while under review or being created. When generation is
unsupported, reuse a SKU or create through the page first. Query uncertain
order writes before proceeding.

Page handoffs include the complete safe link, required one-time login, completion
criteria and readback on return. Verify Toolkit OAuth, Seller Center login,
quick credentials and standard merchant authorization separately. For actual
work already authorized, open the page, verify the target account and continue
available steps. Hand over only actions requiring the user, missing materials
or external review. A complete route document does not prove the entire
business flow has run; completion claims require actual evidence for each node.

## Identity and scope

- Verify Partner Center account login, developer qualifications, Toolkit OAuth,
  App and merchant authorization separately; none replaces another.
- Decide login requirements using the specific capability's authentication
  contract. Anonymous knowledge, document and registration-candidate queries do
  not require onboarding, login or Token refresh first. Personal review-state
  and identity operations still require valid identity.
- When developer onboarding is required, continue its SOP with the existing
  account, confirmed business choices and drafts. Public reads remain available;
  an anonymous rejection alone does not establish personal onboarding state.
  Qualification and App actions keep their own prerequisites.
- Global/TTP login state and registration entries are interoperable; reuse the
  user's selected entry. Verify business page/API SiteRegion using the account's
  actual settled_area, not login domain, entity country or service market.
- Seller Developer/ISV are entity identities; Custom/Public are App types.
  Assess them separately. Custom does not waive required functional review.
  Handle new entity-category qualifications separately from App expansion of
  Market＋SellerType／Base.
- Approved Seller Developers adding markets use the onboarding Skill's
  dedicated `market refresh` or the existing qualification page's refresh.
  Fill all missing markets according to seller and platform rules; there is no
  single-market selector and no new review submission. This ordinary L2 write
  requires neither `--yes` nor extra confirmation. Explain the scope, execute
  and read actual qualifications back. Ordinary categories use `market apply`;
  App scope is separate. Read state after failure rather than automatically resending.
- Check reusable qualifications or Apps for the current action. Apply only
  after confirming they are insufficient or the user explicitly requests an
  addition. When the user needs help choosing, recommend and explain options
  using functionality/API, market, seller type and entity qualification country;
  execute after the user chooses.
- Follow the [shared sensitive-return workflow](credential-handling.md):
  the Agent uses references/status; controlled programs store/use credentials
  under authorization. Secrets belong to Apps, merchant Tokens to AppKey+SellerID,
  and cipher to AppKey+ShopID. Reuse configuration or existing App details first.
  For missing Secrets, delegate supported controlled App-detail retrieval and
  storage to `tts-app-manage`. Call list only for multiple keys, rotation/status
  or historical queries. Record missing tool support as a capability gap and
  continue other preparation. Do not default to user page copying or let the
  Agent read actual values.
- Route single requests with a clear action directly to the business Skill;
  do not expand the task merely to show the complete lifecycle.

## Output

When a qualification draft exists and the current goal is development, state
that App creation/reuse is available and call the creation module. List materials
and submission as parallel work; do not make "submit first, then tell me" the
only next action.

Explain local account/authorization → API-observed progress → one recommended
step and its reason. Refresh expired credentials first; guide authorization
only when recovery fails, and check browser login separately when a page needs
it. Do not claim credentials are missing or the account changed without checking.
Classify candidates using actual fields and explain their business coverage.
Listing capabilities does not select all of them. For a selected category,
perform supported local form handling, or the explicitly chosen page flow, and verify materials/submission rather than
stopping at help or repeatedly asking for self-reported progress. Offer at most
two related parallel suggestions per turn. Do not choose a test target or PPE
environment without authorization or promise unimplemented monitoring.
