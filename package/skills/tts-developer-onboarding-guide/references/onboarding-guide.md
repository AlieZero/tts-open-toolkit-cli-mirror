# Entity Onboarding and Category Qualifications

A qualification draft satisfies only the qualification prerequisite for App creation. Materials, submission/review, permitted configuration and code preparation can proceed in parallel. Delegate sandbox shop creation to `tts-sandbox` to check the region, mode and entry; delegate products and orders to `sandbox-order-lifecycle`. Actual integration testing waits for the required shop, inputs, permissions and credentials. Check publication prerequisites separately.

This reference covers only account entry, entity identity, category selection, applications and review follow-up. Read the [canonical developer lifecycle](../../tts-open-toolkit/references/developer-lifecycle.md) for the overall development path and use the corresponding business Skills for creation, configuration, sandbox, development and publication.

## Login and Identity

Follow [Account Entry](account-entry.md): check local authorization first and read the required identity/application and objects. Try refresh before OAuth when the Access Token expires; guide OAuth only when credentials cannot be recovered. Do not ask the user to report queryable facts. Handle website login only when a page action needs it. Global/TTP login and registration are interoperable; do not select an entry by entity country, market or original login domain. Missing authorization does not mean unregistered. Verify website login, OAuth and business region separately.

When developer onboarding is required, explain the business action and follow the parent Skill's **New developer flow** directly. Reuse the existing account, website login, drafts and known choices; ask only for missing business choices or actual form materials. Do not repeat OAuth or require authorization-page diagnosis first. After a real draft is available, advance materials/review and permitted App/configuration/code work in parallel.

With usable Toolkit OAuth, read `account partner get`. An explicit
`settled_area=0` and the user's confirmed `--site` allow the existing ordinary
category form flow. Independent entity branches use
`entity form submit --initial` only after a live list confirms no matching
record. For self-developed onboarding, read [seller onboarding](seller-workflows.md)
and prefer automatic onboarding when `is_seller_account=true`; use the selected
email/SMS method only when verification is required. Missing fields and
permission/region failures do not establish a code fallback. Transfer only a
verified unsupported human step or an explicit page choice.

For the first ordinary category, save/read back the minimum draft permitted by
the original schema and server eligibility before collecting full submission
materials. A candidate template is not a saved application. Seller verification
may only establish binding: if no qualification exists, reuse or save the
original category draft rather than repeating verification. Compare the full
returned seller-market set with the requested set; show differences and ask for
acceptance or cancellation before continuation. Keep the original selection
and do not automatically refresh markets. Cancellation does not undo an
accepted backend write. With a real draft or existing qualification, advance
permitted App/code work alongside remaining materials/review.

## Shared Login/Registration and Business Pages

Global/TTP registration/login interoperate; reuse the entry and register only when explicitly unregistered. First identity onboarding follows the parent Skill's **Choose the first business site** rule using entity country/target markets; established identities reuse actual settled_area/cache. Whenever presenting the enrollment links below, explicitly say that the business site cannot be changed after onboarding and explain the applicable conditions/recommendation in the same response before navigation. Reuse an already confirmed choice. These are different decisions: registration origin selects neither first onboarding nor existing business region. See [decision provenance](../../tts-open-toolkit/references/user-journey/sources.md); no official text was refreshed.

## Identity and Category

Explain identities through everyday use cases and reuse the user's stated goal. Serving other merchants follows ISV; multiple customers are not required first. Internal tools only for the user's own operated shops follow the self-developed path.

| Served Users | Identity | Current Guidance |
| --- | --- | --- |
| Own operated shops | Seller inhouse developer; called Seller Developer in US/TTP | Bind and verify the user's own seller, and check actual available permissions and applicable review exemptions |
| Other merchants | An ISV category under App Developer | Recommend by function/API, market, merchant type and entity qualification country; explain coverage and materials, then obtain user confirmation |

| Site | Entity Onboarding Page | Page Choices |
| --- | --- | --- |
| Global/ROW | https://partner.tiktokshop.com/approval/profile/apply-certificate | `App Developer` or `Seller inhouse developer` / `TikTok Shop Seller` |
| US/TTP | https://partner.us.tiktokshop.com/approval/profile/onboarding-us | `App developer (ISV)` or `Seller developer` |

Self-developed identity usually does not require functionality review for serving other merchants, but remains subject to current permissions and review conditions. Select App Custom/Public type separately during creation.

## ISV Category Recommendation

ISV/App Developer is the confirmed developer identity; the specific application category still needs to be determined. If the user has not selected one, proactively complete the steps below before guiding onboarding fields or submission. If already selected, check fit/requirements and reuse the choice.

1. **Understand requirements.** Reuse confirmed purpose, entity country, target market and merchant type. Ask only about gaps that affect recommendation. If ERP is already known, start checking candidates for that purpose; ask about order processing, product/inventory synchronization, shipping or after-sales only when needed to distinguish category fit. These are requirement examples, not selected capabilities. A request to list capabilities does not select them all; do not recommend an all-in-one ERP based on unconfirmed purpose. Do not ask again whether the user serves independent merchants or ask directly "which category do you want?"
2. **Verify candidates.** Use `onboarding category options list --json` according to installed help; if unavailable, delegate to `tts-page-cli-guide` for a verified page. Reuse known filters within the requested scope: for all SG candidates, retain every SG match and exclude other markets. Reuse results under unchanged conditions and known registration country, passing `--country` when needed. Classify ISV/self-developed/Agency using actual fields; label unknown classifications unverified, not all ISV. Retain every candidate's name, Chinese business explanation, scope and status. Check business coverage and application materials with `tts-knowledge-search`/PC documents. Retrieve missing explanations before recommending; do not guess category names, IDs or permissions from "ERP" alone. Query anonymously without a valid Toolkit token; do not require OAuth first.
3. **Recommend.** Show the best-fitting actual candidate and compare relevant alternatives. Use a compact table with specific category name, business coverage, recommendation rationale, scope/qualification requirements and recommended/alternative status. State which candidate is recommended and which known needs it meets. Label unknown requirements unverified; candidate existence is not acquired qualification.
4. **Apply after confirmation.** Ask whether to apply under the recommended category, or reuse an explicit existing choice. After confirmation, prepare the original local form when supported and the method is confirmed, or retain the user's page choice. Reuse the original record, read the form/knowledge and verify materials before guiding input. Reading help alone is not application execution. Explain mismatches and adjust the recommendation. Reuse an existing category that covers the needs; do not apply again.

If candidates are empty, unavailable or unclear, search applicable knowledge or inspect candidates on the confirmed site's page. Explain that this is candidate discovery and complete recommendation/confirmation before materials. Do not invent a category, defer it until after submission or leave the user to guess.

For example, if the user has a CN entity and wants to build ERP for independent merchants, but missing functional detail affects candidate selection, you can ask:

> You have confirmed that this ERP will serve independent merchants. Next, I will help select an onboarding category. Which business tasks will it mainly handle, such as orders, product inventory or shipping? I will use that to check candidates, explain my recommendation and reasons, and ask you to confirm.

When known information is sufficient to determine fit, verify candidates and recommend directly. Do not ask repeatedly or require a complete feature list first. Recommended names, scope and materials must come from actual candidates or knowledge already read; the example does not presume a category.

## Apply and Follow Up

Distinguish form objects first. Partner entity information follows [Partner Entity Forms](entity-workflows.md) using `onboarding entity form list/get/update/submit`; category qualifications follow the category flow below. Read back their object identifiers, schemas and submission results separately; do not interchange them.

See [Category Commands and Page Completion](category-workflows.md). Separate personal qualifications and anonymous candidates. `apply`/`market apply` prepare one original form; `form save/submit` writes confirmed materials. `category page open --action enrollment` handles first identity page steps; other actions open application, amendment or correction pages. Track `status` and `edit_status` separately. Approved self-developed expansion uses [Self-Developed Market Expansion](self-developed-market.md) with `market refresh` or the original refresh button. Follow [Form Handling and Material Upload](form-automation.md) to reuse the selected local-file/page method and explain actual installed availability.

1. Complete current identity and specific category selection first. Proactively recommend an unconfirmed ISV category as above; do not skip straight to "apply according to the page."
2. Reuse the original draft, selected handling method and existing information. If no method exists, recommend supported local Agent/file handling with the original page as an alternative; retain an explicit page choice. Collect only missing required entity/category values, deciding choices and real files. Local handling uses private files and supported `form upload`, then saving/submission within existing authorization. Missing materials, unknown rules or failed access alone does not justify a page: inspect the original schema and recover the specific local issue first. For a confirmed unsupported initial identity, own-seller verification, upload rule/component or transfer limit, hand over only that step after verifying the same account, site, environment/lane and application. Read back the same form and resume.
3. After saving or submitting, read back the original application and return to the current business action. A real qualification draft already permits App creation under its own conditions; do not wait for submission or approval. Prepare Toolkit access only when the next protected operation needs it. Continue permitted App/configuration, code and test preparation alongside materials/review. Sandbox creation and actual integration testing keep their own prerequisites.
4. Read back available scope after automatic approval. During manual review, give application status and the follow-up entry; correct rejection according to actual reasons. Submission is not approval, and OAuth success/App creation does not prove category approval. Actual materials follow the current form and knowledge already read.

Before a new category application, check whether existing qualifications are sufficient. A user-specified category can skip recommendation assessment. Recommend by function/API, market, merchant type and entity qualification country, then verify materials and permission before proceeding. `tts-page-cli-guide` provides the exact entry. Read back even automatic approval and confirm newly available scope after approval. Adding an entity category is not App market expansion.

After actual regional qualification submission, App region application and permitted configuration changes can proceed together. Record submissions/results separately; waiting for qualification review must not block the entire App path. Review of a new-region modification does not invalidate the original qualification; verify original/modification states separately. Authorization, enablement and publication still require their own access conditions.

## Sources and Boundaries

- [Developer onboarding](https://partner.tiktokshop.com/docv2/page/6789f73f18828103147a8ca1)
- [Seller Developer Onboarding Onepager](https://partner.tiktokshop.com/docv2/page/686394877cac2a04980aa7a6)
- [Partner Center Documentation and Support](https://partner.tiktokshop.com/doc/home)

Verify actual qualifications, materials, status and restrictions through current forms, supported queries and `tts-knowledge-search`. Existing document links do not mean current rules have been verified.
