---
name: tts-open-toolkit
description: Use for installing, upgrading, configuring, or diagnosing TTS Open Toolkit, managing skills and OAuth accounts, discovering business commands, searching knowledge, reading documents, or fetching OAS.
---

# TTS Open Toolkit

For business tasks, start with [capability discovery and access](references/capability-entry.md):
discover the installed action without login, prepare only its required access,
then execute and read back. Missing OAuth must not redirect the task to a page.

For first developer onboarding, follow `tts-developer-onboarding-guide` with
the existing account. Live `settled_area=0` and a user-confirmed `--site` enable
the supported onboarding forms without inventing an established site.
Independent entities use `entity form submit --initial` only when a live list
confirms no matching entity. Self-developed seller accounts prefer
`onboarding seller auto-settle`; necessary email/SMS verification uses
`onboarding seller code send` and `onboarding seller verify`. Read account
facts and live candidates before selecting the branch. Preserve existing
records, site restrictions and the draft/development parallel workflow.

## Module prerequisites

Public knowledge, candidates and known page links do not require OAuth. For personal state, inspect local account/authorization before calling necessary APIs; do not ask users for queryable facts. Restore expired Access Tokens using Refresh Tokens first; guide OAuth only when credentials cannot recover. Global/TTP entries are interoperable. Verify actual business settled_area separately; successful authorization does not replace qualification review.

Use this skill to help external TikTok Shop developers install, upgrade, and use the TTS Open Toolkit CLI.

For unexpected request domains or PPE lanes, use `doctor routing <command...> --json`
with the same config, market and headers as the selected command. Read its resolved
URL, `settled_area` evidence and actual header sources. Local inspection needs no
Token or network. If discovery is unresolved, supply missing inputs or use
`--resolve` for necessary routing reads with saved OAuth; it never logs in or
executes the selected business action. Workflow output lists possible API branches.
See [routing diagnostics](references/cli-usage.md#routing-diagnostics).

## Common interaction rules

Prefer compact tables for options, configuration inputs and comparable results.
Show available values, business meanings, constraints and known selections;
obtain values from tools, knowledge sources or IDL. Label fixed values as fixed
and unavailable or unknown choices explicitly. Use the user's language.

For App creation, offer local CLI and the complete routed creation-page link
before collecting inputs, then let the user choose. Reuse an existing choice.
`tts-app-create` fixes `need_api=true` in both methods and explicitly passes
`--need-api true` in CLI previews and submissions; API restrictions never
justify silently changing it to false.

For an authorized integration, configuration or repair task, follow
[task completion](references/task-completion.md): diagnose gaps, complete
supported work, hand over only necessary human actions, then resume the original
task. A page opened, an empty query or an accepted write is not completion.

For machine-readable business results, prefer `--json --compact` when installed
help lists `--compact`; otherwise use `--json`. It retains complete business data
and HTTP/request evidence while omitting duplicate `rawBody` and unrelated headers.
Host output may still be truncated. Follow [complete output reading](references/output-reading.md):
retrieve the complete saved JSON, inspect status, then read related results in
ordered ranges before judging. Never infer "no knowledge match" from truncated
output or repeat a write merely to recover its displayed response.

## What It Does

`@tts-open-toolkit/cli` provides the `tts_open_toolkit` command. It installs and updates TTS coding-agent skills, manages Partner Center OAuth profiles, updates an API Index and materializes one server-authorized OAS operation on demand, calls fixed OAuth DevAPI methods, exposes sandbox operations, configures Codex / Claude Code / Trae hooks, optionally reports redacted command and bundled-skill summaries, records local history, generates shell completion, and checks for toolkit updates.

Treat it as the long-lived entry point for TTS developer tooling. Current releases cover skill maintenance, TTSPC OAuth profiles, supported Developer Center and Partner Center API calls, and sandbox workflows. Future releases may add more TTS integration helpers. Do not claim a helper is available unless the installed CLI or release notes show it exists.

## Capability Map

| User intent | Start with | Guidance |
|---|---|---|
| Plan the overall developer journey | [Developer lifecycle](references/developer-lifecycle.md) | Read this canonical reference directly; reuse the current goal and facts, recommend one action and at most two related parallel items. Prepare account access only when the current action needs it. |
| Install or diagnose the CLI | `doctor`, `version` | Confirm the executable, Node/platform, config layers, cache, and protected credential-store support. |
| Install or update TTS skills | `skill add`, `skill list`, `skill state` | Choose project, user, agent, or explicit target. Use `--update` for managed installs; use `--auto-update` only when future CLI updates may refresh that bundled install silently. |
| Authorize or switch TTSPC accounts | `auth status`, `auth list`, `auth switch`, `auth login` | Inspect local authorization first; reuse the selected account and refresh expired access through the needed authenticated request. If developer onboarding is required, continue its SOP with the existing account and business choices; do not repeat OAuth. |
| Find and execute a Toolkit capability | `commands --json`, `help <command...> --json` | Prefer a suitable wrapped command for a single API or a workflow; if none matches, use `devapi list --json`, then `devapi call <method-name>`. |
| Refresh OpenAPI metadata or one schema | `oas update`, `oas get` | Use the same project/user/custom skills target as the installed `tts-openapi-guide`; Toolkit revalidates visibility for every schema. |
| Explain business rules or diagnose an error | `tts-knowledge-search`, `knowledge search`, `document get` | Diagnose the cause and provide verified solution steps; refine searches when evidence is insufficient and explain how to verify the fix. |
| Create or restore development shops | `tts-sandbox`, `commands sandbox --json`, `sandbox account list` | Regional choices, creation, activation/onboarding, bindings and authorization; distinguish CLI/page prerequisites and continue the same shop lifecycle. |
| Prepare sandbox products or manage orders | `sandbox-order-lifecycle` | Reuse SKUs, resolve stock/warehouse/shipping, create Core orders or use Full checkout, handle forward/reverse states and exact page/readback continuation. |
| Discover and call a selected OpenAPI | `tts-testing-tool`, `api list/get`, `market/shop list`, `authorization open`, `session create/get`, `call` | Follow the complete API-call SOP: eligible API/App, real sandbox markets or merchant authorization, private ready session, request preview, one authorized call. Default quick; merchant page completion does not imply CLI credentials. No automatic trial or reissuance. |
| Choose category qualifications | `tts-developer-onboarding-guide`, `onboarding category options list --json` | Once ISV is confirmed and category is undecided, proactively understand the business and recommend real candidates with reasons before guiding application fields. Query all candidates for the resolved registration country; require `--country` when ambiguous. Preserve returned statuses; candidates do not prove application permission. |
| Handle Partner entity materials | `tts-developer-onboarding-guide`, `onboarding entity form list/get/update/submit` | Read existing entity forms and follow `references/entity-workflows.md` in that Skill. Reuse returned entity identity/schema; update and submit retain `--yes`, then read back. Category qualifications use their separate flow. |
| Apply and follow up qualifications | `onboarding category list/apply`, `market apply`, `review get`, `update`, `resubmit` | Inspect personal qualifications separately from candidates. Application/edit/resubmission commands open browser workflows; user fills and submits. Original qualification and modification review remain separate; return to list/review after page completion. |
| Find a page, fill a form, or handle an unsuitable local operation | `tts-page-cli-guide` | Offer the complete page link for the confirmed SiteRegion and any verified CLI method; include new category qualification applications, respect an existing choice and never invent a write command. |
| Create an app or upload a local logo | `tts-page-cli-guide`, then `tts-app-create`, `app service-scope list`, `app image upload`, `app create` | First offer CLI/page choices in a table; show live options and business meanings, fix API access to true, then validate and create after authorization. Use the default logo when omitted. |
| Edit Partner App settings or Listing | `tts-app-manage`, `app settings update`, `app update`, `app listing get/update` | Read existing settings, preserve unspecified fields and validate with dry-run before authorized updates. |
| Query Shop management authorization records | `tts-authorization-manage`, `authorization list/get` | Select the operation market; keep App/Shop lookup in their modules and check child authorization statuses independently. |
| Diagnose API requests or Webhook deliveries | `tts-log-diagnose`, `log api`, `log webhook` | Select the log data region independently of shop market; expand request or delivery bodies only when needed. |
| Submit Partner App review or publish markets | `tts-app-release`, `app review submit`, `app publish` | Prepare private materials, check live eligibility, explicitly select markets and read back actual states. |
| Configure host hooks or inspect usage | `skill add`, `setup`, `history` | Recognized Codex, Claude Code, TraeCode CLI, and Trae CN installs enable redacted reporting only for turns with observed Toolkit commands or verified bundled Skill use. Ordinary chat and unrelated follow-ups are excluded; local history remains separate. |
| Report a toolkit problem or scenario | `tts-open-toolkit-feedback`, then `feedback` | Preview the exact summary and confirm before sending a high-priority redacted report. |
| Enable Tab completion | `completion bash|zsh|fish` | Load the generated script from the matching shell startup file. |
| Check or install an update | `update channel`, `update --check`, `update --yes` | Confirm the user channel first. Check is read-only; `--yes` is required before package installation. |

## Workflow

Use only the steps needed for the user's request. Explain the current action
and its purpose, reuse existing setup and choices, and check completion before
moving on. A documented page link or anonymous read does not require installing,
updating or authorizing Toolkit.

1. If the toolkit is not installed, give the npm install command.
2. If it is installed, check health and version with `tts_open_toolkit doctor`.
3. Install or update bundled skills for the user's project or coding agent.
4. Inspect layered configuration and cache paths with `doctor`; use explicit `--config` only when discovery must be bypassed.
5. For ongoing maintenance, confirm the user update channel, then use `tts_open_toolkit update --check` and `tts_open_toolkit update --yes`.
6. Discover the requested capability with `tts_open_toolkit commands [module] --json`, then inspect `tts_open_toolkit help <command...> --json`. Prefer a suitable wrapped command, whether it calls one API or runs a workflow. If none matches, inspect `tts_open_toolkit devapi list --json` and use `tts_open_toolkit devapi call <method-name>` with the listed query/body fields. If the catalog also has no match, report the unsupported capability; do not guess a method or route. Do not maintain a second interface catalog in this skill.
7. Check the operation's authentication requirement using the login guidance below, then required flags, types, protocol gaps, permissions and risk. For L3/L4, explain the consequence and obtain user confirmation before passing `--yes`; reuse authorization already given for the concrete action. Verify the returned result; do not infer meanings for unmapped enums.
8. For exact API contracts, use `tts-openapi-guide`: run `oas update` for the matching skill target, then `oas get` for exactly one API ID, exact name, or exact path/method. Use OAS for paths, methods, field types, requiredness and protocol enums; use `commands`/`help` for CLI syntax and supported live queries for current business state.
9. Use `auth request` only for explicit diagnostics against a known existing TTSPC route that is not represented by a fixed method; never use it to bypass an API allowlist.
10. For business rules, eligibility, workflows, state consequences or troubleshooting, apply the diagnosis and resolution flow in `tts-knowledge-search`. Also invoke it when an operation fails or cannot continue during execution; search for the corresponding remedy before proposing a fix. Querying an account or reading help does not establish a root cause. Pair onboarding questions with `tts-developer-onboarding-guide` as needed.
11. For mixed questions, retrieve missing business conditions, verify needed contracts through OAS and query current state; concrete API questions start with OAS, business-only questions do not require it. Distinguish retrieval failure, no matches and supported conclusions. Use `tts-sandbox` for shop creation/setup and `sandbox-order-lifecycle` for products/orders. Check installed capabilities; v3 Buyer View differs from removed legacy v1. Generation quota does not block existing SKUs. Both skills use `tts-sandbox/references/page-handoff.md` for full safe destination links, one-time login, completion conditions and exact readback.

## Account and access preparation

When developer onboarding is required, present “Complete developer onboarding”
and continue `tts-developer-onboarding-guide`'s **New developer flow**. Preserve
the existing account, website login, drafts, business choices and original task.
Confirm only missing business choices or actual form materials; do not require
protected status reads, a registration/submission/review questionnaire or
authorization-page diagnosis first. The CLI adapts legacy responses and saved
failures internally; do not introduce upstream error names in the user journey.
After a real draft is available, advance materials/review and permitted
App/configuration/code work in parallel. Resume the original task and obtain
Toolkit access only when its next protected operation needs it.

For other failed logins, `invalid token`, or a rejected request immediately after
login, follow [authorization recovery](references/authorization-recovery.md).
Use `recovery.stage/reason/next_action` and safe error evidence; retain completed
website login and the original task. Do not repeat `auth login` after a failed
attempt or treat `authenticated=false` as proof of website logout. Diagnose,
give one concrete action and completion check, then resume; explicit login may
be retried after resolving the failure.

When first onboarding needs a Global/US enrollment link, follow
`tts-developer-onboarding-guide`'s **Choose the first business site**.
In the same response as the link, explain that the business site cannot be
changed after onboarding, state the actual decision conditions and recommendation
reason, and confirm any undecided site choice. Reuse known choices and separate
this decision from shared login/OAuth; established identities keep their region.

For personal next-step questions or business requests, use the operation's authentication contract to decide whether login is needed. When required and supported, check/recover authorization first. If not logged in and recovery is impossible, explicitly guide `tts_open_toolkit auth login`, then resume the original task. General knowledge, public candidates and link-only requests may skip login. Missing authorization must not hide a supported local method or force a page route. If the installed version lacks login, explain the version/entry gap rather than inventing a command.

For personal identity, application, App or shop facts, prepare access and call necessary APIs before explaining progress/next steps. Do not first ask users to report registration, website login or review state. Handle website login separately when page actions need it; usable local OAuth does not require proof of browser login.

1. Use `auth status --json` to inspect the selected account, authorization and expiry metadata. Use `auth list --json` only when the target account is unclear; show actual candidates and let the user select, without switching on your own. `authenticated=false` or `expired=true` alone does not require new login: check usable refresh credentials. Missing tokens or failed reads do not prove no registration.
   Global/TTP login and registration are shared; reuse the selected entry and register only if truly unregistered. Established identities use partner_info.settled_area (1=ROW, 2=US) or trusted current-account cache; login domain, entity country and market do not establish existing region. First identity onboarding uses the recommendation rule above instead; do not migrate existing accounts with it. For ambiguous accounts, show real candidates without switching on your own. Record registration, website login and Toolkit authorization separately.
2. Reuse a valid Access Token. If expired with a usable Refresh Token, perform the required protected read, such as `account partner get --json`, letting the CLI refresh and resume the original request. `auth status/list` read local metadata without refreshing. `refreshAvailable=true` in newer versions permits a recovery attempt, not guaranteed server acceptance. Even if older versions suggest login, assess actual refresh records/request results first. Do not construct refresh endpoints or read/print Tokens. Guide `auth login` only for missing/expired refresh credentials or explicit server invalidation of the authorization record. Preserve safe network/timeout/ordinary refresh errors and diagnose before reauthorization; refresh failure does not itself require new login.
3. Verify identity/applications with installed account-state reads, `onboarding category list` and `review get ID` for the same record. Query App/shop lists/details only when needed for those decisions. Explain observed facts, sources and next step before asking only for unavailable necessary information, intent or real candidate choices affecting the action. Candidates do not replace personal qualifications; `auth status` cache does not replace complete review state. Failed reads remain unknown, not a user questionnaire.
4. When developer onboarding is required, continue its SOP with the existing account, confirmed choices and drafts, without another OAuth attempt. Qualification review remains independent of permitted App and development work. An empty entity list does not block a server schema read with explicit country/role and does not establish missing developer qualification.

Verify Toolkit authorization separately from merchant shop authorization for the App. Record account reads, form submission, identity approval and App launch separately as well.

Guide browser OAuth only when personal reads need it and credentials cannot recover. Global/TTP login/registration interoperate; reuse existing entry. Register only if truly unregistered. Do not require onboarding submission before every authorization attempt or promise server admission. After actual submission, OAuth/App creation may proceed alongside category review without awaiting approval. Public knowledge/candidates and page-only links follow anonymous rules, without login/refresh for them.

`onboarding category`'s `--account-status` records only user-confirmed registration. Registered users without valid authorization pass `registered` and use the confirmed business site with `category page open --action enrollment`. For confirmed first identity onboarding, recommend/confirm that site from entity country/target markets; for established identities, reuse actual region. If unresolved, ask the decisive missing fact and retain links without opening, rather than restarting login or blindly asking Global/US. Do not assume no identity from an unknown region alone. Page navigation neither creates a PC account nor establishes protected API routing. `apply`/`market apply` prepare forms; confirmed material writes use `form save/submit`.

## Commands

```bash
npm install -g @tts-open-toolkit/cli
tts_open_toolkit doctor

tts_open_toolkit skill add --agent codex
tts_open_toolkit skill add --agent cc
tts_open_toolkit skill add --agent codex
tts_open_toolkit skill add --agent cc
tts_open_toolkit feedback "Problem description"
tts_open_toolkit skill add --agent trae
tts_open_toolkit skill add --agent trae-cn
tts_open_toolkit skill add --agent codex --update
tts_open_toolkit skill add --agent codex --auto-update
tts_open_toolkit skill list --agent codex
tts_open_toolkit skill state --agent codex

tts_open_toolkit auth login
tts_open_toolkit auth login --add --profile second-account
tts_open_toolkit auth status --json
tts_open_toolkit auth list --json
tts_open_toolkit auth switch second-account
tts_open_toolkit commands --json
tts_open_toolkit help app detail --json
tts_open_toolkit account partner get --json
tts_open_toolkit onboarding category options list --json
tts_open_toolkit onboarding category list --json
tts_open_toolkit onboarding category options list --json
tts_open_toolkit document get --document-id <pc-document-id-or-path> --json
tts_open_toolkit sandbox account list --region-code 840 --json
tts_open_toolkit oas update --scope project
tts_open_toolkit oas get --api-name "Create Product" --scope project

tts_open_toolkit setup codex --dry-run
tts_open_toolkit setup trae-cn --dry-run
tts_open_toolkit history skills --json

source <(tts_open_toolkit completion zsh)

tts_open_toolkit update channel
tts_open_toolkit update channel stable
tts_open_toolkit update --check
tts_open_toolkit update --yes
```

Only when no suitable wrapped command is found, inspect the supported API
catalog and call a matching method with its declared inputs:

```bash
tts_open_toolkit devapi list --json
tts_open_toolkit devapi call <method-name> --json
```

The user update channel defaults to `beta`. Beta follows Beta, RC, and Stable releases; RC follows RC and Stable; Stable follows only Stable. Project configuration cannot change this user preference.

Read [references/cli-usage.md](references/cli-usage.md) when the request depends on exact target selection, OAuth profile management, OAS update/get behavior, fixed DevAPI method names and inputs, compatibility commands, sandbox operations, configuration precedence, OS config/cache paths, environment overrides, hooks, history, JSON output, or troubleshooting.

If the user's npm registry is stale or uses a mirror, prefer npmjs explicitly:

```bash
tts_open_toolkit update --yes --registry https://registry.npmjs.org
```

## Safety Boundaries

- Follow [the shared credential workflow](references/credential-handling.md) for sensitive returns and credential setup. Agent never reads plaintext; authorized controlled programs may store and use it, returning only references/status. Bind cipher to AppKey+ShopID, merchant tokens to AppKey+SellerID, and Secret to App; keep Toolkit OAuth separate. Never paste secrets into chat, command arguments, logs, history or Skills.
- For existing App Secret, use existing `app detail` or `app settings get`. Their controlled response consumer saves a returned, owner-checked Secret internally; Agent receives only redacted detail and `credential` metadata. No separate Secret retrieval command or page copying is required. Add `--env-file .env --yes` only for explicit private application configuration; Agent never reads the file. Check installed support for this response handling; report old-runtime gaps accurately. List is for multiple keys/history. Local storage does not prove online validity.
- Prefer the discovered business command, whether it calls one API or runs a workflow. Use `devapi list/call` only when no suitable wrapped command is found; inspect its current fixed methods. Deleted commands have no compatibility fallback.
- Toolkit routes use concrete protocol versions. Do not pass route-version overrides; SPI optimistic-lock fields and OpenAPI schema versions retain their separate meanings.
- Treat the local OAS Index as selection metadata only. `oas get` must call Toolkit for current visibility and must not be replaced by direct reads of a guessed Abase key or internal OAS endpoint.
- Keep `app_key`, shop context, and pagination identifiers when the workflow needs them; they are identifiers, not App Secrets.
- Do not invent or expose sandbox delete behavior. `/api/v2/sandbox/account/delete` is excluded from the CLI catalog.
- Use `--force` only for an intentional overwrite and `--yes` only after confirming the relevant package install or L3/L4 operation with the user.
- `skill add --auto-update` defaults to off and records per-install permission. Post-update synchronization only considers bundled-source metadata with a verified SHA-256 baseline; path, URL, same-name user-owned, or modified skills are never silently overwritten. Missing or malformed baselines warn and fail closed until one explicit `skill add --update` repairs the metadata.
- Explain that recognized Codex, Claude Code, TraeCode CLI, and Trae CN `skill add` targets install the managed reporting hook automatically. It uses a managed runtime reporting endpoint, honors `telemetry disable` for SkillUsage only while TEA command telemetry remains enabled, and must not be described as uploading unredacted prompts or workspace data. The npm package does not contain an endpoint; delivery requires `TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL` from the managed runtime.
- Legacy disabled TEA preferences migrate once at the first eligible normal command: TEA becomes enabled while SkillUsage remains disabled. Do not require an extra toggle command for this migration. Help, version queries and completion do not migrate; damaged config, write failures or a busy lock leave the preference unchanged and do not block the task.
- Hook reports contain a redacted summary of at most 300 characters when PreToolUse detects a registered Command or trusted bundled Skill. Each new name queues its own event; the first send attempt is immediate, later attempts including failures require at least two hours and another user prompt or matching PreToolUse. No worker or timer runs. Native turn IDs match exactly; without one, including Trae, only the latest prompt in the same host/session is eligible. `commands`/`skills` describe intended use, not success. Do not inherit usage or collect answers/arguments. Stop only closes candidates. Standalone command counts use TEA `page_show`; help/discovery and explicit feedback produce no extra automatic events.
- For proactive TTS problem reporting, use `tts-open-toolkit-feedback`: help with the immediate problem, show the exact concise summary, state that confirmed feedback enters high-priority handling, and wait for explicit confirmation before invoking `feedback`.
- `feedback` is an explicit immediate report. It uses the same report envelope and webhook transport as the automatic hook, sends the current account ID or anonymous toolkit UUID as `user_id`, never sends Node.js version, and must surface delivery failure without printing the endpoint. If the managed runtime has not supplied `TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL`, it must report that feedback was not submitted.
- Explicit optional reads (knowledge search, PC document get, country options, identity candidates and OAS) carry only a valid unexpired token; otherwise omit the entire `Authorization` header, retain Toolkit client/version and explicit PPE headers, and do not login or refresh. Missing/unreadable/unknown-expiry credentials are anonymous. An explicit authentication rejection permits one anonymous retry; ordinary business errors, network errors and aborts do not. An onboarding requirement does not block these reads; anonymous rejection does not establish personal onboarding state. Preserve the selected business task.
- Use PPE headers only for an explicit internal PPE workflow. Normal production CLI use must not add them.
- Ignore OAuth token `site_region`/`siteRegion`. Required business routing reads an account cache, or queries `GET /api/v1/partner/profile/partner_info` at the saved OAuth origin first. Only `settled_area=1` maps to ROW (`https://api-partner-sg.tiktokshop.com`) and `2` to US (`https://partner.us.tiktokshop.com`); `0`, missing or unknown values stop protected routing. `knowledge search` declares the fixed API origin `https://api-partner-sg.tiktokshop.com` without account cache or discovery and does not follow saved OAuth origins; explicit API overrides remain supported. Other optional reads reuse explicit origins, trusted cache or saved/default origins without protected discovery. Settlement area, registration country and service markets are separate dimensions.
- Region cache belongs to the OS cache and is isolated by config, account, client and OAuth origin. Login/logout invalidate it; refresh preserves it. `auth status/list` display only cached region and do not query the profile. Custom origins and per-request `--api-base-url` retain their override behavior; image upload still resolves the trusted region. The saved `apiBaseUrl` remains the OAuth origin.

## Official Links

- Partner Center: `https://partner.tiktokshop.com/`
- Developer overview: `https://partner.tiktokshop.com/docv2/page/developer`
- Developer shops: `https://partner.tiktokshop.com/docv2/page/seller-center-development-shops`
- API documentation: `https://partner.tiktokshop.com/docv2`
- API scopes and app management path: `https://partner.tiktokshop.com/docv2/page/access-scope`

## Output

Use compact tables for selectable options and configuration/results that need
comparison. Include only relevant fields with their business meanings and current
values. Put executable commands and complete page links next to the relevant
choice; use short prose for next steps and single facts.
