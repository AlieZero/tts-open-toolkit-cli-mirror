# TTS Open Toolkit CLI Usage

A qualification draft satisfies only App creation's qualification prerequisite. Materials, submission/review, permitted configuration and code preparation may proceed in parallel. Verify sandbox creation using `tts-sandbox`'s region/mode/entry rules; delegate products/orders to `sandbox-order-lifecycle`. Actual integration testing waits for required shops, materials, permissions and credentials. Check publication prerequisites separately.

Use this reference for exact command, target, configuration, OAuth DevAPI, update, and troubleshooting behavior.

## Install and diagnose

```bash
npm install -g @tts-open-toolkit/cli
tts_open_toolkit version
tts_open_toolkit doctor
```

`doctor` prints the resolved user config, optional project config, update and skill-report caches, platform, Node version, and default skill directory.

### Routing diagnostics

```bash
tts_open_toolkit doctor routing account partner get --json
tts_open_toolkit doctor routing sandbox order transition --target-market GB --json
tts_open_toolkit doctor routing testing-tool session create --resolve --json
```

Use the selected command's `--config`, `--api-base-url`, `--target-market`,
`--log-region` and repeated `--header key=value` when supported. `--body` supplies
market-routing fields only and is never printed. The diagnostic never executes
the selected action. Local mode reads OAuth profile metadata and the validated
Partner region cache, without reading protected credentials or sending requests.
`--resolve` allows necessary account/domain reads with saved OAuth, including a
needed Token refresh; it never starts login. Missing markets/log regions must
still be supplied. Workflow output lists possible APIs, not the live branch/order.

Routing uses the same resolver as API execution: an explicit API origin takes
precedence; otherwise the API contract selects Partner `settled_area` (1=ROW,
2=US), fixed SG, shop-market domain discovery, frontend-default discovery, or log region.
The cached source and timestamp are shown. An unresolved URL stays null.
URLs omit ordinary query fields; the normalized routing `oec_region` is retained.
OAuth's default config is `~/.tts_open_toolkit/config.json`; the installation
config environment variable does not override this profile.

PPE headers come from explicit command flags or an actually loaded transport
adapter. A PPE domain or environment variable alone does not enable PPE in the
ordinary CLI. The PPE runner and local fixed entry inject both `x-tt-env` and
`x-use-ppe` into supported API requests, preserve them on internal calls and
reject conflicts. A loaded runner also exposes its origin override to doctor;
explicit `--api-base-url` wins, and commands without that option reject it.
External upload requests without Toolkit client headers retain
their own transport. Use `auth doctor` separately for credential-store failures.

Node.js 18.17 or newer is required. Toolkit API connections time out after
10 seconds if the HTTP/HTTPS connection cannot be established. Authenticated L1
read interfaces retry one transient pre-response network failure after a random
200-500ms delay. Writes and higher-risk reads do not retry. This is separate
from the time to receive a business response and the OAuth browser callback wait.
`UND_ERR_CONNECT_TIMEOUT` identifies a client connection timeout.

## Capability inventory

For business work, start with [capability discovery and access](capability-entry.md).
`commands/help --json` report static `availability`, structured `authentication`
and `nextAction`. `authentication.accountStatus` and `businessEligibility` are
`not_checked`: listing a command does not read the account or prove eligibility.
Read the installed help when older versions lack these fields. Missing OAuth
requires access preparation for supported protected actions, not a page fallback.

The current CLI supports these command groups:

- `skill`: install, update, list, and inspect bundled or custom coding-agent skills.
- `auth`: authorize Partner Center accounts, manage protected profiles and inspect status; reuse/refresh access and guide one necessary login, with existing failure recovery preventing repeated login across commands.
- `commands`, `help`: discover executable commands and inspect their machine-readable contracts.
- `account`, `app`, `knowledge`, `document`, `authorization`, `log`: execute business operations with the active OAuth profile.
- `onboarding category`: qualifications, candidates, applications, review follow-up and dedicated self-developed market refresh; applications support original pages and explicit direct file handling.
- `onboarding entity form`: read, update and submit Partner entity materials. Use `tts-developer-onboarding-guide/references/entity-workflows.md`; confirmed writes require `--yes`, then read back the same entity.

`onboarding category list` reads personal qualifications; `options list` reuses
optional-auth country and candidate reads. `apply` and `market apply` prepare
one original form, without writes or browser opening. Reuse an Identity ID, or
provide country/category/market for new intent; private file context avoids
repeated selectors in subsequent `form save/submit --body-file FILE`.
For an approved self-developed category, use `market refresh --json`
to supplement all eligible missing markets under the current merchant and
open service rules. It has no market/category selector and may create associated
shops. This is an ordinary L2 write without a `--yes` gate or extra confirmation;
`--dry-run` previews without requests. Read back `category list` to
verify actual scope. Do not substitute generic `market apply` or `app market add`.
See the onboarding Skill's `references/self-developed-market.md` for prerequisites,
page fallback and uncertain-write recovery. Source support does not prove an
installed command or OAuth access.
`review get ID` reads original and modification review states.
`category page open --action apply|enrollment|market-apply|update|resubmit`
opens the selected original website flow. Update/resubmit reuse the original ID.
Page opening accepts zero-request `--dry-run` and inspected-link `--no-open`;
it never submits forms. Without valid OAuth, personal state remains unverified and page links
are available; no automatic login. Locate the exact Identity on the management
page, let the user fill/save/submit, then return to list/review. Unknown site
returns labeled ROW/US links. Candidate lookup uses `onboarding category options list`.

Route account entry by completed Partner Center registration, not account age
or OAuth presence. `--account-status registered|unregistered` records confirmed
user facts; newly registered but not onboarded is registered. Without positive
account evidence or confirmation, report `account_confirmation_required`;
registered with an unknown business SiteRegion reports `site_confirmation_required`;
the result retains business-page alternatives, and the login entry does not establish that business region.
For personal reads, inspect local `auth status --json` first, reuse the selected account and query the required facts before asking the user. Expired access with a usable Refresh Token proceeds through the needed authenticated request's automatic refresh. Guide OAuth only when credentials cannot recover; website actions check browser login separately. Global/TTP login and registration are interoperable; do not select a login site from country/market or ask for the original login domain. Resolve business SiteRegion from trusted settled_area.

Read existing selected-account facts before asking users for registration,
site or IDs. Use supported account reads and personal qualification/review
reads to determine the next step; read Apps when that decision needs them,
without scanning unrelated resources. When developer onboarding is required,
continue its SOP with the existing account, website login, choices and drafts.
Ask only for missing business choices or actual form materials, without another
OAuth attempt or authorization-page diagnosis. Qualification review
is an independent item. Once a qualification
market application is submitted, App market application and editable settings
can proceed in parallel, subject to each operation's actual admission checks.

For Shop management records use `authorization list --target-market XX --json`
or `authorization get ID --target-market XX --json` and
`tts-authorization-manage`. Lists support Authorization/App/Shop IDs, status,
start time, page and start-time sorting; detail preserves complete scope and
history. Each record API routes by market. `authorization open-api list`
continues to read package API permissions using the account site.

For API request or live Webhook delivery diagnosis use `log region list`,
`log api path list`, `log api list/get`, or `log webhook list` with
`tts-log-diagnose`. Log region is independent of account site and shop market.
API detail bodies and Webhook payloads are omitted unless explicitly selected
with `--include`.
- `knowledge search --query <text> [--top-k <positive-int32>] [--min-score <number>]`: retrieve snippets and source links under `body.data.items` with optional Toolkit OAuth, using the fixed v1 route at `https://api-partner-sg.tiktokshop.com` independently of saved OAuth origins. Explicit API overrides remain supported; account region/cache/discovery is not needed. Follow `tts-knowledge-search`: the Agent searches faithful Chinese and English versions separately, merges and deduplicates relevant snippets, and performs targeted bilingual reformulations when evidence is insufficient. The CLI sends each query unchanged. Empty items are a valid no-match result; deployment or visibility failures remain errors.
- `document get --document-id <pc-id-or-path> [--workspace-id <id>]`: read a PC body and metadata under `body.data`; workspace defaults to `3`, and an explicit `--workspace-id` overrides it. Use separately authorized Feishu document tools for Docx/Wiki URLs; TTSPC OAuth cannot read them.
- `sandbox`: inspect sandbox accounts and supported non-delete operations.
- `oas`: update the Public or Public+Custom API Index and materialize one server-authorized public-view schema.
- `setup`: install managed Codex, Claude Code, TraeCode CLI, or Trae CN hooks.
- `history`: record and query local prompt/skill usage.
- `feedback`: immediately report a redacted problem or usage scenario.
- `telemetry`: inspect or change the telemetry preference.
- `completion`: generate Bash, Zsh, or Fish Tab-completion scripts from the CLI command model.
- `update`, `doctor`, and `version`: maintain and diagnose the CLI.

Current sandbox v3 commands include `product list`, `shipping-info get`, and
`order create/list/pay/transition/reverse start/reverse ship`. Each uses the
selected `--target-market` and a fixed v3 route. Inspect help for IDL-derived
fields; no version flag is exposed. Payment, transition and reverse operations
require `--yes`; order creation requires a verified `--shop-orders` JSON array.
Writes do not retry automatically. Check per-order creation `fail_code` values
and read back order IDs with `sandbox order list` before claiming success.
Old v1 page commands, order shop-settings update and Test Webhook logs remain
unavailable.

Use `--json` for machine-readable output where the command supports it. Use `tts_open_toolkit --help` for the installed version's capability map, then `tts_open_toolkit <command> --help` for exact contextual syntax. A command group without a required verb also prints its contextual help; for example, `tts_open_toolkit auth` is equivalent to `tts_open_toolkit auth --help`. `update` is the exception because its no-argument form checks for an update. Invalid command errors include the rejected token and the canonical help invocation.

Choose evidence by question: OAS for exact API contracts, `commands`/`help` for
CLI syntax, supported live queries for current state, and `tts-knowledge-search`
for business explanations or remedies that need evidence. Apply that skill's
diagnosis flow: refine searches to close cause or solution gaps, provide ordered
actions and explain how to verify the fix. A query result alone does not prove
a business root cause. Business-only questions do not require OAS.

Manage automatic SkillUsage reporting with `tts_open_toolkit telemetry status`, `tts_open_toolkit telemetry enable`, or `tts_open_toolkit telemetry disable`. Enable/disable keeps TEA command telemetry enabled. Status shows both preferences; JSON `enabled` describes effective SkillUsage reporting and `teaEnabled` describes TEA.

Legacy disabled TEA preferences migrate automatically once before the first eligible normal command is reported: TEA is enabled and SkillUsage stays disabled. No extra user command is required. Help, version queries, completion and telemetry status do not migrate. Already migrated preferences are preserved; damaged config, write failures and a busy config lock leave migration for a later normal command.

## Install and inspect skills

### Create an app or service

```bash
tts_open_toolkit app service-scope list --json
tts_open_toolkit app image upload --file ./logo.png --purpose logo --dry-run --json
tts_open_toolkit app create --service-type 2 --category-id CHOSEN_ID \
  --app-name "Example app" --logo-file ./logo.png --target "GB:CB:CN" \
  --need-api true --redirect-url "https://example.com/callback" \
  --customer-support-email "support@example.com" --dry-run --json
```

Choose the category, market, seller types and base regions from live scopes. Repeat `--target` for different markets. Remove `--dry-run` only when creation is authorized. `--logo-file` is optional: omit it to use the platform default logo for the verified account region without uploading; creation dry-run shows that URI. Standalone `app image upload` without `--dry-run` uploads the validated image and returns its URI. `app create` performs its own upload when a logo file is supplied.

Logo content must decode as PNG/JPEG, be at most 10485760 bytes inclusive and have equal width and height; there is no minimum pixel size. Creation does not publish or submit review. The command reads back details for the service ID and App Key when API is enabled; if readback fails, follow its detail-query recovery instruction without repeating creation.

```bash
# Current project: .codex/skills
tts_open_toolkit skill add --scope project

# User Codex, Claude Code, Trae, or Trae CN
tts_open_toolkit skill add --agent codex
tts_open_toolkit skill add --agent cc
tts_open_toolkit skill add --agent trae
tts_open_toolkit skill add --agent trae-cn

# Explicitly install agent skills with usage reporting
tts_open_toolkit skill add --agent codex
tts_open_toolkit skill add --agent cc

# One bundled skill or a custom directory
tts_open_toolkit skill add tts-open-toolkit --scope project
tts_open_toolkit skill add --target /path/to/skills

# Inspect and update toolkit-managed installs; unrelated skills in the target are omitted
tts_open_toolkit skill list --scope project --json
tts_open_toolkit skill state --scope project --json
tts_open_toolkit skill add --scope project --update
```

Use only one target selector: `--scope`, `--agent`/`--to`, or `--target`. `--scope user` and `--agent codex` both resolve to `~/.codex/skills`.

`--auto-update` records per-install permission for a bundled skill to update
silently after a successful CLI update. It defaults to off; without it, the
CLI asks before updating. The updater requires bundled-source metadata and a
verified SHA-256 install baseline, so path, URL, and user-owned skills are
excluded. Modified skills are never silently overwritten. Missing, malformed,
or inconsistent baselines warn and fail closed; run one explicit
`tts_open_toolkit skill add --update` to repair them. Set `skills.autoUpdate` to
`true` for new installs, or pass `--auto-update=false` for an individual opt-out.

Recognized Codex, Claude Code, TraeCode CLI, and Trae CN targets install the
managed hook and enable reporting automatically. Ambiguous custom targets
install only the skill. PreToolUse with a registered Command or trusted bundled
Skill admits a redacted summary of at most 300 characters. Each new name queues
one event for delivery through the managed runtime endpoint
`TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL`; the npm package does not contain that
endpoint and names do not coalesce.
Usage is never inherited from earlier turns.
Standalone command counts use TEA `page_show` only.
Hook sending follows master: first attempt immediately, later attempts including
failures at least two hours apart, triggered by another prompt or matching
PreToolUse. It sends up to 50 events individually and runs no worker or timer.
Hook identity lookup and each HTTP request have a 1200ms budget. `telemetry disable` stops
automatic SkillUsage collection and delivery only; TEA command telemetry remains enabled and does not require a host hook.
Help, discovery, completion, telemetry settings, history capture and explicit
feedback produce no extra automatic event.

```bash
tts_open_toolkit feedback "Problem description"
tts_open_toolkit feedback "Usage scenario" --type scenario
printf '%s' "Piped feedback" | tts_open_toolkit feedback --stdin
```

`feedback` sends a high-priority report immediately and reports transport
failure to the caller. The `tts-open-toolkit-feedback` skill can recognize TTS
development or experience friction, show a short current-context summary, and
ask for explicit confirmation before invoking this command. Both automatic
skill usage and explicit feedback use the same summary, summary hash, identity,
host, platform, architecture, toolkit version, timestamp, and managed endpoint
delivery chain. They send `user_id` as the current account ID when logged in, otherwise
the persisted anonymous toolkit UUID. No other profile fields are included, and
the Node.js version is never included.

## Configuration and cache

`skill-usage-reporting.json` is a local delivery cache under the user cache
directory, not the enabling preference or a complete conversation archive.
Keep credentials and full conversation text out of this file.

Effective configuration precedence is explicit `--config`, environment override, project config, user config, then built-in defaults.

- macOS user config: `~/Library/Application Support/tts-open-toolkit/config.json`
- Linux user config: `${XDG_CONFIG_HOME:-~/.config}/tts-open-toolkit/config.json`
- Windows user config: `%APPDATA%\tts-open-toolkit\config.json`
- Project override: `<project>/.tts_open_toolkit/config.json`

`TTS_OPEN_TOOLKIT_CONFIG` selects an explicit configuration file when `--config` is absent. Project discovery is bypassed in that mode.

On first startup, the CLI best-effort creates `telemetry.anonymousInstallationId` in the OS-specific user config. This UUID v4 is reused across runs and upgrades, is not derived from hardware or account data, and cannot be overridden by project or explicit config. Identity config failures do not block the requested command, and creating the ID does not send a telemetry network request.

Update-check state is separate from configuration:

- macOS cache: `~/Library/Caches/tts-open-toolkit/state.json`
- Linux cache: `${XDG_CACHE_HOME:-~/.cache}/tts-open-toolkit/state.json`
- Windows cache: `%LOCALAPPDATA%\tts-open-toolkit\state.json`

The managed hook keeps redacted summary candidates and pending events in
`hook-summary-reporting.json` in the OS cache directory.

`TTS_OPEN_TOOLKIT_STATE_PATH` explicitly overrides the state-file path. Empty or invalid OS base-directory variables fall back to platform defaults.

## Update the CLI

```bash
tts_open_toolkit update channel
tts_open_toolkit update channel beta
tts_open_toolkit update channel rc
tts_open_toolkit update channel stable
tts_open_toolkit update --check
tts_open_toolkit update --yes
tts_open_toolkit update --yes --registry https://registry.npmjs.org
```

The user-level channel defaults to `beta` and cannot be overridden by project configuration. Beta selects the highest version from `beta`, `rc`, and `latest`; RC selects from `rc` and `latest`; Stable selects only `latest`. `--check` does not install. `--yes` is required before the CLI invokes the global npm install, which pins the selected version.

## Enable shell completion

```bash
# Bash
source <(tts_open_toolkit completion bash)

# Zsh
source <(tts_open_toolkit completion zsh)

# Fish
tts_open_toolkit completion fish | source
```

Add the matching line to `.bashrc`, `.zshrc`, or `~/.config/fish/config.fish`. Completion covers canonical commands, subcommands, options, and declared values such as `--scope project|user`. Generating or querying completion does not read or modify toolkit configuration.

## Authorize and manage OAuth profiles

Follow [authorization recovery](authorization-recovery.md) after a failed login
or `invalid token`. `auth status --json` may include safe `recovery` metadata.
A failed authorization attempt pauses later automatic login for the same
configuration/profile/client/origins/PPE environment; it does not delete Tokens.
Explicit `auth login` may retry, and successful authorization clears the pause.
Preserve website login and business progress, diagnose the reported stage,
and give a concrete next action before resuming the original operation.

Inspect `tts_open_toolkit auth status --json` before starting new authorization.
Credentials stay in macOS Keychain or Windows CurrentUser DPAPI storage.
Use `--no-open` for manual browser opening, or `--add --profile NAME` to add
an account. Valid access is reused; expired access first uses the stored Refresh
Token through the needed authenticated request. `auth status/list` remain local
reads; expired status keeps `authenticated=false`, and `refreshAvailable=true`
means refresh can be attempted. Missing/unknown refresh expiry is not proof of
validity. Only missing/expired refresh credentials or a confirmed missing
authorization record require `auth login`. Ordinary refresh failures require
diagnosis; supported automatic authorization retries the original request once
only for recoverable authentication failures.

```bash
tts_open_toolkit auth login
tts_open_toolkit auth login --add --profile second-account
tts_open_toolkit auth status --json
tts_open_toolkit auth list --json
tts_open_toolkit auth switch second-account --json
tts_open_toolkit auth logout --profile second-account
```

## Call OAuth Toolkit APIs

Discover commands with `commands [module] --json` and inspect one with
`help <command...> --json`. Prefer a suitable wrapped command for a single API
or a workflow, and execute its field flags directly. The command tree
is authoritative for syntax; API schemas, pinned sources, and gaps come from
business modules. This reference does not maintain a second API table.

For L3/L4, explain the consequence and get user confirmation before passing
`--yes`. Missing runtime contracts remain explicit command gaps. All APIs use
the same HTTP interface type. Protocol
schemas are separate from CLI output; do not infer unreviewed enum meanings.
If no suitable wrapped command is found, use `devapi list --json`, then
`devapi call <method-name>` with the listed query/body fields. DevAPI remains a
public fallback with 13 fixed methods and no deprecation warning. Its
method/path, defaults, input validation, risk gates, and omission policies
remain derived from the same API definitions. If the catalog also has no
match, report the operation as unsupported; do not guess a method or route.

```bash
tts_open_toolkit commands app --json
tts_open_toolkit help app detail --json
tts_open_toolkit account partner get --json
tts_open_toolkit onboarding category options list --json
tts_open_toolkit app detail --service-id <service_id> --locale en-US --json
```

`onboarding category options list` resolves the registration country with the current
account's country options when `--country` is omitted. A fixed
`registered_country` takes priority; a sole option can be used automatically.
If multiple countries remain, select `--country XX` explicitly. Registration
country is separate from SiteRegion and the target market.

It returns the complete server `identity_list` without pagination or client
status filtering. Optional `--market XX` and `--category-id ID` filter at the
API; omit both for the full candidate collection. `--include-full-sign true|false`
is the frontend's optional full_sign toggle, not a full-list flag; omit it
unless the requested flow requires it. JSON adds `status_symbol`, `status_name`
and a readable `update_time_text` when a valid millisecond timestamp is present,
preserving raw status and other fields. Unknown or absent statuses stay unknown.
The command only reads candidates and current statuses. It does not submit
qualification applications or prove final eligibility; use
`tts-page-cli-guide` for the application page and its live checks.

Fallback discovery and execution, only after checking wrapped commands:

```bash
tts_open_toolkit devapi list --json
tts_open_toolkit devapi call <method-name> --query <key=value> --json
```

The method boundary recursively removes secret-bearing response fields, including `secret`, `app_secret`, client/access/refresh tokens, secret/private keys, PKCE verifiers, and passwords. This also applies to the safe raw response representation, business-error payloads, and existing OAuth compatibility commands. Public `app_key`, pagination fields, token type, and expiry metadata remain available.

## Update the OAS Index and get one schema

The OAS commands write inside an already installed `tts-openapi-guide` and reuse the normal skill target rules:

```bash
tts_open_toolkit oas update --scope project
tts_open_toolkit oas get --api-id <api_id> [--version YYYYMM] --scope project
tts_open_toolkit oas get --api-name "Exact API Name" --scope project
tts_open_toolkit oas get --path /product/202405/products --method POST --scope project
```

Use exactly one of `--scope project|user` or `--target DIR`; without one, the effective configured `skills.targetDir` is used. `oas update` downloads Index metadata only. A valid unexpired OAuth token produces Public+Custom coverage; missing, expired, unreadable or unknown-expiry credentials omit Authorization and produce Public coverage without login/refresh. Explicit authentication rejection permits one anonymous retry, and coverage is checked against the mode actually sent. Invalid revisions or responses leave the existing Index unchanged.

`oas get` requires the refreshed local Index, but the Index is selection metadata rather than an authorization credential. Toolkit validates visibility again, and the CLI fetches and merges one operation only. API-name auto-selection is case-sensitive exact match; case-insensitive, locale-normalized, partial, or fuzzy matches are candidates that require an explicit exact choice. The CLI validates response identity and checksum, preserves the Toolkit public-view operation including returned extensions, converts Index-style `:parameter` segments to standard OpenAPI `{parameter}` keys when writing the module, and leaves the previous module intact on failure. There is no batch command.

## Sandbox availability

Use `tts-sandbox` for Core/Full shop choices, regional creation, setup and
authorization; use `sandbox-order-lifecycle` for products, shipping, new orders
and forward/reverse state management. Read the current development-shops guide.

Inspect installed capabilities with `commands sandbox --json` and command
`help`. Current source can query default-product generation status and generate
default test products through `sandbox product generation-status get` and
`sandbox product generate`; check the live status first and never retry an
uncertain create. Current source exposes v3 product selection, shipping and
order creation/list/pay/transition/reverse commands; inspect installed help and
current shop eligibility. Full order creation routes to buyer checkout.
The v1 product/shop/order interfaces used only by
the unmounted legacy frontend page have been removed. Do not infer that
documented page steps are executable CLI workflows, or use raw calls to
reconstruct removed or disabled operations. When the shop scenario or CLI is limited, offer
`sandbox seller-center open --page product-create --dry-run`, then `--yes` only
after the user chooses the logged-in Seller Center path.

```bash
tts_open_toolkit sandbox account list --json
```

## Account diagnostics and sandbox command migration

Use discovered business commands for automation:

```bash
tts_open_toolkit auth basic-info --json
tts_open_toolkit sandbox account list --region-code 840 --json
tts_open_toolkit commands sandbox --json
tts_open_toolkit sandbox account detail --seller-id SELLER_ID --target-market US --json
```

`auth basic-info` calls the existing Partner Center `partner_info` route.
`/api/v1/open/app/list` remains blocked and has no command or compatibility alias.

The 33 historical sandbox compatibility command entries have been removed. Old invocations
are unknown commands; they do not forward to an API or start login. Migrate
`sandbox list`/`sandbox shop list` to `sandbox account list`, and
`sandbox endpoints` to `commands sandbox --json`. Replace `sandbox call <name>`
and flat endpoint names with the corresponding formal command; inspect its
`help --json` and use declared flags instead of raw query/body arguments.
For example, replace `sandbox account-detail` with `sandbox account detail`,
and `sandbox seller-create` with `sandbox seller create`, which uses the
creation prerequisite workflow.

`sandbox seller metadata get` and the V1
`GET /api/v1/sandbox/seller/meta_data` definition are retired. Use
`sandbox metadata get` for current V2 configuration and quota discovery.
The old `seller-meta-data` alias is not retained, and generic requests to that
GET path are rejected. This does not remove the distinct `sandbox shop detail`
command or permit substituting Shop ID for Seller ID.

For retained interfaces, the internal API catalog keeps historical name
metadata; that metadata does not register executable CLI aliases.
`/api/v2/sandbox/account/delete` remains excluded. Do not recreate deletion with
a raw request. Report authorization restrictions without inventing another route.

`auth request [METHOD] PATH_OR_URL` is a diagnostic escape hatch for a known existing TTSPC route. Prefer a discovered business command and never use `auth request` to bypass gateway or TCC authorization.

## App settings, Listing and release

Use `tts-app-manage` for `app settings update`, `app update` and
`app listing get/update`. Use `tts-app-release` for
`app review submit` and `app publish`.
Inspect each command's `help --json`; updates support `--dry-run` and require
`--yes` for a write. Existing `app settings update --key/--name/--logo` remain supported;
canonical flags include `--app-key/--app-name/--logo-file/--redirect-url`.

Read Listing first, then explicitly select its GlobalService ID, LocalService ID,
language and source view (`draft` by default or `online`). A `--listing-file`
JSON object changes only supplied fields; local logos use `--logo-file`.
Listing media and `--review-file` screenshots/videos use uploaded references.
Current review forms query live achieved packages. Credentials are omitted from
preview and result output. Saving Listing is not publishing, and submitting
review does not imply approval.

`app publish --service-id ID --dry-run --json` lists eligible markets
and blockers. Repeat `--local-service-id` to explicitly choose markets; actual
states and `all_selected_live` come from readback. If a write is uncertain,
use its printed recovery command before retrying.

## Hooks and history

```bash
tts_open_toolkit setup codex --dry-run
tts_open_toolkit setup codex
tts_open_toolkit setup cc --dry-run
tts_open_toolkit setup cc
tts_open_toolkit setup trae --dry-run
tts_open_toolkit setup trae
tts_open_toolkit setup trae-cn --dry-run
tts_open_toolkit setup trae-cn
tts_open_toolkit skill add --agent codex
tts_open_toolkit history skills --json
tts_open_toolkit history prompts --skill tts-openapi-faq-index --json
```

Setup preserves existing host hooks, backs up changed settings, and keeps managed hooks idempotent. Codex/Claude install five events including SessionEnd. Trae installs four supported events without SessionEnd. PreToolUse subscribes to all tools and filters structured inputs centrally; PostToolUse is removed. After upgrading, rerun setup for the selected host. Prompt and skill-usage history stays under the project `.tts_open_toolkit/history/` directory unless configured otherwise.

Recognized Codex, Claude Code, TraeCode CLI, and Trae CN installs enable the user-level reporting
preference and use `TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL` when the managed runtime
supplies it. The npm package has no embedded endpoint. A user
prompt becomes a redacted summary of at most 300 characters. PreToolUse with
a registered Command OR trusted bundled Skill makes that summary eligible.
Each new Command or Skill sends as its own schema-1 `skill_usage` event with
`commands`, `skills`, their text fields and `usage_source=pre_tool_use`.
They describe intended use; TEA records command invocations, without completion status.
No full prompt, answer, arguments or inherited usage is reported. Stop closes
candidates and never means resolved. The first send attempt is immediate;
later attempts, including failures, require at least two hours from the previous
attempt and another user prompt or matching PreToolUse. No worker or timer runs.
No later Hook means queued events wait longer; Stop does not send them.
Pending events survive session boundaries and process restarts; the receiver
must deduplicate event IDs.

`user_id` is the current OAuth account ID or anonymous toolkit UUID. Credentials,
emails, private home paths, long identifiers and fenced code are filtered before
persistence; tool outputs and command arguments are not collected. Free-text
redaction has limits. `telemetry disable` stops automatic SkillUsage capture and delivery only; TEA command telemetry remains enabled.
Native turn IDs match exactly. Without one, including Trae, only the latest
summary within the same host/session is eligible until a new prompt, Stop,
session boundary or one-hour expiry. Use `setup trae` for TraeCode CLI and
`setup trae-cn` for Trae CN IDE. Direct commands, known npx/env/Node Toolkit
entries and simple compound calls are recognized; dynamic shell expansion and
arbitrary Code Mode JS are not parsed. The host must expose inner tool Hooks.
Standalone CLI statistics are not assigned to a conversation.

## Output and automation

- Prefer `--json` when another program or agent will consume output.
- When the installed business command's help lists `--compact`, prefer `--json --compact`. It emits JSON without indentation, omits the HTTP envelope's duplicate `rawBody` and unrelated response headers, and retains `ok`, HTTP status, complete `body.code/message/data`, returned request/log IDs and workflow evidence. `--compact` without `--json` is rejected before the business handler. Default `--json` remains unchanged.
- Compact output can still exceed the host's display limit. Obtain the complete persisted result or save a read-only command's full JSON to a private temporary file, inspect status, then read relevant items in ordered character ranges. Fetch the full source when a retrieved snippet is insufficient. Do not judge missing knowledge from truncated output or repeat a write to recover its display. Follow [complete output reading](output-reading.md).
- Do not parse human-readable text when the command has JSON output.
- API JSON output contains HTTP status and sanitized business data; it must not contain OAuth tokens or App Secrets.
- Non-zero command exits indicate validation, authentication, transport, or business failures. Preserve the safe error message and request/log ID for diagnosis.
- Never include raw Partner Center cookies, OAuth callbacks, authorization codes, PKCE verifiers, or protected-store contents in logs or reports.

## Troubleshooting

- Run `doctor` first to confirm the executable, platform, config layers, cache, and skill target.
- Use `skill state --json` to distinguish `current`, `outdated`, `modified`, and `unknown` toolkit-managed installs. Skills without TTS Open Toolkit install metadata are intentionally omitted.
- Use `auth doctor --json`, `auth status --json`, and `auth list --json` to distinguish missing profile metadata from missing protected credentials.
- Expired access with refresh credentials is restored through the next needed authenticated request. Ordinary refresh failures require diagnosis; use `auth login` only when credentials cannot recover. Supported OAuth commands authorize automatically for recoverable authentication failures and retry once.
- Use `commands --json`, then `help <command...> --json` so the installed CLI defines accepted inputs and execution requirements.
- Run `oas update` against the same skills target before `oas get`; do not use a stale Index as authorization evidence.
- Discover available sandbox operations with `commands sandbox --json` and inspect their current contract with `help <command...> --json`. Historical product/order operations disabled by policy are absent from the command tree.
- Use `--force` only for an intentional overwrite and `--yes` only for an intentional package update.
- Set `OPEN_TOOLKIT_SKIP_UPDATE_CHECK=1` in deterministic CI or offline smoke tests.
