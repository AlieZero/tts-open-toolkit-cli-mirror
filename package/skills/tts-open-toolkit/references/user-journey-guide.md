---
name: tts-user-journey-guide
description: Guide TikTok Shop users to the next step from their goal and current state. Use for user journeys, what to do now, next steps, integration flows or blocked onboarding. Do not execute business writes from guidance alone.
---

# User journey SOP

Before personal-state reads or business execution, follow `tts-open-toolkit`'s
`references/capability-entry.md`: discover installed capabilities without login,
prepare required access and resume the original task. Preserve its page-transfer
conditions across Skill handoffs; general guidance and explicit page/link
requests keep their direct routes.

## Module prerequisites

Read the [eight module prerequisites](developer-lifecycle/module-prerequisites.md) directly and reuse its action prerequisites. A draft permits App creation and continued code preparation. `tts-sandbox` verifies new-shop conditions by market, mode and CLI/page entry; delegate products/orders to `sandbox-order-lifecycle`. Ask only for unknown information affecting the current action. Preparation does not prove creation or actual integration testing succeeded.

Explain what to do now for the user's current goal, then reassess the next step after completion.

When asked to execute integration or a repair, load `tts-open-toolkit`'s `references/task-completion.md` by name and delegate available work to business modules, rather than stopping at entry guidance. Hand over only necessary user/administrator actions. Preserve the original object, completed items and exact resumption action, then continue on return. Route or next-step questions alone do not authorize business writes.

The [canonical developer lifecycle](developer-lifecycle.md) defines the overall actions and dependencies. Read it directly; this reference locates actions from current user state and hands off business capabilities. The onboarding Skill handles its own module.

Recommend supported local Agent/file handling for category materials when no
method is selected; retain an explicit page choice. Reuse the draft, ask for
missing required values/files and continue local upload/save/submit within
authorization. Only a confirmed unsupported step transfers to its page.

For first onboarding, prioritize saving/readback of the minimum permitted draft
under the original schema and server rules before full submission materials.
Candidate templates and seller verification alone are not drafts. If
self-developed verification only binds the seller, continue the original
category draft path without verifying again. Compare full requested and
returned seller-market sets; on a difference, ask for acceptance or cancellation
before continuation. Preserve the original target and do not automatically
refresh markets; cancellation does not undo accepted writes.

For calling a specific API, use tts-testing-tool: read available versions and App permission packages, reuse/prepare a private session matching Shop, source site and market, then preview/call according to explicit intent. This capability belongs to development/integration testing. Route insufficient permissions to App management and missing new shops to sandbox preparation; code preparation may continue in parallel. Default to quick; use standard only for merchant authorization testing. Without a request for an actual call, provide guidance without automatically trying a call.

Use guided explanations: explain the step's purpose and basis before asking for unconfirmed information. List numbered steps with dependencies for the user's goal, including action, entry and completion criteria; identify the current step and subsequent conditions. Reuse known facts rather than asking users to choose unexplained terminology.

For personal next-step questions or business requests, first determine whether the target operation needs login. When it does and a login command exists, follow `tts-open-toolkit` to check/recover authorization. If not logged in and credentials cannot be recovered, explicitly guide `auth login`, then resume the original task. General knowledge, public candidates and link-only requests may skip login. Missing OAuth must not hide local methods or force a website route. Read necessary identity/application and App facts for personal-state decisions; do not first ask users to report login/review progress. Handle website login only when needed by the target page. Verify OAuth, business region and qualifications separately.

When developer onboarding is required, present the business action and follow `tts-developer-onboarding-guide`'s **New developer flow** directly. Reuse the existing account, website login, known choices and drafts; ask only for missing business choices or actual form materials. Do not expose upstream error names or require another OAuth attempt or authorization-page diagnosis. After a real draft is available, materials/review and permitted App/configuration/code work proceed in parallel.

Delegate onboarding to current commands/help. After site/category confirmation, navigate, explain materials and read back. Classify real candidates and explain coverage; examples do not establish choices. First identity onboarding uses the entity/market recommendation; established identities use actual settled_area/cache, without asking the original login domain. If candidates require a page, inspect them at the confirmed site and recommend before materials.

## 1. Locate the goal and state

Reuse confirmed conversation facts, user-provided pages and query results. Ask only for gaps that change the next step.

| Assessment | Facts to retain |
| --- | --- |
| Goal | Initial integration, a specific API call, sandbox testing, launch, market expansion, existing-App maintenance or diagnosis |
| Needs | Functionality/API, other merchants versus own shops only, merchant type and entity qualification country |
| Identity | ISV, Seller Developer or actual page role; whether main-account/member permissions are confirmed |
| Region | Record login entry, actual business region, registration country, App service markets and test-shop market separately |
| Object | Current App, selected markets, shop/seller and permission packages; do not guess IDs when no object exists |
| Progress | Separate state/evidence for qualifications, App configuration, permissions, sandbox, review, compliance, publication and merchant authorization |
| Blocker | Original error, rejection reason, incomplete item or missing evidence; label confirmed, user-reported or unverified |

General-flow/link questions may use known information without mandatory login. For personal next-step guidance, prepare access for the operation and read only the minimum necessary personal state. Do not collect every ID first or require website login before local OAuth. If a read fails, explain the evidence gap and continue applicable authorization/page checks, rather than stopping at a state questionnaire.

Do not equate developer identity with Public/Custom App type. Guide other roles using actual homepage tasks and relevant knowledge SOPs; do not force TSP, Agency or Creator users into App development.

## 2. Verify the evidence

Read relevant rows in [Journeys and next steps](references/journey.md). For state meanings or business prerequisites, use `tts-knowledge-search` to read applicable SOPs. Search on operation errors, disabled buttons, restrictions or insufficient permissions, even within another Skill. Search with "target action + original symptom + known market/role/environment", excluding credentials and irrelevant identifiers.

| Fact needed | Source and handling |
| --- | --- |
| Actual progress | Latest business query or original page state, rejection reason and pending work; retain object/query time |
| Prerequisites, rules and remedies | Applicable official knowledge SOPs; state version boundaries for historical summaries |
| Page buttons and navigation | Current page, verified frontend or `tts-page-cli-guide` |
| CLI commands and parameters | Installed version's `commands` / `help`; reference commands are candidates only |
| Exact API, signing, fields or protocol enums | `tts-openapi-guide` and OAS |

See [Sources and evidence boundaries](user-journey/sources.md) for the source index and frontend checkpoints. Frontend source explains flows, not the deployed production version or personal eligibility. Visible buttons, completed icons, default task lists and success messages alone do not prove business completion. Missing homepage guidance does not prove everything is complete.

## 3. Select the current action

For other failed logins or `invalid token`, use `tts-open-toolkit`'s
`references/authorization-recovery.md` and the CLI's safe recovery metadata.
Retain completed website login, selected account and business context; do not
repeat OAuth across subsequent commands. Diagnose the reported failure stage,
then give one exact action, entry and completion check. Continue the existing
onboarding page when appropriate and resume the original task after access is
repaired; `authenticated=false` does not establish website logout.

If a qualification draft exists and the goal is development, state that App creation/reuse is available and call the creation module. List materials/submission as parallel work. Only save a new draft if no qualification record truly exists; read back and continue immediately without waiting for submission. Make materials submission the primary action only when explicitly requested.

1. Prioritize the current goal; do not start every issue from registration.
2. Work backward from the goal to the nearest incomplete, rejected or unverified dependency. Assess the selected App, markets and shop separately, not as one site-wide progress state.
3. Give the corresponding repair for a clear rejection reason. If unknown, query state or search first. Do not assert "no qualifications", "missing AM" or "must register again" without evidence.
4. During category review with no request for additional materials, explain the recheck entry and continue OAuth/App creation without waiting for category approval. Read available scope after automatic approval. Advance code, sandbox and material preparation under their actual permissions; demonstrations come from integration testing. Do not promise review timing or suggest repeat submissions without evidence.
5. Highlight the available current action and expand the goal's subsequent route in numbered steps, with the number determined by the actual flow. Give action, entry and completion criteria for each, and mark unmet later prerequisites. For a complete SOP request, provide the complete relevant route without repeating completed stages.
6. Do not repeat completed registration, App creation, live Listing or valid authorization. For an existing App, use the relevant branch for new markets, permission changes, Custom-to-Public conversion or draft updates.
7. For contradictory states, check the same object, market, environment and query time first. If unresolved, label unverified and give the next check that distinguishes causes.
8. If ISV is confirmed but its application category is not selected, proactively use onboarding to understand needs, verify real candidates and recommend; do not wait for a category question. Reuse purpose, entity and market; ask only for functionality affecting the recommendation. Explain exact category names, business coverage, reasons and materials, then guide forms after selection. Recommend other identities, App types/scopes by needs while reusing choices. Recheck applicable review and shop authorization scope after configuration/permission changes.

## 4. Hand off specific capabilities

Load only available business Skills needed for this request. First assess the operation's access requirements, then read necessary state, select a method and delegate the business action. Present methods without waiting for login; prepare protected-read authorization as needed. Return to knowledge search on errors.

| Current work | Skill |
| --- | --- |
| Complete lifecycle or cross-stage flow | Read [Developer lifecycle](developer-lifecycle.md) directly |
| Entity materials, new category or developer type | `tts-developer-onboarding-guide` |
| Developer onboarding required | `tts-developer-onboarding-guide` onboarding SOP |
| Business conditions, disabled buttons, errors or rejection reasons | `tts-knowledge-search` |
| Page entries, complex forms or verification after browser return | `tts-page-cli-guide` |
| New App | `tts-app-create` |
| Configuration, permission packages, Listing, Webhook, compliance, new markets or Custom-to-Public conversion | `tts-app-manage` |
| Review materials, publication eligibility or selected-market launch | `tts-app-release` |
| Development-shop creation, test accounts, activation/onboarding or authorization | `tts-sandbox`: process by region/mode/entry, recover existing shops and return usability/pending work |
| Sandbox products, inventory/warehouses/logistics, ordering or order state | `sandbox-order-lifecycle`: reuse materials, fill gaps and handle forward/reverse flows; provide exact pages/login and resume the same object |
| Code development, exact OpenAPI, signing or Webhook/SPI contracts | `tts-openapi-guide` with current code execution capabilities |
| Merchant authorization records, scope or expiry | `tts-authorization-manage` |
| API request or Webhook delivery failures | `tts-log-diagnose` |
| Toolkit installation, updates or its own OAuth issues | `tts-open-toolkit` |

For sandbox goals, read the shop Skill's lifecycle-routes.md and the product/order Skill's product-order-flow.md. Select region/direction/mode before presenting a resumable route. Read back Core automatic onboarding; use actual ticket pages for required Full KYC and new-product publication. Follow separate product, inventory/logistics, order-creation, forward and reverse routes. Links/previews do not complete page tasks; identify remaining nodes while awaiting the user/review.

These are named business dependencies, not necessarily adjacent installed directories. If a Skill is missing, prefer existing official docs and command help. If verification is impossible, provide verified page entries/manual steps and explain gaps; do not install automatically or construct raw API calls.

## 5. Give concrete guidance

Answer in the user's language. Lead with the current action and evidence, then list steps for this goal:

> You are at [stage], based on [specific state/completed action].
> First, [action], because [prerequisite it satisfies for this goal].
>
> 1. **Current: [action].** Start at [complete page link/verified command], prepare [minimum materials], and confirm completion through [specific state/query result].
> 2. **Afterward: [next action].** Once [prerequisite] is satisfied, use [entry] and confirm [result].
> 3. Continue the relevant actual flow. Ask only for [unknown information that changes the next action].

For real blockers, give a remedy or next check. Otherwise omit empty fields/internal analysis. Use steps for the goal and compact tables for options; do not add unrelated pending work. Cite business rules when needed. Code repository links, PSMs and internal approval/database procedures are not external-user action entries.

If CLI/page methods both exist and the user has not chosen, follow `tts-page-cli-guide` with a compact method table. Offer this choice before collecting App creation inputs. Reuse the selected method; guide login and resume if authorization is missing, without changing to a page on your own. Global/TTP login and registration are interoperable; verify business region separately. Register only if truly unregistered. Choose ISV for serving other merchants and Seller Developer for own-shop tools only; assess Custom/Public separately. See [sources.md](user-journey/sources.md) for sources and boundaries.

## 6. Reassess after completion

When the user says "done", read results for the same object or continue from their explicit description, distinguishing verified/unverified facts. Page opening, submission acceptance, review approval, market launch, merchant authorization, token exchange and successful API calls are distinct outcomes.

Guidance alone does not authorize submission, publication, permission changes or account binding. For an authorized specific action, continue the business Skill's existing preview, confirmation and readback flow without adding approval gates. Follow the [shared sensitive-return workflow](../../../skills/tts-open-toolkit/references/credential-handling.md): controlled programs store/use credentials under authorization; the Agent receives only references/status, not actual values. Secret belongs to App, merchant Token to AppKey+SellerID and cipher to AppKey+ShopID. Use a secure page or application backend only when tools lack support. Keep plaintext out of conversations, Skills and handoffs.
