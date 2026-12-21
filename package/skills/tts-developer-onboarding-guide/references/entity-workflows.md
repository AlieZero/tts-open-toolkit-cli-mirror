# Partner Entity Form Workflow

Entity information is managed under `onboarding entity form`; category qualifications are managed under `onboarding category`. Locate an entity using the returned `entity_identity` (country and entity role), and a category qualification using Identity. Do not mix their schemas, form values or review results. Continue self-developed market synchronization with `onboarding category market refresh`; do not fill in entity or ordinary market applications again.

## Read and Select

Reuse the current account and verified business region, then read local authorization following the account-entry reference. Entity APIs require valid OAuth and server-side permissions; anonymous candidate-query rules do not apply to entity forms. Read `commands onboarding --json` and the relevant `help` to confirm installed capabilities. Ask only for intent that cannot be obtained.

| Action | Command (`tts_open_toolkit` Omitted) | Input and Result |
| --- | --- | --- |
| List existing entity forms | `onboarding entity form list --json` | Optional scalar `--entity-role 1|2` matches category commands; omit to retain both roles. The HTTP list request still uses an array. Role 2 includes self-developed developers and does not establish qualification type |
| Get the target entity and schema | `onboarding entity form get --country CODE --entity-role ROLE --output entity.form.local.json --json` | Reuse returned country/role, or omit selectors when exactly one live entity exists. `--body-file FILE` reuses identity and account context. Ordinary output contains field metadata and review state, not material values |
| Check the private entity file | `onboarding entity form validate --body-file entity.form.local.json --json` | Local protocol and declarative validation only; unresolved dynamic rules are reported separately |
| Update entity information | `onboarding entity form update --body-file entity.form.local.json --yes --json` | Preserve original schema/values and locked fields. Recheck account, live entity and latest form. The original update API may create an amendment review; update acceptance does not establish review approval |
| Submit entity information for review | `onboarding entity form submit --body-file entity.form.local.json --yes --json` | Complete required materials and recheck original entity; report submission acceptance and readback separately |
| First entity submission | `onboarding entity form submit --initial --site SITE --body-file entity.form.local.json --yes --json` | Explicit country/role, live list confirming no matching record, fresh schema and `submission_ready=true`; existing entities cannot be overwritten |

Use returned selectors or an explicitly confirmed country/role for schema reading, and private files. Files contain `entity_identity`, original `schema`, `form_info` and local `context`; local context is never sent to HTTP APIs. Do not place schema or private form values in command arguments. All network actions support zero-request `--dry-run`; `get --output` uses private mode 0600 and replacement requires `--force`. Entity `update` preserves its distinct API meaning and is not a category draft-save alias. The route version remains fixed; do not add cookies or authentication fields to the file.

`list` treats an omitted optional `partner_entity_form_data` in a valid successful
`data` object as an empty result, reports `entity_list_source=omitted_optional_field`
and marks entity-list completeness unknown. This does not prove that no entity
exists. Invalid data/list/record types remain errors. Request diagnostics retain
HTTP status, business code and request ID. With no matching entity, `get` can
read the server's actual schema and prefilled values when both country and
role are explicit. It reports `entity_record_verified=false`; schema retrieval
does not prove a saved entity, qualification or review state. Missing selectors,
ambiguous records and malformed responses still stop. `update` and ordinary
`submit` require a matching live record. `submit --initial` allows the first
submission only when an explicit live array confirms no matching country/role.
An omitted list is unknown and cannot authorize creation. With explicit
`settled_area=0`, pass the user's confirmed `--site`; a fixed site remains
authoritative. Do not infer first developer onboarding from an empty entity
list or successful schema retrieval. Only the actual branch that requires an
independent entity uses this flow; do not impose entity review on all categories.

## Fill, Update and Submit

1. Show the retrieved entity and current progress, and reuse the original record. Before filling, offer local Agent handling and the original page; reuse the selected method. For each field, list requiredness, input mode, choices and meanings, current value and restrictions according to the project's form rules. Mark unknown information explicitly and do not ask again for known values.
2. For local handling, construct `form_info` only from the current entity's original schema and form values, preserving information outside this change. Ordinary category `form upload` does not support entity attachment association. If upload, identity verification or an unsupported component is needed, preserve prepared materials and hand over only the necessary page steps.
3. Distinguish update intent from submission intent. Continue when the corresponding authorization already exists. Preserve the original L3/`--yes` gates. `--is-skip` is an explicit original submission option, used only when permitted by the current form/server. `--precheck-output FILE` exports blocking details privately; `--continue-precheck FILE --yes` accepts only a matching WARN bound to the exact account, site, entity, materials, operation and skip intent. Never skip or continue by default.
   For submission prechecks, explain the redacted field, reason and suggestion for each issue directly from the command output. Missing decisions do not authorize continuation. A private export failure does not change the precheck result or justify another submission.
4. Submit only with `field_validation.submission_ready=true`; empty `issues` alone is insufficient when blocking rules are unresolved. Recheck the live entity before writing. After writing, read back the server site and use `list`/`get` with the same account and region to confirm entity, materials and review separately. Wait while review is in progress and correct actual rejections. A success code is not a review result; incomplete readback never authorizes resubmission.

## Page Handling and Recovery

For first identity onboarding, reuse the verified entry:

- ROW: https://partner.tiktokshop.com/approval/profile/apply-certificate
- US: https://partner.us.tiktokshop.com/approval/profile/onboarding-us

For entity-information editing within existing App management, use the known GlobalService ID:

- ROW: `https://partner.tiktokshop.com/service/gather?service_id=ID`
- US: `https://partner.us.tiktokshop.com/service/gather?service_id=ID`

Replace the known ID and provide the complete link to the actual entity-information entry. No generic entity-drawer deep link has been verified; do not guess query parameters. Without an App ID, do not create an App just to handle entity information. Use the actual business page or onboarding entry above, and delegate to `tts-page-cli-guide` to locate the same entity. Read business region from account facts, not registration country. Website login and Toolkit OAuth are independent; reuse existing browser login. The user completes missing login, verification codes or private fields on the page. After returning, read the original entity and any necessary category records, then resume the original task.

Missing values or files remain questions within the selected handling method; unresolved validation alone does not establish a page requirement. Recover local file/context issues and Toolkit access first. If the installed command or a required upload/component is genuinely unsupported, or a diagnosed access restriction needs page handling, explain and hand over only that step. Before opening, verify the same account, business site, environment/lane and original entity; a standard page URL does not prove PPE routing. On call failure, also search `tts-knowledge-search` for handling guidance. Read back uncertain writes first; do not switch between CLI/page to submit again. Report page opening, information update, submission acceptance and approval separately.

## Sources

Protocols, fields, risks and sources are defined by the four POST APIs in `src/api/onboarding.json`: `/api/v1/partner/profile/{entity_form,get_entity_form,edit_entity_form,submit_entity_form}`. The frontend caller is `apps/partner_center/src/containers/service/containers/service-gather/components/service-edit/entity.tsx`; pinned-version links are stored in API provenance/sources. Page paths follow `tts-page-cli-guide`. This migration adds no APIs, runtime dependencies or permissions. Source support does not prove installation or live OAuth access.
