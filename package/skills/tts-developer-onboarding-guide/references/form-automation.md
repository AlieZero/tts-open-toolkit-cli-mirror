# Form Handling and Material Upload

This reference covers category forms under `onboarding category`. Partner entity information uses `onboarding entity form list/get/validate/update/submit` following [Partner Entity Forms](entity-workflows.md). Both support private files and previews; entity schemas, original update semantics and attachment association remain distinct.

The same category form commands support first onboarding with live
`settled_area=0` and a user-confirmed `--site`. Confirm before the first save
or submit because it can fix the business region. Preserve the private
account/site/environment context; reread real site and application after
writing. An independent entity uses `entity form submit --initial` under its
own live-list/schema gates. Seller identity verification follows
[seller onboarding](seller-workflows.md), separately from form-contact email.

Before filling a form or uploading materials, show both methods below. If no method is selected and the installed command supports the step, recommend local Agent/file handling, show the original page as an alternative and confirm only an undecided method. Reuse the user's selected method without asking repeatedly, including an explicit page choice. Collect local file paths only after local handling is selected; for page handling, select files directly in the original PC form. Explain actual installation/deployment availability first. Source support does not mean installed availability.

| Method | User Action and Entry | Capability and Current Boundary |
| --- | --- | --- |
| Local files / Agent handling (recommended when supported) | `onboarding category apply … --output onboarding.form.local.json`; new attachments use `onboarding category form upload --body-file FILE --file REAL_FILE --field-key KEY --output NEW_FILE --yes` | Preparation only reads the original form. Upload uses Toolkit OAuth and requires the Material route in the target environment. Confirm upload, saving and submission separately |
| Partner Center page | Use `tts-page-cli-guide` for complete original-site links; `onboarding category page open --action apply` opens the application flow | The user fills the original form and selects files, preserving original SSO/seller verification; read the same application afterward to verify progress |

The table actually shown to the user must expand the executable command and complete URL, not just show `…` or an HTTP route. New category entries: ROW https://partner.tiktokshop.com/approval/profile/apply-certificate ; US https://partner.us.tiktokshop.com/approval/profile/apply-certificate-us . First US entity onboarding uses `/approval/profile/onboarding-us`. For existing records, use qualification management according to actual status; do not guess Identity drawer links. If business site is unknown, label both sites rather than guessing from the materials' country.

Use the original Partner Center page when visual form filling is needed. SSO, liveness checks and other site verification remain on the original page. Read back uncertain writes first. Preserve private files and explicit page fallback; opening a page does not prove submission.

If the user has selected Agent handling, continue without asking again. Read installed `help onboarding category apply --json` and verify that it describes preparation with `--output`, then inspect `form save/submit`. Source changes do not prove installation. Use the original page when installed capability is missing; `apply` itself never opens a page.

## Continue the Same Draft

For a new first category application, the required order is **save draft
(`is_draft: true`) → read back the original draft → complete remaining content
→ submit for review (`is_draft: false`)**. The CLI injects the flag:
`onboarding category form save --body-file FILE --yes` selects `true`;
`onboarding category form submit --body-file FILE --yes` selects `false`.
Never put `is_draft` in the private form file. Draft saving still obeys the
actual form's minimum requirements and server eligibility; a preview, candidate
or verified seller contact does not prove a saved draft. Reuse an existing
draft/qualification instead of saving another solely to follow this order.

Empty values and an empty field list are different. New editable forms with no
stored fields export supported original-schema entries with their real
`key/type/country/biz_type` and `value: ""`; do not replace that structure with
`form_info_list: []`. Existing values and lock metadata remain unchanged.
For a legacy empty-list file, `form save` can restore supported fields from the
fresh matching schema only when the server also has no stored fields. If
server fields now exist, reread/export and preserve them instead. Unsupported
or ambiguous schemas require field inspection before an empty draft write;
never invent a key, default value or attachment. A rejection with an empty
list requires correcting the field structure, not repeating the request or
changing the environment. Saving still follows actual backend eligibility.
After acceptance, readback uses the server's returned fields, without
initializing missing entries to claim persistence.

For a first ordinary application, prioritize `apply --output FILE` → preserve
the original schema and supplied values → `form save --body-file FILE --yes`
within existing authorization → read back the original draft and actual site.
Collect only what the current draft path needs; complete submission materials
later. Some low-threshold forms permit saving partial values, while others have
server eligibility or field requirements. There is no universal minimum field
list, and phone/email verification does not itself establish a saved draft.
Empty draft values may stay empty; never fabricate materials to pass a gate.
If saving is rejected, inspect the specific server condition and recover the
same application; do not repeat an uncertain write or default to a page.

A candidate template (`application_origin=candidate_template`) is preparation,
not a personal draft. After draft save/readback, immediately continue permitted
App creation/reuse and code preparation in parallel with missing materials,
validation and review. `submission_ready=false` blocks submission, not this
separate draft path or unrelated development. App, sandbox and release actions
still check their own prerequisites.

Read the current application's original form and reuse the selected handling method. In local mode, missing values and attachments are questions for the user, not a reason to open a page. Collect only missing required information and undecided choices, fill the private file, upload supported real attachments, then save/submit within the user's existing authorization. Keep upload, saving, submission and approval separate.

Category form results expose `recommended_method=local` unless a confirmed
unsupported step returns `page_required=true` and `recommended_method=page`.
The method describes where to continue; follow `next_action` to distinguish
material collection, validation, submission and readback. `local` does not
authorize a write or permit resubmitting a read-only or uncertain record.
Retain an explicit user page choice even when the supported method is local.

| Observed Result | Next Action |
| --- | --- |
| `form_read` | A candidate template first needs minimum permitted draft saving/readback. Reuse an existing draft and advance permitted development in parallel with materials/review |
| `materials_incomplete` | No submission request was made. Collect missing submission values/files locally; a separate permitted draft save and unrelated development remain available |
| `materials_invalid` | Explain each declared field issue and correct it locally. Do not transfer the whole application |
| `rules_unresolved` or `field_validation.unresolved` | Read `blocking_unresolved` and each entry's `blocking`. Unknown applicability, required rules or component requirements stop submission. If only `email_verification_status_pending` remains, follow the live submission check below; do not assume a missing code. Stored attachment bytes and server regex-format validation are nonblocking notes |
| `page_required` with a specific `fallback.reason` | Hand over only the identified unsupported upload, initial identity verification or qualification amendment step. Verify the page context first |
| `local_action_required` / `access_unverified` / `state_unverified` | Resolve the reported file, context, account, API or review issue first; retain local materials and the original goal |
| Precheck BLOCK/WARN | Explain the private issues and correct materials locally, or use the existing confirmed WARN continuation. Precheck alone is not a page requirement |
| Write accepted or result uncertain | Read back the same Identity and environment before any further write; never resubmit to recover a response |

Every category submission follows this simple CLI check loop:

1. Use the latest edited private form file, including the newest upload output. Run `tts_open_toolkit onboarding category form validate --body-file FILE --json` before submitting.
2. If `field_validation.submission_ready=false`, list `issues` and `blocking_unresolved`. Missing/invalid materials or critical unknown rules stop submission. If `issues=[]` and every blocking entry is `email_verification_status_pending`, offline validation cannot determine whether a stored plain email may be reused; within existing submission authorization, continue to `form submit` for its live check before any write. Do not ask for a code merely because this offline state is pending.
3. Complete the same form and run `form validate` again. Repeat after any material or field change, including changes before WARN continuation.
4. When local checks are ready or only the email-reuse confirmation in step 2 remains, run `tts_open_toolkit onboarding category form submit --body-file FILE --yes --json` on that same latest file within existing authorization. It rereads the current account and server form and requires `submission_ready=true` before sending the write. If a new or changed email is blocked, complete email verification and validate its new output file; then submit and read back.

`issues=[]` alone is insufficient. Submit also rereads the account and server schema and performs the same check before sending the write. A draft can still be saved with incomplete submission materials. Read-only/uncertain records retain their existing restrictions.

`submission_ready` describes local missing-material and supported-rule checks, not server acceptance. Keep nonblocking byte-check and regex-format notes visible; the server still validates these, verification tickets and other business requirements. Never change an unknown rule to nonblocking manually or fabricate a missing value to pass the gate.

Declarative conditional attachments can be handled locally. Field display, validation and upload share `fields[].condition`, evaluated from the original schema and the current private form. Equality/inequality, empty/nonempty, inclusion/exclusion and declared count/length conditions follow the frontend rules; condition lists use OR, and parent section visibility is included. Only currently visible, editable attachments continue to ordinary file validation and upload. Hidden fields are not unconditional required materials; preserve their stored data without uploading or changing choices to bypass a rule.

When a deciding choice is missing or ambiguous, read `field_condition.field_keys` on upload failure or `field_validation.unresolved[].field_keys`, reuse known choices and complete only unresolved selections locally. The upload has not been sent and this is not a page requirement. An OR branch that is already true can establish visibility without filling unrelated choices. Unknown operators, scripts, effects and dynamic repeated sections remain explicit gaps; transfer only the identified unsupported step when `page_required=true`. Do not treat every conditional attachment as unsupported.

The same matcher handles `option=nonstandard` fields stored with absent country or `CUSTOM`, preserving their actual country/type/biz_type/locked metadata. Ordinary country fields remain distinct. Boolean `unbind` and `__ORIGIN_DATA` editor history do not make a declarative condition unsupported. Use actual field nodes, not editing history, for the field list.

For an `EmailVerificationInput`, keep an existing ticket intact unless the server rejects it; ticket presence does not prove validity. A plain stored `contact_email` or `contact_email_nonstandard` may be reused only when the live check confirms the same application, field metadata and exact current server value. Offline validation reports `email_verification_status_pending`; this is not proof of a missing code or successful verification. New or changed addresses, malformed tickets and other email verification fields still require a ticket. An ordinary email text field is unchanged and does not need verification. A missing required address or `email_verification_required` is a local finding, not a server rejection. When verification is required, continue locally:

1. Reuse the address in the private form. If empty or explicitly changed, supply `--email-file EMAIL.json` containing `{"email":"address"}`. Within authorization run `tts_open_toolkit onboarding email code send --body-file FORM --field-key KEY --session-file NEW_SESSION --yes --json`. Use `--renew` only when replacing an existing ticket after rejection. Sending does not save a draft.
2. Ask the main account holder to reply with the qualification email code in chat. Preserve it as a string (including leading zeros) and write the temporary `--code-file` JSON (`{"code":"..."}`) for them. Keep session and submit tickets out of chat. Run `tts_open_toolkit onboarding email code verify --body-file FORM --field-key KEY --session-file NEW_SESSION --code-file CODE.json --output VERIFIED_FORM --yes --json` with the same account, site, environment and field. The CLI writes `email#submit_ticket` only in the new private form.
3. Continue edits and `form validate` on `VERIFIED_FORM`, not the earlier file. Save/submit separately. Delete the private code and session files when no longer needed. On a rejected code, correct the code in the same session; on an expired session start a fresh, explicitly authorized send. Never automatically resend on an uncertain outcome. If main-account access is required, resume with the main account and its own exported form.

Unsupported components still need the original page. Inspect the real video field protocol and transfer limits before deciding whether ordinary `form upload` applies; a video label alone does not establish a gap.

Before any page handoff, establish the same account, business site, environment/lane and application. A standard Partner Center URL does not prove PPE routing. If the target page context cannot be established, explain the unresolved context and retain the private form instead of automatically opening the production page. After that step is saved, reread the original form in the same environment and resume local work.

## Present Form Fields

Before collecting field values or local material paths, list the current step's fields in original form order, including required, optional and already populated fields. Use each field's business name and state:

- Requiredness: required, optional or conditionally required. Explain actual triggering conditions for conditional fields. If unknown, label "not obtained"; do not guess required or optional.
- Input mode: fixed value, free text, single choice, multiple choice or upload. Explicitly mark read-only/locked fields.
- Choices: expand all current single/multiple-choice values and business meanings individually. Explain the corresponding mode for free text, upload or fixed values; do not invent candidates. If candidates are unavailable or the query is incomplete, say so and continue querying.
- Current status: show confirmed selections or existing information/pending input and reuse known values. For sensitive materials, show only completion status or a safe reference, not content or private paths.
- Restrictions: state actual format, count, size, applicable conditions and other constraints. For uploads, distinguish field business limits from the installed CLI's transfer limits.

Use one list item per field:

- **Field business name**: requiredness; input mode; choices and meanings; current selection/completion status; restrictions or applicable conditions.

Choices and constraints come from the current schema or tool queries for the same application context. Verify meanings against applicable knowledge/IDL. Do not output only field keys, HTTP routes, file paths or a material summary. Unfilled optional fields do not block handling; fixed/locked fields are not questions. Show field completion separately from upload, saving and submission. After reusing the selected method, ask only for genuinely missing required materials or unconfirmed choices.

| Current Task | Command (`tts_open_toolkit` Omitted) | Boundary |
| --- | --- | --- |
| Read the selected application's actual form | `onboarding category apply --country CODE --category-id ID --market CODE --output onboarding.form.local.json --json` | New intent supplies selectors; a known object uses `apply ID` or `form get ID`. Account, original schema and saved values are read; nothing is saved or submitted |
| Read a specified Identity | `onboarding category form get ID --output onboarding.form.local.json --json` | Unique ownership by the current account; use the original record for under-review/approved qualifications; ordinary terminal output contains only a field overview |
| Check local fields | `onboarding category form validate --body-file onboarding.form.local.json --json` | Lists issues, `blocking_unresolved` and `submission_ready`; false readiness fails validation. Byte-check and server regex-format notes remain nonblocking; server acceptance is separate |
| Upload materials | `onboarding category form upload --body-file onboarding.form.local.json --field-key SERVER_FIELD --file REAL_FILE --output uploaded.form.local.json --yes --json` | Reuses file context and Toolkit OAuth. Respects field rules, a 3 MiB minus 1 KiB file limit and a 4 MiB JSON request limit. Writes actual oid and name/type privately; no qualification saving or submission |
| Preview a draft | `onboarding category form save --body-file onboarding.form.local.json --dry-run --json` | Reuses the file's Identity and context; no API requests, browser actions or export |
| Save a draft | As above, remove `--dry-run` and use `--yes` according to confirmed save intent | Returns save acceptance and draft/review readback; saving is not submission |
| Preview submission | `onboarding category form submit --body-file onboarding.form.local.json --dry-run --json` | Runs the same local completeness check with no API requests or exports; false readiness blocks submission preview |
| Submit for review | `onboarding category form submit --body-file onboarding.form.local.json --yes --json` | Rereads account/schema and blocks on issues or critical unknowns before the submission request; otherwise reports acceptance/readback, not approval |
| Prepare a new market under an existing category | `onboarding category market apply --source-identity-id SOURCE_ID --market TARGET --output onboarding.form.local.json --json`; positional `market apply TARGET_ID` still selects the target | Source must uniquely belong to the current account and be approved. Inherit its entity country/category/role, reject explicit conflicts, and require one matching target-market candidate. No or multiple candidates stop preparation; never substitute the source ID for the target or market for entity country. |
| Continue on the page | `onboarding category page open --action apply` with original selectors; for existing drafts/rejections use `--action update|resubmit ID` | Retain the private file. Query Identity first if the result is unknown, without duplicate submission |

1. Reuse the current account and refreshable OAuth first, and verify confirmed category/country/market. Candidate IDs are server-side qualification templates. When the complete personal list confirms that the ID is absent, a candidate's unset status normally means not yet applied; saving/submission creates the account qualification. Missing status in an existing personal record remains unknown and cannot be overridden by a candidate. Do not invent a separate creation API or substitute App ID/category ID for the template.
2. Export the original form to a private local file. Read the complete schema and existing information, then follow "Present Form Fields" to list every required/optional field, actual candidates and completion status for the current step before collecting genuinely missing information. Do not ask again for tool-accessible information. Fill only actual values supplied by the user or authorized for reuse. Interpret conditional fields from the original schema; do not hardcode a questionnaire or execute JS in the schema.
3. The API body is `{"identity_form_list":[{"cert_id":"actual Identity","schema":"original JSON string from the server","form_info_list":[{"key":"actual field key","value":"protocol string"}]}]}`. Exported files additionally retain local `context` with role/country/category/market, account binding and site. This metadata never enters the API body. Preserve it, the original schema and country/extra/type/biz_type/locked metadata. Subsequent writes resolve the file's cert_id from live current-account facts; redundant selectors are optional and conflicts are rejected. Legacy files without context still resolve the real Identity before writing. A file handles one explicit category/market; never add authentication, is_draft or continuation tokens.
   Source-based market preparation also records source/target Identity IDs,
   entity country and target market in `context.market_application`. Source ID
   conflicts with a positional target ID. Restoring that private form rechecks
   the source approval, target candidate and account binding. Exporting a form
   never means saved, submitted or approved.
4. Write private materials to files accessible only to the user, keeping them out of chat, Git and ordinary logs. New files use 0600; replacement requires `--force`. The source repository ignores `*.form.local.json` and `*.materials.local.json`; external work directories must exclude them separately. Clean up after completion according to user intent.
5. Verify the current OAuth account and original form, then send the original filename and Base64 bytes once to Partner Center Material (`POST /api/v1/partner/profile/material/upload`). Require HTTP success, `code=0` and a valid `data.oid`. The original page remains available for unsupported fields and larger files. Read `fields[].condition` and `fields[].upload_rules`: currently visible, editable conditional attachments use the same requiredness, count, size, image width/height and aspect ratio rules as ordinary uploads; empty visibleRules/disabledRules are not dynamic. When customRules exists, ignore the old generated validator and never execute JS. Use the effective count limit from both customProps.limit and declarative rules. Append attachments individually and preserve existing ones. PNG/JPEG checks decode bytes; PDF and common MP4/MOV checks identify signatures/container types. Hand only unsupported steps to the original page, including unknown formats/operators, scripts, dynamic repeated blocks, signatures and seller verification. Missing deciding choices are collected locally. Do not compress materials without authorization or substitute a Logo URI or a fabricated oid. Store the private form and precheck files outside the repository.
6. Handle draft saving and review submission separately. Saving requires only what the actual draft-save operation requires; do not wait for all review-submission materials. Submission requires the applicable mandatory submission materials. Before either write, show the application object, changed field names and the intended operation; reuse authorization for the same confirmed action. `--yes` does not mean approval or authorize other markets. Preserve fresh account, Identity, review, schema and locked-field checks.
7. Nonzero business codes may still contain precheck results. Read each issue's field, redacted reason and suggestion directly from the terminal or JSON. Local readiness does not guarantee server acceptance. `allow_submit=false` stops submission even if the decision is missing; do not continue an unknown decision or BLOCK. `--precheck-output NEW_PRIVATE_FILE` optionally exports the private details. An export failure does not change the decision: do not resubmit to recreate the file. For an explicit WARN, use `--continue-precheck PRIVATE_FILE --yes` only with a valid bound token after the user confirms continuation with unchanged materials, account and site. Never automatically fill recognized values, continue or resend an accepted write. Report submission/readback/approval/App separately.
8. Use `category page open --action enrollment` for confirmed first-identity steps that require the page. Missing or failed OAuth first follows `tts-open-toolkit`'s authorization recovery: reuse/refresh access, guide login when unrecoverable and diagnose a failed attempt before another one. API failures or unknown permission state alone do not require a page. Transfer only a diagnosed access restriction requiring page handling or a confirmed unsupported step, preserving the same application context. Do not infer a need to wait for approval or register again. US category applications reuse the verified `apply-certificate-us` Revamp submission flow; ROW uses its original application flow.

On upload failure, read `material_diagnostics.field_key/stage`, API diagnostics and `fallback.reason/links`; explain the actual failed step in business language. `account_and_form` verifies account/form; `field_rules` checks fields/limits; `local_file` checks the file; `output_preflight` checks private output; `upload_request` verifies the API result; `private_export` handles materials uploaded but not exported. With `uploaded=true, exported=false`, do not report upload failure or upload again. Other uncertain requests must not be retried automatically. For local issues before any request, fix them and continue locally first; use the page only when genuinely unsupported, and provide more than an HTTP route. After the user confirms page materials were saved to the same application, export the latest form. When merging other local edits, retain the latest schema/locked values and reuse only confirmed values that remain applicable.

Preserve HTTP status, Material business `code` and safe request IDs. Distinguish route availability, OAuth rejection, gateway content-type rejection and an unverified upload outcome. Retain the private form, recover authorization or diagnose the failed stage, and read back any uncertain upload before another write. Use the original page for only that attachment when a verified route/capability gap or diagnosed access restriction requires it and the outcome is known. Missing OAuth or one failed request alone does not establish that gap. If source changes are not installed, explicitly state that the installed copy does not yet support this flow.

Local source implementation alone does not prove live OAuth allowlist access. State explicitly when production access and actual form behavior have not been tested. Do not treat `protocol_valid` or a field overview as publication evidence.
