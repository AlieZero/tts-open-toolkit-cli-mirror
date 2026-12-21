---
name: tts-developer-onboarding-guide
description: Guide registration, entity materials and category qualifications. Use for onboarding, entity information, new categories, self-developed market expansion. App markets use tts-app-manage; full plans use lifecycle guidance.
---

# TTS Developer Onboarding Guide

For business tasks, first follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover without login, prepare access only for protected steps and retain
explicit page choices. When developer onboarding is required, continue
**New developer flow** with the existing account and confirmed business choices;
present the business action without an upstream error name.

## New developer flow

Reuse completed steps and known choices. Guide the next missing business
decision instead of asking the user to guess technical terms or page origins.

1. **Understand the purpose.** Tools only for the user's own operated shops follow self-developed; software/services for other merchants follow ISV. Reuse an existing identity or confirmed intent. ERP alone does not determine the identity, business site or category.
2. **Complete registration and login.** Reuse an existing account and website login. Global/TTP registration/login interoperate; choosing that entry does not choose the onboarding business site. Obtain Toolkit OAuth only when a necessary operation needs it.
3. **Recommend the onboarding site.** For first developer identity onboarding, use the business-site rule below. In the same response as any Global/US enrollment link, explain that the business site cannot be changed after onboarding, show the applicable conditions and recommendation reason, and obtain the user's site choice unless already confirmed. Ask only for missing decisive entity country/target markets. Do not require an unestablished `settled_area`, another OAuth attempt or a blind Global/US choice. For an already established developer identity, reuse its actual business region instead.
4. **Recommend and confirm a real category.** For an undecided ISV category, use the candidate workflow below to explain business coverage, market scope and materials before collecting application inputs or submitting. Reuse known functions and choices; candidates can be read anonymously.
5. **Save the first usable draft through the selected branch.** Read `account partner get` and existing qualifications. An explicit `settled_area=0` plus the user's confirmed `--site` enables only the onboarding flow; missing fields or a login domain do not establish it. For ordinary categories, use `onboarding category apply … --output FILE`, retain the original schema and existing values, then `form save` with only the current draft's actual requirements. Do not collect all submission materials first. Minimum fields and low-threshold eligibility depend on the current form and server; never invent a universal short form. A candidate template is not a saved draft: read back the same account, actual site and application after saving. For an independent entity, use the original form and `entity form submit --initial` only after the live list confirms no matching record. Reuse existing records, choices and explicit page handling; transfer only a verified unsupported step. Confirm the site before the first write because it may fix the business region.
6. **Resolve self-developed seller results before continuation.** Follow [seller onboarding](references/seller-workflows.md): a confirmed seller account prefers `onboarding seller auto-settle`; use email/SMS only for a verified seller-linkage need. Seller verification can complete binding without creating a qualification or draft. Read both separately; if only binding exists, continue the original category form and save its minimum permitted draft instead of repeating verification. Compare the full returned seller-market set with the requested set. If different, show both and ask whether to accept the actual markets or cancel further onboarding before continuing. Preserve the original selection; do not automatically replace it, refresh markets or claim cancellation rolls back an accepted write.
7. **Advance materials and development in parallel.** After the real draft or an existing qualification is available and any seller-market difference is resolved, progress both tracks below. Do not wait for full materials, submission or review approval before permitted App creation/configuration/code work. Read back each track separately; sandbox creation, actual integration testing and publication keep their own prerequisites.

For a new first category application, draft saving is the required first
material write: `onboarding category form save --body-file FILE --yes` sends
`is_draft: true`. Read back the real draft, then continue its remaining fields,
attachments and verification. Do not start with review submission or wait for
all submission materials before this draft save. When the remaining submission
requirements are met, `onboarding category form submit --body-file FILE --yes`
sends `is_draft: false`. The CLI controls this parameter; never add it to the
private file. Reuse existing drafts/qualifications; seller binding alone is not
a draft. Independent entity submission and automatic qualification approval
keep their existing contracts.

Keep the original field structure even when draft values are empty; never
send `form_info_list: []` as a substitute. `apply/get` initializes supported
schema fields when there are no stored fields; legacy empty draft saving
rechecks the fresh form and restores that structure without inventing materials.

| Parallel track | Actions after a real draft exists |
| --- | --- |
| Materials and review | Complete missing fields/uploads → validate the newest private form → for a new or changed verification email, use `onboarding email code send` then `verify`; only pending stored-email reuse continues to the live submission check → submit for review → track results/correct rejections. See [form handling](references/form-automation.md) for private inputs and recovery. |
| App and development | Create/reuse an App → configure permitted settings → develop code |

Show current progress and the next action for each relevant track. A material
or review blocker does not stop permitted development; saving, submission,
approval and development completion are separate facts.

### Choose the first business site

Apply this only when establishing the first developer business site.
Reuse an established identity's actual site and an already confirmed choice.
Explain the applicable row and recommend its full enrollment
link from `tts-page-cli-guide`; confirm the recommendation rather than simply
offering two unexplained pages.

Whenever presenting a Global/ROW or US/TTP enrollment link, explicitly state
in the user's language: **The onboarding business site cannot be changed after
onboarding.** Include the actual decision conditions and why the recommended
site fits the known facts in that same response, even if the site was chosen
earlier. Shared registration/login and the OAuth origin do not change this
business-site restriction. Do not ask again for an already confirmed choice.

| Entity and intended service market | Recommended first site |
| --- | --- |
| US entity serving the US market | US / TTP |
| Non-US entity, including one serving the US market | Global / ROW |
| Serving only non-US markets, such as MY, SG or UK, regardless of entity country | Global / ROW |
| A necessary condition is unknown | Ask for the missing entity country or target markets, then recommend; unknown is not non-US |

For a known MY-only goal, recommend Global directly; entity country is not
needed solely to distinguish the site. For a US-market goal, verify entity
country before recommending US; serving US alone does not satisfy the US row.
For both US and non-US goals, explain the applicable conditions and confirm the
intended onboarding site, keeping the markets' qualifications, Apps and
authorization scopes separate. Do not imply that changing login domains
switches business sites or makes another market available.

For example, with a confirmed MY goal:

> You plan to serve MY merchants, so I recommend Global/ROW:
> https://partner.tiktokshop.com/approval/profile/apply-certificate.
> The onboarding business site cannot be changed after onboarding.
> US/TTP applies to a US entity serving the US market; your MY-only goal
> follows Global. The login/OAuth domain does not determine this choice.

Reuse known country/markets. A known non-US entity already supports Global;
do not ask markets solely to choose its site. Merchant type remains a separate
qualification/scope decision. For existing developer identities, actual
`partner_info.settled_area` or its trusted current-account cache determines
business routing; this first-site recommendation does not migrate an account
or establish protected API access. See the
[confirmed decision source](../tts-open-toolkit/references/user-journey/sources.md).
Documented link-only requests need no identity/category questionnaire.

## Module Prerequisites

Entity onboarding requires registration and login, then identity/category selection according to confirmed intent. Keep draft saving separate from submission with complete materials, and reuse existing records. For category/regional qualifications, new categories follow actual form conditions; ordinary-category market expansion requires verified approved qualification and a located Identity. Self-developed market expansion requires approved self-developed qualification and an associated Seller, using the dedicated scope refresh. A draft permits App creation, but a sandbox shop in the target market must wait for the corresponding qualification to pass. Original and modification reviews are independent.

This covers entity materials and category/regional qualifications. First-time applications remain business actions, not a mandatory authorization stage. Reuse the confirmed account and access and fill gaps only for the current application. Read the [canonical developer lifecycle](../tts-open-toolkit/references/developer-lifecycle.md) for the overall path; delegate App creation, configuration, development, sandbox and publication to their corresponding business Skills. Self-developed/ISV is developer type; Custom/Public is App type. Assess them separately.

For an existing Partner Center account, reuse completed login and valid Toolkit access. Global/TTP login and registration are interoperable. Obtain Toolkit access when personal reads need it; business SiteRegion remains independent. Toolkit 0.2.0 and later supports registered accounts without a developer identity. If the tool indicates developer onboarding is required, continue **New developer flow** directly, preserving known choices and drafts; do not repeat registration or OAuth.

## Workflow

For other failed logins or `invalid token`, load `tts-open-toolkit`'s
`references/authorization-recovery.md`. Preserve completed website login and
the selected developer type/category/markets/materials. Diagnose the reported
stage and request_id instead of restarting OAuth. If Toolkit access is still
unavailable, inspect the current onboarding page and give the exact remaining
step, entry, required fields and completion criterion; resume the same record
afterward. Missing local access never proves an unregistered account.

1. Read `references/account-entry.md` first, then `references/onboarding-guide.md`. Partner entity materials use [Partner Entity Forms](references/entity-workflows.md); category applications use `references/category-workflows.md`. For self-developed market expansion, read [Self-Developed Market Expansion](references/self-developed-market.md) and use the dedicated refresh flow instead of defaulting to a generic market application.
2. When developer onboarding is required, explain the next business action and continue **New developer flow** directly. Preserve the original task, existing account, website login, choices and drafts. Ask only for missing business choices or actual form materials; no protected status read, registration/submission/review questionnaire or authorization-page diagnosis is required first. Anonymous knowledge, PC documents and category candidates remain available. An empty entity list does not establish missing qualifications or block a server schema read with explicit country/role.
3. Before asking about registration, login, identity or review progress, inspect local `auth status --json` and follow `tts-open-toolkit` to reuse the selected account, refresh expired access and read the necessary personal facts. Ask only for unavailable necessary information or business intent; missing OAuth does not prove unregistered. Check website login separately when a page action needs it.
4. Global/TTP login and registration are interoperable; reuse the selected entry and do not ask country/market or original login domain to choose it. Separate first identity onboarding from established-account routing: use **Choose the first business site** above for the former, and trusted partner_info.settled_area/cache for the latter. Shared login does not merge qualification, App or API regions.
5. Read and reuse existing developer identity and qualification records before asking ISV/Seller Developer questions. If no identity is established, recommend the applicable path from known business intent; only missing intent needs a choice. Once ISV is established, proceed to concrete category recommendation, reusing applicable records rather than repeating identity selection.
6. Use guided language: explain what the current step accomplishes before asking its first unanswered question. Before collecting form values or file paths, show local Agent/file handling and the original Partner Center page in a compact table with executable command, complete routed URL and actual availability. Recommend the supported local method if no choice exists; explain the page alternative and confirm only an undecided method. Read `references/form-automation.md` for the method choice, same-draft recovery and upload limits. Reuse an existing choice across fields/uploads; do not reselect or reenable the paused local visual form. Missing required materials remain local questions: reuse the draft, collect real values/files, upload and save/submit within existing authorization. Unresolved validation alone does not justify a page. Transfer only a specifically unsupported step after verifying the same account, site, environment/lane and application. List only relevant steps with an action, entry and completion check; read the [canonical developer lifecycle](../tts-open-toolkit/references/developer-lifecycle.md) for broader planning.
7. When ISV is confirmed but the application category is not, proactively follow `references/onboarding-guide.md` to understand the business, retrieve real candidates and recommend a category with reasons before guiding application fields or submission. Do not wait for the user to ask for candidates. Reuse known functions, country, markets and seller types; ask only for missing facts that change the recommendation, in business language rather than asking the user to guess a category. Inspect installed `help onboarding category options list --json`, then query with known country/market filters appropriate to the requested scope. If the command is unavailable, use the verified Partner Center page through `tts-page-cli-guide`. Reuse a known registration country with `--country` when needed. These reads use a valid token when available and otherwise omit the entire Authorization header, retaining Toolkit and explicit PPE headers without login or refresh. Reuse existing results for unchanged conditions; requesting a capability list is not choosing every capability. Classify ISV, self-developed and Agency using real fields, and label unknown classifications. Retain all returned matches and provide business descriptions, not only English names. Pair returned category names/descriptions with applicable knowledge for capability and qualification requirements, show the best fit and relevant alternatives, and let the user confirm. A user-selected category is reused after checking its fit and requirements. Anonymous candidates do not prove personal review status or final application permission. After the category choice, recommend supported local form handling and reuse the confirmed method; use `tts-page-cli-guide` for the user's page choice or a verified unsupported step.
8. Reuse local Toolkit authorization before guiding login. Expired access first uses Refresh Token through the needed personal read; follow `tts-open-toolkit` for unrecoverable credentials and ordinary refresh failures. Toolkit 0.2.0 and later supports registered-account authorization without first entity/qualification submission. A developer-onboarding requirement continues the same business SOP rather than another OAuth attempt. App creation and category review retain their own prerequisites. A page-only flow does not require Toolkit OAuth.
9. Return the current application/submission evidence, object and observation time; track review as a separate item. Only obtain Toolkit access when the next action needs it. Read back qualification scope when review results are available. Do not treat registration, submission or anonymous candidates as approved qualification, or wait for approval before returning.

## Entity Onboarding

Partner entity information uses `onboarding entity form list/get/update/submit` following [Partner Entity Forms](references/entity-workflows.md); category qualifications use `onboarding category ...`. Route by the current form object. Entity submission does not replace category review.

Before every category submission, run `tts_open_toolkit onboarding category form validate --body-file FILE --json` on the latest private file. List missing/invalid fields and critical unknowns, complete them, and rerun after each change. Submit the same file only when `field_validation.submission_ready=true`, within existing authorization, then read back the application state. Empty `issues` alone is insufficient. Preserve nonblocking byte/regex notes; saving a draft keeps its own material requirements. Follow the simple check loop in [Form Handling](references/form-automation.md).

1. Read the current account's existing identities, countries, categories and applications first, then explain observed progress and the next step. Do not reselect an existing identity. Continue original draft/rejected records. If first selection is genuinely needed, recommend self-developed or ISV based on known features and served users, asking only for gaps that affect the choice.
2. For internal tools serving only the user's own shops, confirm Seller inhouse developer / Seller Developer on US/TTP and read [seller onboarding](references/seller-workflows.md). Reuse an approved self-developed record. With `is_seller_account=true`, use `onboarding seller auto-settle` and read back actual binding, qualification and markets without requesting a code. An explicit non-seller account uses the user's chosen email/SMS send/verify flow. Unknown state requires a read, not a guessed code branch. Permissions and review exemptions remain subject to current rules.
3. When ISV is confirmed but no category is selected, proactively follow the reference's "ISV Category Recommendation": reuse or complete requirements, query actual candidates, explain specific category names, covered capabilities, fit rationale and qualification requirements, then obtain user confirmation before guiding input. Do not merely say "choose App Developer/ISV and apply on the page," take the first candidate or ask for a blind choice. Verify and reuse an already selected category.
4. Follow **New developer flow** through site recommendation and applicable category confirmation before collecting materials; reuse existing choices. Follow `references/form-automation.md` for local-file/page choices and retain the selected method. Agent handling uses `apply` or `form get` to read actual schema and existing information, including first onboarding with a confirmed site; fill only gaps. `form upload` follows current field visibility/editability and accept/count/size/image rules, including supported declarative conditional attachments, and preserves FILE_UPLOAD name/type. Independent entities use `entity form submit --initial` under its live-record and validation gates. Missing materials and unresolved deciding choices stay local. Only an explicit page choice or a verified unsupported human step uses `category page open --action enrollment`; read back and resume the same record afterward. Record upload, saving and submission separately; help does not prove handling.
5. At least one real qualification draft under the current account is enough to delegate to App creation; submission is not required first. Materials/review, permitted App creation/configuration, coding and test preparation can proceed in parallel. Actual integration tests still require the applicable shop, configuration, permissions, credentials and inputs. If no record exists, save a draft under its actual requirements and read it back first. Record saving, submission, approval, creation and publication separately; publication requires all applicable prerequisites.

## New Category Qualifications

1. Check whether acquired categories cover the target function/API, market and merchant type; skip a new application if sufficient. A user-specified category can skip recommendation assessment, but still requires eligibility and materials checks.
2. If insufficient, recommend a new category based on requirements and entity qualification country. Explain the needs it covers and materials required, then obtain user confirmation.
3. Distinguish self-developed and ordinary categories from personal facts. Approved self-developed expansion uses `market refresh` per `references/self-developed-market.md`, without target selectors or ordinary application materials. For other applications, reuse the local-file/page choice from `references/form-automation.md`. `list` reads personal qualifications; `options list` reads candidates; `apply`/`market apply` prepare one form. Material writes use `form save/submit --body-file FILE --yes`; website flows use `category page open --action …`. Reuse known Identity/private context, reject selector conflicts and retain files for unsupported steps. Navigation, upload and protocol validation are not submission.
4. Record submission and review separately, and follow original qualification and modification review separately. Read back new scope after approval. Pending modification review does not invalidate original available scope. Qualification waiting does not uniformly block App creation, sandbox work or development.
5. After actual regional qualification submission, concurrently delegate App region application and permitted configuration to `tts-app-manage` under its own conditions. Do not wait for regional qualification approval before handoff. The applications are independent; actual enablement, shop authorization and publication require separate checks.
6. Self-developed scope refresh is a regular L2 write without `--yes` or additional high-risk confirmation. When the user requests expansion, explain that it fills all missing markets permitted by the rules and creates associated shops, then execute `market refresh --json` directly. If explicitly limited to one market, explain that the API has no such selector. `--dry-run` makes zero requests and proves neither qualification nor the list of addable markets. After refresh acceptance, read back personal qualifications to confirm actual scope. Failure may have partial side effects: read back first and do not resend automatically. If CLI command/access is missing, continue with the original qualification-page refresh. Handle App scope independently.

## Output Shape

First explain the identity/application evidence and give the next step and exact entry. Present a developer-onboarding requirement as “Complete developer onboarding” and continue the SOP, without exposing an upstream error name or requiring authorization diagnosis first. Reuse existing records; draft saving, submission and approval remain separate facts. For other read failures, retain the actual evidence gap. Do not ask again for known account, country, qualification, review or object IDs. Ask only for missing business intent, actual candidate selection or private materials. Proactively recommend applicable ISV categories with reasons. Do not create a test App or use PPE without authorization.

## Reference

- `references/onboarding-guide.md` contains the onboarding path summary.
- [Partner Entity Forms](references/entity-workflows.md) defines entity selection, reading, updates, submission and page/readback recovery.
- `references/category-workflows.md` defines category commands, self-developed refresh routing, original/edit review states and browser return checks.
- [Self-Developed Market Expansion](references/self-developed-market.md) defines the dedicated all-eligible-market refresh, merchant rules, page alternative and recovery/readback.
- [Seller onboarding](references/seller-workflows.md) defines automatic onboarding, email/SMS verification and independent qualification/binding readback.
- `references/account-entry.md` defines registration evidence, shared login entries, business-region identification and separate website/OAuth states.
- `references/form-automation.md` defines direct application preparation, draft/submission and the original-page fallback.
