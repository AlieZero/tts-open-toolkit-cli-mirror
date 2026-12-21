# TikTok Shop Developer Lifecycle Guide

Organize one overall guide and eight business modules around the user's goal. Numbers identify responsibilities, not execution order. Each business Skill verifies qualifications, forms, commands and operation availability. See [Work items and module handoff](parallel-handoff.md) for shared facts, work item states and handoffs.

## Overall route

See the [eight module prerequisites](module-prerequisites.md) for complete action prerequisites. Do not combine App creation, new sandbox shop creation and publication eligibility into one gate.

A qualification draft satisfies only the qualification prerequisite for App creation. Supplementing materials, submission/review, permitted configuration and code preparation can proceed in parallel. `tts-sandbox` verifies qualification, App and quota differences by market, mode and entry point; delegate products and orders to `sandbox-order-lifecycle`. Actual integration testing waits for the required shop, materials, permissions and credentials. Check all applicable publication prerequisites separately.

The overall guide recommends one step toward the current goal, calls the business module and continues from readback results. Advance entity onboarding/qualifications, App creation/configuration, sandbox preparation, development, review and publication according to each operation's dependencies. Prepare account access as needed. Code, required configuration, materials and authorization converge at actual integration testing. Use real demonstrations for applicable review; publish only user-selected markets.

Select relevant stages from the user's current state and goal. Public-information queries, diagnosis of an existing App and configuration changes do not require repeating the entire route.

## Read the current account before recommending a step

For personal next-step questions or business requests, first determine whether the target operation needs login. When it does and the tool provides a login command, follow `tts-open-toolkit` to check and recover authorization. If not logged in and recovery is impossible, explicitly guide login, then resume the original task. General knowledge, public candidates and link-only requests may skip login. Missing authorization must not force a page route. Do not ask users for facts tools can obtain. Handle website login only when the target page needs it.

1. When the operation needs Toolkit OAuth, use `auth status --json` to verify the selected account and authorization; use `auth list --json` only if account selection is unclear. Reuse valid authorization. If the Access Token has expired and a usable Refresh Token exists, perform the required protected read so the CLI refreshes automatically. Explicitly guide `auth login` only when credentials cannot be recovered, then return to the original action. Diagnose ordinary refresh errors first; do not require onboarding submission before every authorization attempt. Verify business SiteRegion from a trusted cache or `settled_area` in `account partner get --json`. `auth status` does not prove the complete review state, and website login need not be confirmed first.
2. When personal state is accessible, discover account-state reads supported by the installed version, such as `account status check`, and `onboarding category list`. For an existing application, use `review get ID` with its Identity. Read actual identity, category, original/change review and scope; candidate APIs do not replace personal-state queries.
3. Once identity/application state supports a recommendation for initial onboarding, correction or follow-up, recommend it without scanning every App. Discover `app list` and read relevant App details only when deciding creation, reuse or configuration. Do not ask users for IDs the tool can query.
4. Explain the next step and its basis using the table below. Failed queries remain unverified; add applicable reads or page checks. Ask only for the minimum missing information when it truly cannot be read and affects this action. Account details, an identity or an App do not establish business intent; obtain necessary intent separately.

| Observed fact | Recommended next step |
| --- | --- |
| Developer onboarding required | Continue the onboarding SOP with the existing account, website login, confirmed choices and drafts; ask only for missing business choices or form materials, then resume the original task |
| At least one qualification draft exists | App creation/reuse is available. Advance permitted configuration, coding and test preparation alongside materials/review. Actual integration tests retain their required shop, permissions, credentials and inputs. Do not recreate the account or application |
| Application rejected | Locate the original record and correct the stated cause; do not start an identical application |
| Submitted and under review | Retain review follow-up; continue App creation, permitted configuration and code preparation. Creating a sandbox shop in that market waits for the corresponding qualification approval |
| Identity/qualification exists, an App is needed and no suitable object exists | Verify creation options and recommend creation. "New developer" does not prove there is no App |
| Suitable App exists | Read the configuration/scope needed for this goal; recommend missing items or development. Do not create a test App by default |
| Current work is satisfied | Advance the next verifiable item or explain that the goal is complete; do not repeat completed steps |

"Not submitted" requires page or query evidence. An onboarding requirement does not establish which materials, drafts or reviews already exist. Keep registration, authorization, entity records, draft saving, submission and review separate; reuse existing records and do not restart registration or automatically repeat OAuth.

## 1. Account and access preparation

1. Determine whether the action needs anonymous, website or CLI access. If login is required and a login command exists, reuse or recover authorization; explicitly guide login only if recovery fails, then return to the original action. Do not repeat login with valid authorization. Global/TTP login and registration are interoperable; handle website login only when the target page needs it.
2. Handle login and OAuth according to access needs. At least one qualification draft permits App creation without submission or approval; draft completion, submission and review proceed independently in parallel. Reuse valid authorization directly. When developer onboarding is required, continue its SOP with the existing account and choices rather than another OAuth attempt.
3. After access preparation, the overall guide and relevant module proactively read entity, qualification/application and App state needed for the next decision. Do not ask again for facts already obtained. Public candidates do not prove personal identity approval. Anonymous queries and page navigation do not require Toolkit login; do not read unrelated resources.

## 2. Entity onboarding

Follow `tts-developer-onboarding-guide`'s **New developer flow** for initial
business applications or a developer-onboarding requirement. Reuse existing records.

1. Understand the purpose and reuse identity intent. Own-shop tools follow Seller inhouse developer / Seller Developer on US/TTP; services for other merchants follow ISV. Verify actual permissions and review conditions.
2. Complete or reuse registration/login. Global/TTP entries interoperate and do not choose the business site. Prepare Toolkit OAuth only when a necessary operation needs it; registered-account authorization does not require first entity or qualification submission.
3. For first identity onboarding, follow `tts-developer-onboarding-guide`'s **Choose the first business site**: US entity serving US → US/TTP; non-US entity or non-US-only goals such as MY → Global/ROW. In the same response as every enrollment link, explicitly explain that the business site cannot be changed after onboarding, give the applicable conditions and recommendation reason, and confirm the site unless already selected. Ask only missing decisive facts; do not depend on an unestablished settled_area, login/OAuth origin or a blind page choice. Established identities retain their actual region.
4. For an undecided ISV category, query real candidates by functionality/API, market, merchant type and entity country; explain coverage/materials and obtain confirmation before application inputs or submission. If page inspection is needed for candidates, confirm the site first and finish recommendation before materials.
5. Read account state and handle the actual branch locally. Explicit `settled_area=0` requires the confirmed first `--site` for ordinary category forms. Independent entities retain `entity form submit --initial` only after a live list confirms no matching record. For ordinary categories, save/read back the minimum permitted draft before collecting full submission materials; minimum fields and eligibility follow the original schema/server. A candidate template is not a draft. ISVs initially submit one service market and apply for others later.
   For self-developed onboarding, prefer `onboarding seller auto-settle` for a real seller account; use chosen email/SMS only for necessary seller verification. Binding, draft and approval are separate: binding alone continues the original minimum-draft path, without repeated verification. Compare full returned seller markets with requested markets. On a difference, ask for acceptance or cancellation before continuation; retain the original selection and never automatically refresh markets. Cancellation does not undo accepted backend writes. Unknown state requires a read; eligibility errors cannot be bypassed with codes.
   A new first category form must use `onboarding category form save --body-file FILE --yes` first, which sends `is_draft: true`; read back the original draft before completing remaining content. Once submission materials and rules are ready, use `form submit`, which sends `is_draft: false`. The CLI controls this flag; do not add it to the private file. Reuse an existing real draft/qualification instead of creating another.
6. From that draft, advance two parallel tracks: complete remaining entity/category materials and submit/track review; create/reuse an App, configure permitted settings and develop code. Reuse completed seller binding and handle only unresolved binding on the materials track. Do not make material completion, submission or approval a development prerequisite. Read back saving, submission, approval and development separately; sandbox, integration testing and publication retain their own conditions.

## 3. Category and regional qualifications

1. Check whether existing categories cover the target functionality/API, market and merchant type. Skip if sufficient. A user-specified new category may skip recommendation assessment, but still requires qualification and material checks.
2. If insufficient, recommend a new category based on needs and entity qualification country, explain coverage and materials, and obtain confirmation.
3. Read the original application form and reuse the selected CLI/file or website method. If no method exists, recommend supported local Agent/file handling and show the original page as an alternative; retain an explicit page choice. For local handling, reuse the draft and existing values, collect missing required information and real attachments, then use `form upload/save/submit` within existing authorization. Missing materials or unresolved validation does not require a page or another method choice. Transfer only a confirmed unsupported step and verify the same account, business site, environment/lane and original application before opening its page; reread that form afterward and resume local work.
4. Record submission and review separately. Read back scope after automatic approval; retain and track manual review, and correct rejections. Original and change reviews are independent; pending additional-region review does not invalidate the previous scope. Qualification waits do not block App work or available development/material preparation. A new sandbox shop in that market requires the corresponding qualification approval.
5. After actual regional qualification submission, module 5 can process App region applications and permitted configuration in parallel, with separate readback. New entity category/regional qualifications do not mean the App has expanded markets. Check actual enablement, authorization and publication under their own conditions.

After checking installed commands, use `onboarding category list` for personal facts and `options list` for candidates. `apply`/`market apply` prepare one original form; reuse its Identity/private context for `form save/submit`. `review get ID` reads original and amendment reviews. Original page actions use `category page open --action apply|enrollment|market-apply|update|resubmit`; update/resubmit require the original ID. Keep entity materials under `onboarding entity form`, with private files and their distinct update/submit semantics.

## 4. App creation

App creation can begin with at least one qualification draft, without actual submission or approval.

1. Check existing Apps first. Continue with one that meets the need if the user wants to reuse it; create if none meets the need or the user requests a new App.
2. Present currently available Custom/Public types, entity categories and Market＋SellerType; add Base for cross-border scenarios when needed. Assess App type separately from Seller Developer/ISV identity. API integration is always enabled.
3. If unsure, recommend based on functionality/API, market and merchant type. Insufficient entity qualification is an independent module 3 item; do not wait for approval before checking App creation's own conditions. Route insufficient App market scope to module 5 rather than recreating the App.
4. Collect name, Redirect URL, applicable customer-support email and optional Logo. Confirm scope/content, create and read back, then identify the App for subsequent work.

## 5. App configuration

1. Read configuration for the requested functionality. Fill only missing items or explicitly requested changes: Webhook callback/event subscriptions, API permission packages, Redirect URL, security IP and SPI when applicable.
2. Distinguish available, application-required and enabled permission packages. Verify Webhook URL separately from subscriptions. Match Redirect URL to code and use the service's actual outbound IP for security IP.
3. For insufficient App scope, verify each region application and SellerType／Base change's own conditions. After regional qualification submission, App region applications and permitted field changes can proceed in parallel. Pending qualification review does not block the entire configuration module. Read back saving, application, approval, enablement and effectiveness separately.
4. Open the relevant page for forms/manual review; read back even automatic approval. Recheck review requirements and shop authorization scope after configuration or permission changes.

## 6. App review and publication

Drafts permit creation and development, not publication. Before publication, satisfy target-market prerequisites for entity/category/market qualifications, permissions, compliance and service/functional review; then confirm publication scope and actual live results.

After App creation, begin code development and sandbox preparation. Prepare publication materials early; feature demonstrations, screenshots and videos must come from actual development/integration results. Perform only reviews required for this App and the selected markets.

1. Verify entity/category qualifications, markets, permission-package acquisition and enablement. Open USDS／OPIS forms when applicable for the user to complete and submit, then follow up.
2. Complete each market's Listing and service-review materials when merchant-facing presentation is needed.
3. When App Review is required, prepare an accessible application, test account/instructions, feature introduction, screenshots and video. Help fill, upload and submit using supported methods; prefer the website for complex forms. Seller Developers meeting actual exemption conditions may skip functional review; Custom type does not automatically establish exemption.
4. Track states per market. Retain pending reviews, correct rejected materials by reason and satisfy re-review requirements after changes. Markets meeting conditions can advance independently.
5. Present publishable markets. Publish after the user confirms scope, then read back. Successful submission is not live publication; completion means actual live status in the user-selected markets.

## 7. Sandbox shops, products and orders

1. Read `tts-sandbox/references/lifecycle-routes.md`. Select the regional rule group, local/cross-border and special direction; then verify Core/Full, entry gates and fields before reuse or creation. A shared EU flow structure does not imply identical materials in every country. Explain official Full and CLI/guide App gates separately.
2. Core normally onboards automatically; while creation is pending, read back the same account. Diagnose exceptions before defaulting to manual KYC. For Full, inspect actual state: skip completed onboarding; use ticket login to Seller Center onboarding only for required submission/correction. Retain the original pending/creating application. New materials require activation=1, onboarding=4 and a known Shop ID.
3. Default API testing to quick; use standard only for merchant authorization testing. Reuse valid credentials/authorization. For Full, handle taxes, two distinct test accounts and logistics as required by the goal. Binding/real payment requires explicit authorization.
4. `sandbox-order-lifecycle` handles independent P product-creation and I inventory/logistics routes. Check live generation capability for Core. For new Full products, default to ticket login to the product page for creation/publication. Actually open specific pages for missing warehouses/inventory/templates. Continue steps within existing authorization; hand over only personal actions or missing materials, then read back the same node on return.
5. O order creation branches into Core simulation and Full actual test-buyer checkout; seller tickets do not establish buyer login. For existing orders, start at T forward or R reverse routes. Region, mode and currently allowed actions determine operations; do not recreate shops/orders.
6. Return the actual object, state, source/time, gaps and next action for every item. Query uncertain writes first; do not resend partial successes. Once materials, credentials and code are ready, perform authorized integration testing of functionality, permissions, Webhook／SPI and necessary exception cases.

Present the selected complete route while retaining completed nodes and pending work. For example: EU Full → create/reuse → required KYC (skip if complete) → product-page publication → inventory/warehouse/delivery → test accounts/buyer checkout → query the same order → selected fulfillment/after-sales goal.
Add verified country-specific requirements when needed. Consult sources for unknown country differences; do not invent branches. A product-only request ends with P completion evidence, without automatically buying or starting after-sales.

## 8. Code development and integration testing

1. Confirm functionality, target API and integration method. Implement the application, authorization callback, signing and Webhook／SPI using verified OAS and business rules.
2. Prepare credentials through the shared sensitive-return workflow. Prefer the App-owned Secret reference/protected configuration; controlled programs may import under authorization, while the Agent does not read actual values. If current tools cannot import, the user configures a secure page or application backend; do not always require manual copying.
3. Work in parallel with sandbox preparation. When App, configuration or materials are missing, finish available implementation and wait only for runs depending on that input. Verification/integration testing follows user authorization; when testing is prohibited, leave it unverified. Local/simulated results do not prove real API/callback success.
4. Return to stage 6 after integration testing. For changes to a live App, advance this configuration, development, testing and necessary re-review without repeating onboarding/creation.

## Examples of continuing current work

The user is logged in, the actual business region is verified as US and the current account has an initial qualification draft:

1. **Current: App creation is available.** Reuse valid authorization and delegate to tts-app-create to verify options and create/reuse an App. Continue materials and submission on the original qualification draft as parallel work.
2. **Parallel: materials/review, permitted App configuration, coding and test preparation.** Do not wait for qualification submission/approval to prepare these tracks. Actual integration testing requires its shop, configuration, permissions, credentials and inputs; delegate sandbox creation gates by market, mode and entry to the shop Skill.
3. **Configure and test integration.** Fill configuration with App management; develop code alongside sandbox preparation. When both are ready, verify authorization, target API and callbacks.
4. **Before serving real merchants: review and publication.** Use `tts-app-release` to read back target-market review/publication states.
5. **After launch: operations and maintenance.** Call logs, App management or authorization Skills according to the issue.

For an existing usable App with undelivered Webhooks, go directly to operational diagnosis using `tts-log-diagnose` and `tts-knowledge-search`; do not require onboarding or App creation again.

If the user says "I'm a new developer" but account reads show approved identity and an App, explain those completed facts and recommend relevant configuration/development checks for the goal. Do not first ask whether they registered or require identity selection again. If the goal or choice among Apps is unclear, present observed facts and ask only for that choice. "New developer" does not prove first-time registration.

After submission of additional regional qualifications, continue App region applications and editable configuration; track both applications independently. If App review restricts one SellerType field, retain a wait only for that change and continue other permitted work.

Lead with one action per turn and at most two related parallel suggestions. A sandbox-demonstration request ends with actual scenario integration evidence, without automatic review/publication. Without review subscriptions, record a recheck entry point rather than promising automatic notifications.

## Integration and publication checks

- Required permissions, OAuth callback, request signing, credential security and refresh.
- Webhook configuration, delivery and retries.
- Sandbox/production differences and target merchant authorization state.
- Applicable ISV review, Listing, market and compliance conditions.
- Common review risks: incomplete flows, excessive permissions, incorrect merchant authorization experience, frontend App Secret exposure and weak callback validation.

These are check areas, not live eligibility decisions. Public candidates do not establish personal application permission. Review submission is not approval, and approval does not mean every market is published.

## Sources

- Overall route, ISV / Seller Developer Checklist and integration checks in the original `tts-developer-onboarding-guide/references/onboarding-guide.md`.
- Official developer onboarding: https://partner.tiktokshop.com/docv2/page/developer-onboarding
- Partner Center documentation and support: https://partner.tiktokshop.com/doc/home

Stage Skills retrieve and verify specific qualifications, permissions, command availability and review states when executing the selected operation.
