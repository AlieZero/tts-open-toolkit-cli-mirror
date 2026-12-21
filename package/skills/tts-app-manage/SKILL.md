---
name: tts-app-manage
description: Inspect and manage Partner Apps, App Secret retrieval, markets, seller types, Custom-to-Public upgrades, Listing drafts and translation, Webhook events and subscriptions, compliance, permissions and settings. Use for existing App configuration, credentials or range changes.
---

# TTS App Management

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support, prepare required access and resume the original task;
transfer only the necessary step under the shared page conditions.

## Module prerequisites

Have a target App and access for this operation. Verify that the fields/scope
are editable and that actual inputs are available. Track saving, application,
approval and enablement separately. After regional qualification submission,
App market applications and permitted configuration can proceed in parallel.
Actual API use requires enabled permissions and valid authorization.
A restricted field delays only that field and dependent actions.
Do not apply sandbox creation/publication prerequisites to all configuration.

Use this skill for existing app/service details, disabled page actions, settings
or Listing changes. For a `/service/gather` screenshot or availability question,
read [App details capabilities](references/app-details-capabilities.md) and
check only the requested action. For page links only, use `tts-page-cli-guide`.
Start with `tts_open_toolkit commands app --json`, then inspect the relevant
`tts_open_toolkit help <command...> --json`. Use installed command contracts as
the source of truth; distinguish command support, static availability,
account/object prerequisites and observed server access.

For inspection, stop after the required reads and a concrete availability
result. For market changes use `app market add`, `app market seller-type update`
or `app market deactivate`; for C2P use `app public-upgrade check/submit`.
Read the relevant status first. These are separate operations from
`app update`, `app create` and `app publish`.

For App Detail private export, `--env-file` must name `.env` or
`.env.<suffix>` using letters, digits, `_` or `-`; `.example`, `.sample`,
`.template` and `.dist` suffixes are rejected. Use a private directory and an
untracked, ignored file inside Git. Read `credential.status`, `stage` and
`reason`: `env_filename` is a filename rejection, not evidence that the backend
has no Secret. Protected capture, file export and omitted output are separate.
Do not loosen storage protections or print the Secret to work around failure.

## Complete configuration by feature

When the user requests execution, follow
[task completion](../tts-open-toolkit/references/task-completion.md).
Finish supported configuration, hand over necessary human actions, and resume
unfinished work when the user returns. Inspection or planning alone does not
authorize writes.

1. Reuse the user's features/APIs, target App and markets. Read current
   configuration and complete only missing items or explicitly requested
   changes; retain settings that already meet the requirements.
2. Check each feature separately: verify the Webhook callback URL and event
   subscriptions; inspect API package availability, application requirements,
   approval and enablement; match Redirect URL to the code's authorization
   callback; use actual service egress IPs; verify the corresponding callback
   configuration when SPI is required.
3. If App Market+SellerType/Base is insufficient, check market-addition and
   SellerType/Base-change conditions separately. Route entity qualifications
   independently to `tts-developer-onboarding-guide`. After regional
   qualification is actually submitted, App market applications and permitted
   configuration can proceed in parallel; do not impose a blanket wait for
   qualification approval. Creation scope supplies only partial evidence and
   does not replace add-market conditions. Keep the two applications distinct.
4. Use `tts-page-cli-guide` only for the user's page choice, a verified tool
   gap/access restriction or a necessary human step. Read back
   automatic approvals too. Follow manual review status and correct rejected
   submissions according to their reasons without duplicate submission.
5. Read back saved fields, regional/permission application submissions, approval,
   enablement and effective state separately. After configuration, permission
   or scope changes, recheck only affected review/authorization conditions.
   When reauthorization is needed, obtain merchant confirmation. A review
   restriction on one field blocks only that field and dependent tests;
   continue other permitted configuration and development.

For empty scope (permission-package) results, first verify the App, account site,
query scope and API contract, then search the target market's API availability
conditions. Do not infer that the platform lacks support from an empty list.
If an update succeeds but readback still shows old values, check the write/read
objects, fields, business results and review restrictions, consulting knowledge
and logs as needed. Keep the change marked as not effective, diagnose the cause
and repair it; do not blindly retry or immediately ask the user to configure
it manually.

Explicit empty Widget domains request clearing the whitelist; an explicit empty
Webhook URL requests clearing that field. Only perform either when authorized.
Retain upstream ownership checks and verify actual saved values; local backend
repairs do not prove the deployed service supports clearing.

Explain each step's purpose, reuse known choices and authorization, and report
the readback and next action. Obtain exact IP, SPI and Webhook commands/parameters
from installed help and the capability reference below.

Return the action, target App/market, field or application results, sources
and observation time, plus waiting conditions and the specific operations
they affect. Submitting a market application does not make the market available;
a permission application does not enable the permission. Verify unknown results
or failed readbacks before proceeding; do not repeat applications or overwrite
completed configuration.

In this module, `scope` means an API permission package. `app scope list`
lists scopes/APIs across the current Partner account's Apps; use
`app scope search --app-key KEY` for one App's package states.
`app service-scope list` is the separate creation-eligibility query.
For API permission packages, read `app scope search` before choosing
an action. Public packages do not need an application. `need_apply_scope: true`
identifies a Custom package that currently needs an application; approved or
disabled Custom packages do not need a repeat application. Use `app scope
switch` to enable an eligible package. The response merges Disabled into
NoPermission, so read the package type and application flag together; an absent
flag or unknown status does not prove eligibility. If application returns
`package status is invalid`, recheck the package instead of repeating the write
or automatically enabling it. See the scope guidance in
[App details capabilities](references/app-details-capabilities.md).

1. Check `tts_open_toolkit auth status --json`. Reuse valid authorization; obtain OAuth when access requires it; App creation already starts from a qualification draft independently of submission/review. When developer onboarding is required, continue its SOP with the existing account and drafts, then resume the original App task. Follow authorized login work when needed; an inspection can report unavailable authentication. Confirm the
   selected account, App Key or GlobalService ID; never guess an identifier.
2. Read Developer Center settings using `app settings get --app-key KEY --json`;
   read a Partner App with `app detail --service-id ID --json`.
3. Use `app settings update` for OAuth redirect URL or the related settings.
   Use `app update` for Partner App name, logo and support email; the backend
   also synchronizes linked settings. Do not recreate the app.
4. For Listing, run `app listing get --service-id ID --json`. Select
   an existing LocalService ID, language and `--view draft|online` explicitly.
   Check the market's edit state. `app listing draft create` initiates an
   online Listing draft; `app listing draft markets list` finds existing drafts.
   Use `app listing translate` for explicit source/target Listing identities.
   `app market exposure update` is disabled; do not execute it or replace it
   with a raw API call. Adding language entries still needs the verified page flow.
   Write only the requested editable fields into a JSON patch file; never
   override server IDs, language identity, timestamps or review status.
   A draft's missing/zero Partner ID is filled only after current profile,
   App and global Listing ownership agree; a nonzero conflict stops the write.
   Judge saving by the requested fields read back, even if the draft owner
   remains zero. Draft creation requires a LIVE market and its online language;
   an existing language draft returns the continuation without creating again.
   Online Listing installation methods follow the App's API setting; drafts
   retain their existing method. The page locks the alternative option.
   Use the verified Listing page flow for website URL changes when that mode
   is available. Existing internal exposure saves retain editable-market,
   exposure-switch, API capability and HTTP(S) path checks.
   Read back accepted or uncertain writes before retrying.
5. Run the intended update with `--dry-run --json`. Review the target and
   changes with the user. Their existing instruction may authorize the write;
   when it does, execute the same update with `--yes`.
6. Inspect `updated`/`saved` and `readback_verified`: success requires the
   requested fields to match readback. `readback_mismatch` or
   `readback_pending` exits nonzero while retaining `write_accepted=true`.
   Inspect `unconfirmed_fields`, then run `next_action` with the same
   account and environment; for Listing retain its market, language and view.
   The nonzero exit does not authorize another write. Do not retry the
   update automatically or treat acceptance as a confirmed change.

```bash
tts_open_toolkit app settings update --app-key KEY --app-name "New name" \
  --redirect-url https://example.com/oauth --dry-run --json
tts_open_toolkit app update --service-id ID \
  --service-name "New name" --logo-file ./logo.png --dry-run --json
tts_open_toolkit app listing update --service-id ID \
  --local-service-id LOCAL_ID --language en --view draft \
  --listing-file ./listing.json --dry-run --json
```

Listing patch example:

```json
{
  "service_name": "New name",
  "short_desc": "Updated description",
  "contact_email": "support@example.com"
}
```

`--logo-file` validates actual PNG/JPEG data, at most 10 MiB, with strict 1:1
dimensions. Listing media fields accept already uploaded ImageX/VOD references
in the wire schema; local screenshots/video uploading is not supported here.
Leave fields absent to preserve them. Price fields are merged with existing
price information. Optional `--integrated-platform ID` is repeatable;
`--clear-integrated-platforms` explicitly clears that list. A platform write
can fail after Listing was saved; inspect both results before retrying.

Saving Listing does not publish it. Route review/publication requests to
`tts-app-release`. Do not print credentials, app secrets or test passwords.

## Retrieve an existing App Secret

Reuse the verified AppKey, current account, valid protected configuration and
existing App details. When a Secret is missing, prefer retrieving its actual
value from App details: `GET /api/v1/open/app/detail?app_key=<AppKey>` returns
`data.secret`; existing `GET /api/v1/app/detail?app_key=<AppKey>` returns
`data.app_basic_info.app_secret`. Follow the selected API contract; do not mix
field paths. Save or use a Secret already available in details within the
controlled program, without an extra list call.

Secret create/list/revoke and App OnHold commands are disabled in this
version. Do not execute them or use raw HTTP to bypass the restriction.
Secret lifecycle/history absent from details remains unknown.
Retain OAuth, team permissions, App ownership and actual API admission checks.
Process and save the original response under the shared workflow before
output to the Agent; the Agent receives only references/status.
Versions and effective times omitted by details remain unknown; do not invent
them. Reading is not creation, rotation or authorization revocation.

Use existing App Detail directly. The controlled program may store/use
plaintext locally; the Agent receives only redacted details and credential
status. Do not add a Secret retrieval command or request plaintext:

```bash
tts_open_toolkit app detail --service-id <GlobalServiceID> --json
tts_open_toolkit app settings get --app-key <AppKey> --json
```

Verify the selected App internally. Partner details use
`data.service_info.global_service_id` and `app_key/app_secret`; Developer
details use `data.key/secret`. Save a returned Secret to the system credential
store before public output. Reuse the same value in the same context without
extra detail/list calls. JSON `credential` contains only references, source
and status. After field redaction, also redact repeated plaintext values in
other fields. `stored` is a local fact; lifecycle remains unknown and does not
prove live validity. Use `not_returned` when no value is returned and
`unavailable` when storage fails; retain other usable details.
A value differing from an existing Secret yields `changed_not_saved`.
Add `--force --yes` to the same detail command only for an explicit replacement;
retain the old system value. Queries do not create, rotate or revoke secrets.

For a local application's env file, explicitly add `--env-file .env --yes`
to the original detail command. Merge only `TTS_APP_KEY/TTS_APP_SECRET`;
the Agent must not read the file. Within Git, the file must be untracked and
ignored. Reject links and incorrect App bindings. `--dry-run` retrieves no
Secret and writes no file. Report successful system storage and failed env
export separately; fix the export location and resume without rotating keys
again. First verify the installed version's detail `credential` handling;
update an older package lacking this capability with authorization.
Changed source is not proof of installed availability, and filtering is not
proof that the backend has no Secret.
Follow the shared sensitive-return workflow: store/use plaintext internally
in the original App Detail handling; the Agent sees only `credential` and
redacted details. Do not add a Secret prerequisite when Testing Tool already signs on the server.

`app api-category list` returns categories and API IDs for App Review's
`integrated_apis` materials. It is not a permission-package lookup or an
integration-status query. Follow the returned review schema: newer review
forms may select `packages` instead. The scope commands manage permission
packages independently of review-material preparation.

For Webhook management, `app webhook event list --service-id ID --json`
returns event types, names, categories, trigger scenarios and documentation
links. Read `app webhook get --app-key KEY --json` for the callback URL and
current subscriptions. Use `app webhook subscription update --app-key KEY
--event-type TYPE --action 1|2 --yes` to subscribe/unsubscribe only the selected
event; `0` is NoAction. Confirm a callback URL exists before subscribing,
then read the subscriptions back. Event lookup uses the service ID; subscription
updates use App Key.

For the page's other interfaces, discover `app market review-reuse get`,
`app checklist get`, `app category map get`, `app form options get`,
`app ticket stats get` and `app compliance save/submit`.
Partner status uses `account status check`. Partner entity forms use
`onboarding entity form list/get/update/submit`; hand entity materials to
`tts-developer-onboarding-guide` and its `references/entity-workflows.md`.
Inspect `commands onboarding` for the available actions.
Use the returned form schema and exact values, and treat AI precheck warnings,
review status and server errors as conditions to resolve before another write.
New raw API commands take definition-generated flags; inspect each help rather
than assuming existing task flags such as `--dry-run` or `--service-id` apply.
Execute one explicitly authorized write with `--yes`, then read back state.
Static command availability does not prove production OAuth admission.
